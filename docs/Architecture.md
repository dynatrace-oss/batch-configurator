# Batch Configurator — High-Level Design

## Overview

Batch Configurator is a Dynatrace platform application that lets users save and apply settings configurations to multiple Hosts or Process Groups at once. Users select target entities (manually or via a DQL query), configure one or more settings categories, name the configuration, and apply it — the app writes all settings in a single bulk operation and records the configuration as a BizEvent for history and re-use.

There is no standalone server. The app runs entirely within the Dynatrace browser shell and communicates with Dynatrace APIs through the SDK.

---

## Tech Stack

| Layer            | Technology                                         |
|------------------|----------------------------------------------------|
| UI framework     | React 18 + TypeScript 5.9                          |
| UI component library | Dynatrace Strato Design System                |
| Routing          | React Router DOM v7                                |
| State management | React Context API                                  |
| Data fetching    | TanStack Query v5                                  |
| Forms            | react-hook-form v7                                 |
| i18n             | react-intl v7                                      |
| Data querying    | Dynatrace Query Language (DQL)                     |
| Event format     | CloudEvents standard                               |
| Build tool       | Dynatrace App Toolkit (`dt-app`)                   |

---

## System Architecture

```
┌──────────────────────────────────────────────────────┐
│                 Dynatrace App (UI)                    │
│  - Home page: list of saved configurations           │
│  - Configuration wizard: 4-step modal                │
│    (type → entities → settings → review & apply)     │
└──────────────┬───────────────────────────────────────┘
               │ invokes (Dynatrace App Function SDK)
┌──────────────▼───────────────────────────────────────┐
│           App Function (serverless backend)           │
│  - Receives configuration payload from UI            │
│  - Builds Settings API objects per entity            │
│  - Calls Settings API in bulk                        │
└──────────────┬───────────────────────────────────────┘
               │ writes
┌──────────────▼───────────────────────────────────────┐
│        Dynatrace Settings API (Classic v2)            │
│  - Applies settings to each selected entity          │
└──────────────────────────────────────────────────────┘

               (after settings are applied)

┌──────────────────────────────────────────────────────┐
│        BizEvent Ingest (businessEventsClient)         │
│  - Stores config metadata + settings as a BizEvent   │
└──────────────┬───────────────────────────────────────┘
               │ stored in
┌──────────────▼───────────────────────────────────────┐
│          Dynatrace Grail (bizevents table)            │
│  - Queryable via DQL                                 │
│  - Drives the saved configurations list in the UI    │
└──────────────────────────────────────────────────────┘
```

---

## Components

### 1. UI — Home Page

The home page lists all previously saved configurations, queried from the Grail `bizevents` table using DQL. Results are filtered by `event.provider = "dynatrace.batch.configurator"`.

Users can:
- Filter the list by author or time range
- Click **New Configuration** to open the wizard
- Click a row to re-open its settings in read-only mode (URL param `?readConfig=<id>` controls this)

---

### 2. UI — Configuration Wizard (4-step modal)

A step-by-step accordion modal that guides the user through building a configuration.

**Step 1 — Select Configuration Type**  
Choose between **Host Settings** or **Process Group Settings**. This determines which settings panels appear in Step 3.

**Step 2 — Select Entities**  
Two modes are available:
- **Basic editor** — a Strato entity picker component
- **DQL editor** — a custom DQL query input with a live results table; users can write arbitrary `fetch dt.entity.host` / `fetch dt.entity.process_group` queries

**Step 3 — Configure Settings**  
Panels appear for each configurable setting category. Only settings explicitly changed are sent to the API — categories left at their default (null) state are skipped.

*Host settings panels:* Host Monitoring, Host Monitoring Mode, Container Technologies, Extension Execution Controller, ProcessGroup Detection Flags, Crash Dump Analytics.

*Process Group settings panels:* Real User Monitoring, Monitoring Mode, OneAgent Features, OneAgent SideMasking, Alerting, Connectivity Alerts, Developer Observability.

**Step 4 — Review & Apply**  
Shows a human-readable summary of all changed settings and the list of target entities. The user names the configuration (auto-populated, editable) and clicks **Apply**.

---

### 3. App Function (Serverless Backend)

`api/change-entities-settings.function.ts` is a Dynatrace App Function invoked by the UI using `functions.call(...)`. It has no HTTP server — it runs in the Dynatrace serverless runtime.

On invocation it:
1. Receives the full configuration payload (entities + settings)
2. Iterates over each configured setting category and builds a flat array of `SettingsObjectCreate` objects — one per entity per setting
3. Skips any setting whose value was left as null (not configured)
4. Calls `settingsObjectsClient.postSettingsObjects()` once with the combined array to apply all changes in a single bulk request
5. Returns the API response or throws a descriptive error back to the UI

---

### 4. State Management (React Context)

Two context providers manage app state globally:

**`ConfigsContext`** — owns the saved configurations list. It runs a DQL query against the Grail `bizevents` table on mount and on manual refresh. It also manages the selected time range for that query.

**`SettingsContextV2`** — owns the configuration currently being built in the wizard. It tracks the selected entity type, the chosen entities, and all setting values. When a user opens an existing configuration, its settings and entities are loaded into this context so the wizard is pre-populated.

---

### 5. BizEvent Storage

After settings are successfully applied (or attempted), the UI records the configuration as a CloudEvent ingested into Grail. Each BizEvent stores:
- **Metadata**: config name, author, status (`Success` / `Fail`), config type, and creation timestamp
- **Settings snapshot**: the full configuration (entities + all setting values) serialized as JSON

This means every applied configuration is queryable and reproducible. The saved configurations list on the home page is driven entirely by these BizEvents.

---

## Data Flow

```
User clicks Apply
        │
        ▼
UI invokes App Function
  change-entities-settings
        │
        ├── Build Settings payload
        │     (one object per entity × setting category)
        │
        └── settingsObjectsClient.postSettingsObjects()
              │
              ▼
        Dynatrace Settings API
        (bulk write to all selected entities)
              │
              ▼
        UI receives success / failure response
              │
              ▼
        createConfigBizEvent()
        (ingest CloudEvent to Grail)
              │
              ▼
        Grail bizevents table
              │
              ▼
        ConfigsContext.refetch()
        (DQL re-query → home page table updates)
```

---

## Required OAuth Scopes

The app blocks all rendering until all required scopes are confirmed. Missing any scope shows an error screen.

| Scope                    | Purpose                                              |
|--------------------------|------------------------------------------------------|
| `settings:objects:read`  | Read existing entity settings                        |
| `settings:objects:write` | Write settings to selected entities                  |
| `settings:schemas:read`  | Read settings schema definitions                     |
| `storage:bizevents:read` | Query saved configurations from Grail                |
| `storage:events:write`   | Ingest configuration BizEvents                       |
| `storage:entities:read`  | Query hosts and process groups from Grail            |
| `storage:buckets:read`   | Read data from Grail buckets                         |

---

## Known Limitations

- **Platform-locked** — the app runs inside the Dynatrace browser shell and cannot be deployed as a standalone web server.
- **Container Technologies** — the UI panel exists but the setting is not applied. The payload builder is a stub pending a solution for resolving per-host OS type from entity data.
- **Read-only re-apply** — when opening a saved configuration, the wizard is pre-populated but the Apply button is disabled. Re-applying requires creating a new configuration.
- **Repository archived** — no further maintenance or bug fixes will be accepted.
