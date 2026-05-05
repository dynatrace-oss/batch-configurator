/**
 * Global Interfaces used in various places in app
 */

import { type TimeValue } from "@dynatrace/strato-components-preview/core";
import { type DataTableColumnDef } from "@dynatrace/strato-components-preview/tables";
import { type SelectSingleValue } from "@dynatrace/strato-components-preview/forms";
import type { HostConfigTypes } from "./hostSettingsTypes";
import type { ProcessGroupConfigTypes } from "./processGroupTypes";
import type { ReactNode } from "react";

export interface QueryTimeFrameType {
  from: TimeValue;
  to: TimeValue;
}

/**
 * Type for SelectSingleValue
 * Use this type in defining strato select handle change param type
 */
export type SelectSingleValueType = SelectSingleValue<string>;

/**
 * Type that user selects in EntitySelector tab
 */
export interface EntityType {
  id: string;
  "entity.name"?: string;
}

/**
 * Type Definition ENABLE/DISBLE
 * Used in RUM, Connectivity Alerts, DevObs, OneAgent SideMasking
 * Used in Host Monitoring Settings
 */
export type EntitySettingsSelectType = "ENABLE" | "DISABLE";

/**
 * Multiple Supported Settings Related types
 */

export interface BaseConfigType {
  entities: EntityType[];
  grailQuery: string;
  selectedRows: SelectRowInTableType;
}

export type SettingType = "ProcessGroups" | "HostSettings";

export interface ProcessGroupConfig extends BaseConfigType {
  type: "ProcessGroups";
  settings: ProcessGroupConfigTypes;
}

export interface HostSettingsConfig extends BaseConfigType {
  type: "HostSettings";
  settings: HostConfigTypes;
}

export type PrettifyType<T> = {
  [K in keyof T]: T[K];
} & {};

export type AppSupportedSettingsType = ProcessGroupConfig | HostSettingsConfig;

/**
 * Combined keys of Both PG & HS
 */

type HostSettingsKeys = keyof HostConfigTypes;

type PgSettingsKeys = keyof ProcessGroupConfigTypes;

export type CombinedSettingsKeys = PrettifyType<
  HostSettingsKeys | PgSettingsKeys
>;

//////////////////////////////////////////////////////////////////////////

/**
 * Generic Select Option Type
 * Value is generic
 */
export interface SelectOptionType<T> {
  id: string;
  label: string;
  value: T;
  icon?: ReactNode;
}

//////////////////////////////////////////////////////////////////////////
/**
 * Other Types
 */

// Changes with new UI design
export type ConfigStatusType = "Applying" | "Success" | "Fail";

export interface ConfigMetaDataType {
  configId: string; // Unique Id for each event
  configName: string;
  configAuthor: string;
  configStatus: ConfigStatusType;
  configType: SettingType;
  createdTime: string;
}

// BizEventsPayload body for saving/creating single config
export interface BizEventIngestPayloadType {
  /** Contains Information like author, createdTime, ConfigName. Which is used in HomePage Table */
  configMetaData: ConfigMetaDataType;
  /** Contains All the Settings */
  configSettings: AppSupportedSettingsType;
}

// Query Status
export type QueryStatus = "idle" | "loading" | "success" | "error";

/** Read Config Info */
export interface ReadConfigType {
  configId: string | null;
  isReadConfig: boolean;
  metaData: BizEventIngestPayloadType | null;
}

// Select Row Type in DataTableV2
export type SelectRowInTableType = Record<string, boolean>;

/**
 * Configuration Name Useform Type
 */
export interface ConfigNameUseFormType {
  configName: string;
}

/**
 * DataTable ColumnDef
 */

export type DataTableColumnDefinition<T> = DataTableColumnDef<T>;
