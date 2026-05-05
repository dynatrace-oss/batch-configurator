import {
  settingsObjectsClient,
  type SettingsObjectCreate,
} from "@dynatrace-sdk/client-classic-environment-v2";
import { buildSettingsErrorMessage } from "../ui/app/services/classicV2";
import {
  buildHostContainerTechnologiesSettings,
  buildHostCrashDumpAnalyticsSettings,
  buildHostEECSettings,
  buildHostMonitoringModeSettings,
  buildHostMonitoringSettings,
  buildHostProcessDetectionFlagsSettings,
} from "../ui/app/utils/app-function-utils/hostSettings";
import {
  buildConnectivityAlertsSettings,
  buildDevObsSettings,
  buildOneAgentFeaturesSettings,
  buildOneAgentSideMaskingSettings,
  buildPgMonitoringModeSettings,
  buildRumSettings,
} from "../ui/app/utils/app-function-utils/processGroupSettings";
import type { HostConfigTypes } from "../ui/app/Interfaces/hostSettingsTypes";
import type {
  AppSupportedSettingsType,
  CombinedSettingsKeys,
} from "../ui/app/Interfaces/Interfaces";
import type { ProcessGroupConfigTypes } from "../ui/app/Interfaces/processGroupTypes";

export const buildAllSettings = ({
  config,
}: {
  config: AppSupportedSettingsType;
}) => {
  const payloadArray = [] as SettingsObjectCreate[];
  const settingsKeys = Object.keys(config.settings) as CombinedSettingsKeys[];

  // If no entities are selected, just return the empty array because no settings will be applied
  if (config.entities.length === 0) {
    console.warn(
      "No Entities selected...hence building the settings payload body execution is skipped",
    );
    return [];
  }

  for (const key of settingsKeys) {
    const setting = config.settings[key as keyof typeof config.settings];
    const entities = config.entities;

    switch (key) {
      case "rum": {
        const rumSetting = setting as ProcessGroupConfigTypes["rum"];
        const payload = buildRumSettings({
          entities,
          rumSetting,
        });
        payloadArray.push(...payload);
        break;
      }

      case "processGroupMonitoring": {
        const monitoringMode =
          setting as ProcessGroupConfigTypes["processGroupMonitoring"];
        const payload = buildPgMonitoringModeSettings({
          entities,
          monitoringMode,
        });
        payloadArray.push(...payload);
        break;
      }

      case "processGroupConnectivityAlerts": {
        const connectivityAlerts =
          setting as ProcessGroupConfigTypes["processGroupConnectivityAlerts"];
        const payload = buildConnectivityAlertsSettings({
          entities,
          connectivityAlerts,
        });
        payloadArray.push(...payload);
        break;
      }

      case "processGroupDeveloperObservability": {
        const developerObs =
          setting as ProcessGroupConfigTypes["processGroupDeveloperObservability"];
        const payload = buildDevObsSettings({
          entities,
          developerObs,
        });
        payloadArray.push(...payload);
        break;
      }

      case "processGroupOneAgentSideMaksing": {
        const sideMaskingSettings =
          setting as ProcessGroupConfigTypes["processGroupOneAgentSideMaksing"];
        const payload = buildOneAgentSideMaskingSettings({
          entities,
          sideMaskingSettings,
        });
        payloadArray.push(...payload);
        break;
      }

      case "oneAgentFeatures": {
        const featuresSettings =
          setting as ProcessGroupConfigTypes["oneAgentFeatures"];
        const payload = buildOneAgentFeaturesSettings({
          entities,
          settings: featuresSettings,
        });
        payloadArray.push(...payload);
        break;
      }

      case "hostMonitoring": {
        const hostMonitoringSettings =
          setting as HostConfigTypes["hostMonitoring"];
        const payload = buildHostMonitoringSettings({
          entities,
          settings: hostMonitoringSettings,
        });
        payloadArray.push(...payload);
        break;
      }

      case "hostMonitoringMode": {
        const hostMonitoringModeSettings =
          setting as HostConfigTypes["hostMonitoringMode"];
        const payload = buildHostMonitoringModeSettings({
          entities,
          settings: hostMonitoringModeSettings,
        });
        payloadArray.push(...payload);
        break;
      }

      case "hostCrashDump": {
        const hostCrashDumpSettings =
          setting as HostConfigTypes["hostCrashDump"];
        const payload = buildHostCrashDumpAnalyticsSettings({
          entities,
          settings: hostCrashDumpSettings,
        });
        payloadArray.push(...payload);
        break;
      }

      case "hostEEC": {
        const hostEECSettings = setting as HostConfigTypes["hostEEC"];
        const payload = buildHostEECSettings({
          entities,
          settings: hostEECSettings,
        });
        payloadArray.push(...payload);
        break;
      }

      case "hostProcessDetectionFlags": {
        const hostPDFSettings =
          setting as HostConfigTypes["hostProcessDetectionFlags"];
        const payload = buildHostProcessDetectionFlagsSettings({
          entities,
          settings: hostPDFSettings,
        });
        payloadArray.push(...payload);
        break;
      }

      case "hostContainerTech": {
        const hostCTSettings = setting as HostConfigTypes["hostContainerTech"];
        const payload = buildHostContainerTechnologiesSettings({
          entities,
          settings: hostCTSettings,
        });
        payloadArray.push(...payload);
        break;
      }

      default:
        return payloadArray;
    }
  }

  return payloadArray;
};

export default async function (payload: AppSupportedSettingsType) {
  console.log("Received Payload:", payload);

  const combinedSettingsPayload = buildAllSettings({ config: payload });

  /** Skip Settings API call, if Not settings are updated */
  if (combinedSettingsPayload.length === 0) {
    console.warn(
      "Empty settings payload...hence skipping Settings API Invocation",
    );
    return [];
  }

  console.warn(combinedSettingsPayload);

  try {
    const response = await settingsObjectsClient.postSettingsObjects({
      body: combinedSettingsPayload,
    });
    console.log("Succcessfully applied settings");
    return response;
  } catch (error: unknown) {
    console.log(error);
    throw new Error(buildSettingsErrorMessage(error));
  }
}
