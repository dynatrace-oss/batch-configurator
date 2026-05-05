import {
  PROCESS_GROUP_CONNECTIVITY_ALERTS_SETTINGS_SCHEMA_ID,
  PROCESS_GROUP_MONITORING_MODE_SETTINGS_SCHEMA_ID,
  PROCESS_GROUP_OBSERVABILITY_FOR_DEVELOPERS_SETTINGS_SCHEMA_ID,
  PROCESS_GROUP_ONEAGENT_FEATURES_SETTINGS_SCHEMA_ID,
  PROCESS_GROUP_ONEAGENT_SIDE_MASKING_SETTINGS_SCHEMA_ID,
  PROCESS_GROUP_RUM_SETTINGS_SCHEMA_ID,
} from "../../constants/schemaIds";
import { giveBooleanBasedOnEnableDisable } from "../helpers";
import type { EntityType } from "../../Interfaces/Interfaces";
import type {
  OneagentFeatureType,
  ProcessGroupConnectivityAlertsType,
  ProcessGroupDeveloperObservabilityType,
  ProcessGroupMonitoringModeType,
  ProcessGroupOneAgentFeatureType,
  ProcessGroupOneAgentSideMaskingType,
  ProcessGroupRumModeType,
} from "../../Interfaces/processGroupTypes";

interface BuildRumSettingsArgsType {
  entities: EntityType[];
  rumSetting: ProcessGroupRumModeType;
}

export const buildRumSettings = ({
  entities,
  rumSetting,
}: BuildRumSettingsArgsType) => {
  if (rumSetting.value === null) {
    console.warn(`Skipping RUM settings...`);
    return [];
  }

  return entities.map((eachEntity) => ({
    schemaId: PROCESS_GROUP_RUM_SETTINGS_SCHEMA_ID,
    scope: eachEntity.id,
    value: {
      enable: giveBooleanBasedOnEnableDisable(rumSetting.value!),
    },
  }));
};

interface BuildMonitoringModeArgsType {
  entities: EntityType[];
  monitoringMode: ProcessGroupMonitoringModeType;
}

export const buildPgMonitoringModeSettings = ({
  entities,
  monitoringMode,
}: BuildMonitoringModeArgsType) => {
  if (monitoringMode.value === null) {
    console.warn(`Skipping Pg MonitoringMode settings...`);
    return [];
  }

  return entities.map((eachEntity) => ({
    schemaId: PROCESS_GROUP_MONITORING_MODE_SETTINGS_SCHEMA_ID,
    scope: eachEntity.id,
    value: {
      MonitoringState: monitoringMode.value,
    },
  }));
};

interface BuildOneAgentFeaturesSettingsArgsType {
  entityId: string;
  features: OneagentFeatureType[];
}

const buildFeaturesArray = ({
  entityId,
  features,
}: BuildOneAgentFeaturesSettingsArgsType) => {
  return features.map((feature) => ({
    scope: entityId,
    schemaId: PROCESS_GROUP_ONEAGENT_FEATURES_SETTINGS_SCHEMA_ID,
    // ATTENTION: Do not remove schemaVersion property from body. Because, with schemaVersion only we get the objectsIds of the respective feature in the same order.
    schemaVersion: "1.5.9",
    value: {
      enabled: feature.enabled,
      key: feature.key,

      // ATTENTION: Not all features supports instrumentation & forcible, so from fun params, if we have the property then send it else no.
      ...(feature.instrumentation && {
        instrumentation: feature.instrumentation,
      }),
      ...(feature.forcible && { forcible: feature.forcible }),
    },
  }));
};

export const buildOneAgentFeaturesSettings = ({
  entities,
  settings,
}: {
  entities: EntityType[];
  settings: ProcessGroupOneAgentFeatureType;
}) => {
  if (settings.value.length === 0) {
    console.warn(`Skipping OneAgentFeatures settings...`);
    return [];
  }

  const res = entities.map((eachSingleEntity) =>
    buildFeaturesArray({
      entityId: eachSingleEntity.id,
      features: settings.value,
    }),
  );
  const flatRes = res.flat();
  return flatRes;
};

interface BuildConnectivityAlertsArgsType {
  entities: EntityType[];
  connectivityAlerts: ProcessGroupConnectivityAlertsType;
}

export const buildConnectivityAlertsSettings = ({
  entities,
  connectivityAlerts,
}: BuildConnectivityAlertsArgsType) => {
  if (connectivityAlerts.value === null) {
    console.warn(`Skipping ConnectivityAlerts settings...`);
    return [];
  }

  return entities.map((eachEntity) => ({
    schemaId: PROCESS_GROUP_CONNECTIVITY_ALERTS_SETTINGS_SCHEMA_ID,
    scope: eachEntity.id,
    value: {
      connectivityAlerts: giveBooleanBasedOnEnableDisable(
        connectivityAlerts.value!,
      ),
    },
  }));
};

interface BuildDeveloperObservabilityArgsType {
  entities: EntityType[];
  developerObs: ProcessGroupDeveloperObservabilityType;
}

export const buildDevObsSettings = ({
  entities,
  developerObs,
}: BuildDeveloperObservabilityArgsType) => {
  if (developerObs.value === null) {
    console.warn(`Skipping DevObs settings...`);
    return [];
  }

  return entities.map((eachEntity) => ({
    schemaId: PROCESS_GROUP_OBSERVABILITY_FOR_DEVELOPERS_SETTINGS_SCHEMA_ID,
    scope: eachEntity.id,
    value: {
      enabled: giveBooleanBasedOnEnableDisable(developerObs.value!),
    },
  }));
};

interface OneAgentSideMaskingParams {
  entities: EntityType[];
  sideMaskingSettings: ProcessGroupOneAgentSideMaskingType;
}

export const buildOneAgentSideMaskingSettings = ({
  entities,
  sideMaskingSettings,
}: OneAgentSideMaskingParams) => {
  if (Object.values(sideMaskingSettings.value).every((each) => each === null)) {
    console.warn(`Skipping OneAgentSidemasking settings...`);
    return [];
  }

  return entities.map((eachEntity) => ({
    schemaId: PROCESS_GROUP_ONEAGENT_SIDE_MASKING_SETTINGS_SCHEMA_ID,
    scope: eachEntity.id,
    value: {
      isEmailMaskingEnabled: giveBooleanBasedOnEnableDisable(
        sideMaskingSettings.value.emailMasking!,
      ),
      isQueryMaskingEnabled: giveBooleanBasedOnEnableDisable(
        sideMaskingSettings.value.queryMasking!,
      ),
      isFinancialMaskingEnabled: giveBooleanBasedOnEnableDisable(
        sideMaskingSettings.value.financialMasking!,
      ),
      isNumbersMaskingEnabled: giveBooleanBasedOnEnableDisable(
        sideMaskingSettings.value.numberMasking!,
      ),
    },
  }));
};
