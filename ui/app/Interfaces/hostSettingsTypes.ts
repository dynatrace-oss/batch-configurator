import type { EntitySettingsSelectType } from './Interfaces';

/**
 * Type Definition for Host Monitoring
 * Values are 'Enable' | 'Disable'
 */
export interface HostMonitoringSettingsType {
  value: EntitySettingsSelectType | null;
}

export type HostMonitoringModeAcceptedValues = 'FULL_STACK' | 'INFRA_ONLY';

/**
 * Type Definition for Host Monitoring Mode
 * Values are | 'FULL_STACK' | 'INFRA_ONLY'
 */
export interface HostMonitoringModeSettingsType {
  value: HostMonitoringModeAcceptedValues | null;
}

// response type that we get from schema
export interface ContainerTechnologiesType {
  enabledByDefault: boolean;
  featureName: string | undefined;
  minOneAgentVersion: string;
  platformType: string;
  status: string;
  osType: string;
  key: string;
}

export interface HostContainerTechnologiesSettingsType {
  value: ContainerTechnologiesType[];
}

export interface ExtensionExecutionControllerType {
  enabled: EntitySettingsSelectType | null;
  ingestActive: EntitySettingsSelectType;
  statsDActive: EntitySettingsSelectType;
  performanceProfile: HostPerformanceProfileAcceptedValues;
}

/**
 * Type Definition for Extension Execution Controller
 */
export interface HostEECSettingsType {
  value: ExtensionExecutionControllerType;
}

/**
 * Type Definition for Process Detection Flags
 */

export interface ProcessDetectionFlagType {
  ignoreUniqueIdentifiers: EntitySettingsSelectType | null;
  useCatalinaBase: EntitySettingsSelectType | null;
  useDockerContainerName: EntitySettingsSelectType | null;
  autoDetectCassandraClusters: EntitySettingsSelectType | null;
  addNodeJsScriptName: EntitySettingsSelectType | null;
  autoDetectTibcoEngines: EntitySettingsSelectType | null;
  identifyJbossServerBySystemProperty: EntitySettingsSelectType | null;
  autoDetectWebMethodsIntegrationServer: EntitySettingsSelectType | null;
  autoDetectSpringBoot: EntitySettingsSelectType | null;
  autoDetectTibcoContainerEditionEngines: EntitySettingsSelectType | null;
  splitOracleDatabasePG: EntitySettingsSelectType | null;
  splitOracleListenerPG: EntitySettingsSelectType | null;
  autoDetectWebSphereLibertyApplication: EntitySettingsSelectType | null;
  shortLivedProcessesMonitoring: EntitySettingsSelectType | null;
  groupIBMMQbyInstanceName: EntitySettingsSelectType | null;
  securitySoftwareDetectionEnabled: EntitySettingsSelectType | null;
}

export interface HostProcessDetectionFlagSettingsType {
  value: ProcessDetectionFlagType;
}

/**
 * Type Definition for Host Crash Dump
 * Values are 'Enable' | 'Disable'
 */
export interface HostCrashDumpAnalyticsType {
  value: EntitySettingsSelectType | null;
}

export type HostPerformanceProfileAcceptedValues = 'DEFAULT' | 'HIGH';

//////////////////////////////////////////////////////////////////////////////////////////////////
//                                HOST_SETTINGS_TYPE
//////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * List of Settings Type that are available for Hosts
 */

export interface HostConfigTypes {
  // DropDown Related Settings
  hostMonitoring: HostMonitoringSettingsType;
  hostMonitoringMode: HostMonitoringModeSettingsType;
  hostCrashDump: HostCrashDumpAnalyticsType;
  hostEEC: HostEECSettingsType;
  hostProcessDetectionFlags: HostProcessDetectionFlagSettingsType;
  hostContainerTech: HostContainerTechnologiesSettingsType;
}
