/**
 * Global Types & Interfaces
 * Only ProcessGroup Related
 */

import type { EntitySettingsSelectType } from './Interfaces';

/**
 * Type Definition for RUM
 */
export type ProcessGroupRumModeType = {
  value: EntitySettingsSelectType | null;
};

/**
 * ProcessGroup Monitoring Mode accepted values type
 */

export type ProcessGroupModeValuesType = 'MONITORING_OFF' | 'MONITORING_ON' | 'DEFAULT';

/**
 * Type Definition for selecting monitoring mode
 */
export type ProcessGroupMonitoringModeType = {
  value: ProcessGroupModeValuesType | null;
};

// values type that will return from 'builtin:oneagent.features' settings
export interface OneagentFeatureType {
  key: string;
  enabled: boolean;
  //  Not every feature supports instrumentaion & forcible. If we get from api, will take it , else undefined
  instrumentation: boolean | undefined;
  forcible: boolean | undefined;
}

/**
 * Type Definition for oneAgent Features
 */

export interface ProcessGroupOneAgentFeatureType {
  value: OneagentFeatureType[];
}

/**
 * Type Definition for oneAgent Side Masking
 */
export interface OneAgentSideMaskingType {
  emailMasking: EntitySettingsSelectType | null;
  queryMasking: EntitySettingsSelectType | null;
  financialMasking: EntitySettingsSelectType | null;
  numberMasking: EntitySettingsSelectType | null;
}

export interface ProcessGroupOneAgentSideMaskingType {
  value: OneAgentSideMaskingType;
}

/**
 * Type Definition for Connectivity Alerts
 */
export type ProcessGroupConnectivityAlertsType = {
  value: EntitySettingsSelectType | null;
};

/**
 * Type Definition for Developer Observalibity
 */
export type ProcessGroupDeveloperObservabilityType = {
  value: EntitySettingsSelectType | null;
};

//////////////////////////////////////////////////////////////////////////////////////////////////
//                                PROCESS_GROUP_SETTINGS_TYPE
//////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * List of Settings Type that are available for ProcessGroups
 */

export interface ProcessGroupConfigTypes {
  // DropDown Related Settings
  rum: ProcessGroupRumModeType;
  processGroupMonitoring: ProcessGroupMonitoringModeType;
  processGroupConnectivityAlerts: ProcessGroupConnectivityAlertsType;
  processGroupDeveloperObservability: ProcessGroupDeveloperObservabilityType;

  // Advanced/Complex Settings
  oneAgentFeatures: ProcessGroupOneAgentFeatureType;
  processGroupOneAgentSideMaksing: ProcessGroupOneAgentSideMaskingType;
}
