import {
  HOST_CONTAINER_TECHNOLOGIES_SCHEMA_ID,
  HOST_CRASH_DUMP_ANALYTICS_SCHEMA_ID,
  HOST_EXTENSION_EC_SCHEMA_ID,
  HOST_MONITORING_MODE_SETTINGS_SCHEMA_ID,
  HOST_MONITORING_SETTINGS_SCHEMA_ID,
  HOST_PROCESS_DETECTION_FLAGS_SCHEMA_ID,
} from "../../constants/schemaIds";
import { giveBooleanBasedOnEnableDisable } from "../helpers";
import type {
  HostContainerTechnologiesSettingsType,
  HostCrashDumpAnalyticsType,
  HostEECSettingsType,
  HostMonitoringModeSettingsType,
  HostMonitoringSettingsType,
  HostProcessDetectionFlagSettingsType,
} from "../../Interfaces/hostSettingsTypes";
import type { EntityType } from "../../Interfaces/Interfaces";

interface BuildHostMonitoringSettingsArgsType {
  entities: EntityType[];
  settings: HostMonitoringSettingsType;
}

export const buildHostMonitoringSettings = ({
  entities,
  settings,
}: BuildHostMonitoringSettingsArgsType) => {
  if (settings.value === null) {
    console.warn(`Skipping Host Monitoring Settings...`);
    return [];
  }

  return entities.map((eachEntity) => ({
    schemaId: HOST_MONITORING_SETTINGS_SCHEMA_ID,
    schemaVersion: "1.4",
    scope: eachEntity.id,
    value: {
      enabled: giveBooleanBasedOnEnableDisable(settings.value!),
    },
  }));
};

interface BuildHostMonitoringModeSettingsArgsType {
  entities: EntityType[];
  settings: HostMonitoringModeSettingsType;
}

export const buildHostMonitoringModeSettings = ({
  entities,
  settings,
}: BuildHostMonitoringModeSettingsArgsType) => {
  if (settings.value === null) {
    console.warn(`Skipping Host Monitoring Mode Settings....`);
    return [];
  }

  return entities.map((eachEntity) => ({
    schemaId: HOST_MONITORING_MODE_SETTINGS_SCHEMA_ID,
    scope: eachEntity.id,
    schemaVersion: "1.3",
    value: {
      monitoringMode: settings.value, // "INFRA" / "FULL_STACK"
    },
  }));
};

interface BuildHostCrashDumpArgsType {
  entities: EntityType[];
  settings: HostCrashDumpAnalyticsType;
}

export const buildHostCrashDumpAnalyticsSettings = ({
  entities,
  settings,
}: BuildHostCrashDumpArgsType) => {
  if (settings.value === null) {
    console.warn(`Skipping Host Crash Dump Analytics Settings....`);
    return [];
  }

  return entities.map((eachEntity) => ({
    schemaId: HOST_CRASH_DUMP_ANALYTICS_SCHEMA_ID,
    scope: eachEntity.id,
    schemaVersion: "1.1.1",
    value: {
      enableCrashDumpAnalytics: giveBooleanBasedOnEnableDisable(
        settings.value!,
      ),
    },
  }));
};

// [
//   {
//     "schemaId": "builtin:eec.local",
//     "schemaVersion": "0.0.4",
//     "scope": "HOST-07FCD6E97BC591EB",
// 	// performane profile values => HIGH or DEFAULT
//     "value": { "enabled": true, "ingestActive": true, "statsdActive": true, "performanceProfile": "DEFAULT" }
//   }
// ]

interface BuildEECSettingsArgsType {
  entities: EntityType[];
  settings: HostEECSettingsType;
}

export const buildHostEECSettings = ({
  entities,
  settings,
}: BuildEECSettingsArgsType) => {
  if (settings.value.enabled === null) {
    console.warn(`Skipping Host Extension Execution Controller Settings....`);
    return [];
  }

  return entities.map((eachEntity) => ({
    schemaId: HOST_EXTENSION_EC_SCHEMA_ID,
    scope: eachEntity.id,
    schemaVersion: "0.0.4",
    value: {
      enabled: giveBooleanBasedOnEnableDisable(settings.value.enabled!),
      ingestActive: giveBooleanBasedOnEnableDisable(
        settings.value.ingestActive,
      ),
      statsdActive: giveBooleanBasedOnEnableDisable(
        settings.value.statsDActive,
      ),
      performanceProfile: settings.value.performanceProfile,
    },
  }));
};

interface BuildHostPDflagsSettingsArgsType {
  entities: EntityType[];
  settings: HostProcessDetectionFlagSettingsType;
}

