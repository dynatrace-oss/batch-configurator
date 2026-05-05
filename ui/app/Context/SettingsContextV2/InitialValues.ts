import { appInitialDqlQueryWithTimeframe } from '../../constants/appQueries';
import type {
  ContainerTechnologiesType,
  HostConfigTypes,
  HostContainerTechnologiesSettingsType,
  HostCrashDumpAnalyticsType,
  HostEECSettingsType,
  HostMonitoringModeSettingsType,
  HostMonitoringSettingsType,
  HostProcessDetectionFlagSettingsType,
} from '../../Interfaces/hostSettingsTypes';
import type { AppSupportedSettingsType } from '../../Interfaces/Interfaces';
import type {
  OneagentFeatureType,
  ProcessGroupConfigTypes,
  ProcessGroupConnectivityAlertsType,
  ProcessGroupDeveloperObservabilityType,
  ProcessGroupMonitoringModeType,
  ProcessGroupOneAgentFeatureType,
  ProcessGroupOneAgentSideMaskingType,
  ProcessGroupRumModeType,
} from '../../Interfaces/processGroupTypes';

export const rumInitialValues: ProcessGroupRumModeType = {
  value: null,
};

export const pgMonitoringInitialValues: ProcessGroupMonitoringModeType = {
  value: null,
};

export const pgConnectivityInitialValues: ProcessGroupConnectivityAlertsType = {
  value: null,
};

export const pgDevObsInitialValues: ProcessGroupDeveloperObservabilityType = {
  value: null,
};

export const pgOneAgentSidemaskingInitialValues: ProcessGroupOneAgentSideMaskingType = {
  value: {
    emailMasking: null,
    queryMasking: null,
    financialMasking: null,
    numberMasking: null,
  },
};

export const pgOneAgentFeaturesInitialValues: ProcessGroupOneAgentFeatureType = {
  value: [] as OneagentFeatureType[],
};

export const pgSettingsValues: ProcessGroupConfigTypes = {
  rum: rumInitialValues,
  processGroupMonitoring: pgMonitoringInitialValues,
  processGroupConnectivityAlerts: pgConnectivityInitialValues,
  processGroupDeveloperObservability: pgDevObsInitialValues,
  oneAgentFeatures: pgOneAgentFeaturesInitialValues,
  processGroupOneAgentSideMaksing: pgOneAgentSidemaskingInitialValues,
};

export const initialProcessGroupConfigValues: AppSupportedSettingsType = {
  type: 'ProcessGroups',
  grailQuery: appInitialDqlQueryWithTimeframe('ProcessGroups'),
  entities: [],
  selectedRows: {},
  settings: pgSettingsValues,
};

///////////////////////////////////////////////////////////////////////////////////

export const initialHostMonitoringValues: HostMonitoringSettingsType = {
  value: null,
};

export const initialHostMonitoringModeValues: HostMonitoringModeSettingsType = {
  value: null,
};

export const initialHostCrashDumpValues: HostCrashDumpAnalyticsType = {
  value: null,
};

export const initialHostEECValues: HostEECSettingsType = {
  value: {
    enabled: null,
    ingestActive: 'ENABLE',
    statsDActive: 'ENABLE',
    performanceProfile: 'DEFAULT',
  },
};

export const initialHostProcessDetectionFlagValues: HostProcessDetectionFlagSettingsType = {
  value: {
    ignoreUniqueIdentifiers: null,
    useCatalinaBase: null,
    useDockerContainerName: null,
    autoDetectCassandraClusters: null,
    addNodeJsScriptName: null,
    autoDetectTibcoEngines: null,
    identifyJbossServerBySystemProperty: null,
    autoDetectWebMethodsIntegrationServer: null,
    autoDetectSpringBoot: null,
    autoDetectTibcoContainerEditionEngines: null,
    splitOracleDatabasePG: null,
    splitOracleListenerPG: null,
    autoDetectWebSphereLibertyApplication: null,
    shortLivedProcessesMonitoring: null,
    groupIBMMQbyInstanceName: null,
    securitySoftwareDetectionEnabled: null,
  },
};

export const initialHostContainerTechValues: HostContainerTechnologiesSettingsType = {
  value: [] as ContainerTechnologiesType[],
};

export const hostSettings: HostConfigTypes = {
  hostMonitoring: initialHostMonitoringValues,
  hostMonitoringMode: initialHostMonitoringModeValues,
  hostCrashDump: initialHostCrashDumpValues,
  hostEEC: initialHostEECValues,
  hostProcessDetectionFlags: initialHostProcessDetectionFlagValues,
  hostContainerTech: initialHostContainerTechValues,
};

export const initialHostConfigValues: AppSupportedSettingsType = {
  type: 'HostSettings',
  grailQuery: appInitialDqlQueryWithTimeframe('HostSettings'),
  entities: [],
  selectedRows: {},
  settings: hostSettings,
};