export const buildHostProcessDetectionFlagsSettings = ({
  entities,
  settings,
}: BuildHostPDflagsSettingsArgsType) => {
  if (Object.values(settings.value).every((each) => each === null)) {
    console.warn(`Skipping Host Process Detection Flags Settings...`);
    return [];
  }

  return entities.map((eachEntity) => ({
    schemaId: HOST_PROCESS_DETECTION_FLAGS_SCHEMA_ID,
    schemaVersion: "0.0.12",
    scope: eachEntity.id,
    value: {
      ignoreUniqueIdentifiers: giveBooleanBasedOnEnableDisable(
        settings.value.ignoreUniqueIdentifiers!,
      ),
      useCatalinaBase: giveBooleanBasedOnEnableDisable(
        settings.value.useCatalinaBase!,
      ),
      useDockerContainerName: giveBooleanBasedOnEnableDisable(
        settings.value.useDockerContainerName!,
      ),
      autoDetectCassandraClusters: giveBooleanBasedOnEnableDisable(
        settings.value.autoDetectCassandraClusters!,
      ),
      addNodeJsScriptName: giveBooleanBasedOnEnableDisable(
        settings.value.addNodeJsScriptName!,
      ),
      autoDetectTibcoEngines: giveBooleanBasedOnEnableDisable(
        settings.value.autoDetectTibcoEngines!,
      ),
      identifyJbossServerBySystemProperty: giveBooleanBasedOnEnableDisable(
        settings.value.identifyJbossServerBySystemProperty!,
      ),
      autoDetectWebMethodsIntegrationServer: giveBooleanBasedOnEnableDisable(
        settings.value.autoDetectWebMethodsIntegrationServer!,
      ),
      autoDetectSpringBoot: giveBooleanBasedOnEnableDisable(
        settings.value.autoDetectSpringBoot!,
      ),
      autoDetectTibcoContainerEditionEngines: giveBooleanBasedOnEnableDisable(
        settings.value.autoDetectTibcoContainerEditionEngines!,
      ),
      splitOracleDatabasePG: giveBooleanBasedOnEnableDisable(
        settings.value.splitOracleDatabasePG!,
      ),
      splitOracleListenerPG: giveBooleanBasedOnEnableDisable(
        settings.value.splitOracleListenerPG!,
      ),
      autoDetectWebSphereLibertyApplication: giveBooleanBasedOnEnableDisable(
        settings.value.autoDetectWebSphereLibertyApplication!,
      ),
      shortLivedProcessesMonitoring: giveBooleanBasedOnEnableDisable(
        settings.value.shortLivedProcessesMonitoring!,
      ),
      groupIBMMQbyInstanceName: giveBooleanBasedOnEnableDisable(
        settings.value.groupIBMMQbyInstanceName!,
      ),
      securitySoftwareDetectionEnabled: giveBooleanBasedOnEnableDisable(
        settings.value.securitySoftwareDetectionEnabled!,
      ),
    },
  }));
};

// [
//   {
//     "schemaId": "builtin:container.technology",
//     "schemaVersion": "1.0.7",
//     "scope": "HOST-07FCD6E97BC591EB",
//     "value": {
//       "boshProcessManager": true,
//       "containerd": true,
//       "crio": true,
//       "docker": true,
//       "dockerWindows": true,
//       "garden": true,
//       "winc": true,
//       "podman": true
//     }
//   }
// ]

interface BuildHostContainerTechnologiesSettingsArgsType {
  entities: EntityType[];
  settings: HostContainerTechnologiesSettingsType;
}

// TODO: need to segregate settings based on the OS type
// Sol: Modify Host DQL Query & return osType from grail. Add this osType to entities object
export const buildHostContainerTechnologiesSettings = ({
  entities,
  settings,
}: BuildHostContainerTechnologiesSettingsArgsType) => {
  console.warn(`Skipping Container Technologies Settings...`);
  console.log(entities, settings, HOST_CONTAINER_TECHNOLOGIES_SCHEMA_ID);
  return [];

  // creating a payload object
  // const payloadObj: Record<string, boolean> = {};
  // settings.value.forEach((eachFeature) => {
  //   payloadObj[eachFeature.key] = eachFeature.enabledByDefault;
  // });

  // return entities.map((eachEntity) => ({
  //   schemaId: HOST_CONTAINER_TECHNOLOGIES_SCHEMA_ID,
  //   schemaVersion: '1.0.7',
  //   scope: eachEntity.id,
  //   value: payloadObj,
  // }));
};
