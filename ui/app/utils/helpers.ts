/**
 * Helper functions used across the app
 */

import { convertToColumns } from "@dynatrace/strato-components/tables";
import { getCurrentUserDetails } from "@dynatrace-sdk/app-environment";
import {
  type Metadata,
  type RangedFieldTypes,
  type ResultRecord,
  type QueryResult,
} from "@dynatrace-sdk/client-query";
import { type FetchStatus, type QueryStatus } from "@tanstack/react-query";
import { isNull, isUndefined } from "lodash-es";
import { type ValidationValueMessage } from "react-hook-form";
import type { HostConfigTypes } from "../Interfaces/hostSettingsTypes";
import type {
  CombinedSettingsKeys,
  ConfigMetaDataType,
  EntitySettingsSelectType,
  QueryTimeFrameType,
} from "../Interfaces/Interfaces";
import type { ProcessGroupConfigTypes } from "../Interfaces/processGroupTypes";

// extracts query data from query result
export const extractQueryDataFromQueryResult = (
  result: QueryResult | undefined,
) => {
  let emptyData = {
    metadata: {} as Metadata,
    records: [] as (ResultRecord | null)[],
    types: [] as RangedFieldTypes[],
  };

  if (isUndefined(result) || isNull(result.records)) {
    return emptyData;
  } else {
    emptyData = { ...result };
  }

  return emptyData;
};

// gives columns & data for dataTableV2
export const extractColumnsAndTableDataFroDataTableV2 = (
  result: QueryResult | undefined,
) => {
  const { metadata, records, types } = extractQueryDataFromQueryResult(result);

  const columnsV2 = convertToColumns(types);

  return { metadata, records, types, columnsV2 };
};

/** Exctracts Error Message from Error Object */
export const extractErrorMessage = (error: unknown, customMessage?: string) => {
  if (error instanceof Error) {
    return { name: error.name, message: error.message };
  } else {
    return {
      name: "Error!",
      message: customMessage ?? "Unknown Error Occurred",
    };
  }
};

// returns back, whether the field is required or not, so that we can render conditionally render " * " in form
export const IsFieldRequired = (rule?: ValidationValueMessage) => {
  if (rule?.value) {
    return rule.value === true;
  }

  return false;
};

export interface GetDqlQueryButtonStatusParamsType {
  isLoading: boolean;
  isRefetching: boolean;
  dqlStatus: QueryStatus;
  fetchStatus: FetchStatus;
}

/** Gets Status for DQL Run Query Button */
export function getDqlQueryButtonStatus({
  fetchStatus,
  isLoading,
  isRefetching,
  dqlStatus,
}: GetDqlQueryButtonStatusParamsType) {
  if (
    fetchStatus === "idle" &&
    !isLoading &&
    !isRefetching &&
    dqlStatus === "pending"
  ) {
    return "idle";
  }

  if (
    (fetchStatus === "fetching" &&
      isLoading &&
      !isRefetching &&
      dqlStatus === "pending") ||
    (fetchStatus === "fetching" &&
      !isLoading &&
      isRefetching &&
      dqlStatus === "success")
  ) {
    return "loading";
  }

  if (
    fetchStatus === "idle" &&
    !isLoading &&
    !isRefetching &&
    dqlStatus === "success"
  ) {
    return "success";
  }

  if (
    fetchStatus === "idle" &&
    !isLoading &&
    !isRefetching &&
    dqlStatus === "error"
  ) {
    return "error";
  }

  return "idle";
}

/**
 * Take Enable & Disable, and returns boolean
 * Used in app-function-utils
 */
export const giveBooleanBasedOnEnableDisable = (
  val: EntitySettingsSelectType,
): boolean => {
  return val === "ENABLE" ? true : false;
};

// will return, current time minus 24 hours back
export function getTime24HoursAgo() {
  const now = new Date();
  now.setHours(now.getHours() - 24);
  return now.toISOString();
}

export const timeframeConverterBasedOnType = (
  selectedTimeframe: QueryTimeFrameType,
) => {
  // Explanation:
  /**
   * Case 1: if user selects, values like Last 7 days or something like this, this is called `expression`
   *         For Expressions, we should query data `without` double quotes
   *         Ex: fetch logs, from: now()-7d, to: now()
   *
   * Case 2: if user selects, values from the date selector, this is called `iso` format
   *         For iso format, we should query data `with` using double quotes
   *         Ex: fetch logs, from: "2025-01-05T00:00:00.000Z", to: "2025-01-15T23:59:59.999Z"
   */

  if (selectedTimeframe.from.type === "expression") {
    return `from: ${selectedTimeframe.from.value}, to: ${selectedTimeframe.to.value}`;
  } else {
    return `from: "${selectedTimeframe.from.value}", to: "${selectedTimeframe.to.value}"`;
  }
};

/**
 * Helps in creating a random unique characters of given length
 * Used in passing unique BizEvent ID
 * TEMP: If needed, later we can migrate to uuidV4 or use other window.crypto algorithms
 */
export function generateRandomId(idLength: number) {
  // Generate a random 10-digit number (as a string to preserve leading zeros)
  const number = Math.floor(1000000000 + Math.random() * 9000000000).toString();

  // Generate a random 10-character alphanumeric string
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let string = "";
  for (let i = 0; i < idLength; i++) {
    string += characters.charAt(Math.floor(Math.random() * characters.length));
  }

  return `${number}${string}`;
}

/**
 * Creates config MetaData
 */
export const createConfigMetaData = ({
  name,
  status,
  type,
  id,
}: {
  name: string;
  status: ConfigMetaDataType["configStatus"];
  type: ConfigMetaDataType["configType"];
  id: ConfigMetaDataType["configId"];
}): ConfigMetaDataType => {
  return {
    configAuthor: getCurrentUserDetails().name,
    configName: name,
    configStatus: status,
    createdTime: new Date().toISOString(),
    configType: type,
    configId: id,
  };
};

export const convertSettingsIntoReadableSummary = (
  settings: HostConfigTypes | ProcessGroupConfigTypes,
) => {
  const resObj: Record<string, string[]> = {};

  const settingsKeys = Object.keys(settings) as CombinedSettingsKeys[];

  for (const key of settingsKeys) {
    const setting = settings[key as keyof typeof settings];

    switch (key) {
      case "hostMonitoring": {
        const hostMonitoringSettings =
          setting as HostConfigTypes["hostMonitoring"];
        if (hostMonitoringSettings.value != null) {
          resObj["Host Monitoring"] = [
            `${key} : ${hostMonitoringSettings.value}`,
          ] as string[];
        }
        break;
      }

      case "hostMonitoringMode": {
        const hostMonitoringModeSettings =
          setting as HostConfigTypes["hostMonitoringMode"];
        if (hostMonitoringModeSettings.value !== null) {
          resObj["Host Monitoring Mode"] = [
            `${key} : ${hostMonitoringModeSettings.value}`,
          ] as string[];
        }
        break;
      }

      case "hostCrashDump": {
        const hostCrashDumpSettings =
          setting as HostConfigTypes["hostCrashDump"];
        if (hostCrashDumpSettings.value !== null) {
          resObj["Crash Dump Analytics"] = [
            `${key} : ${hostCrashDumpSettings.value}`,
          ] as string[];
        }
        break;
      }

      case "hostEEC": {
        const hostEECSettings = setting as HostConfigTypes["hostEEC"];
        if (
          hostEECSettings.value.enabled !== null &&
          hostEECSettings.value.enabled !== "DISABLE"
        ) {
          for (const [k, v] of Object.entries(hostEECSettings.value)) {
            if (v !== null) {
              resObj["Extension Execution Controller"] = [
                ...(resObj["Extension Execution Controller"] ?? []),
                `${k} : ${v as string}`,
              ];
            }
          }
        }
        break;
      }

      case "hostProcessDetectionFlags": {
        const hostPDFSettings =
          setting as HostConfigTypes["hostProcessDetectionFlags"];
        if (
          Object.values(hostPDFSettings.value).some((each) => each !== null)
        ) {
          for (const [k, v] of Object.entries(hostPDFSettings.value)) {
            if (v !== null) {
              resObj["ProcessGroup Detection Flags"] = [
                ...(resObj["ProcessGroup Detection Flags"] ?? []),
                `${k} : ${v as string}`,
              ];
            }
          }
        }
        break;
      }

      // Process Group Summary

      case "rum": {
        const rumSetting = setting as ProcessGroupConfigTypes["rum"];
        if (rumSetting.value != null) {
          resObj["Real User Monitoring"] = [
            `${key} : ${rumSetting.value}`,
          ] as string[];
        }
        break;
      }

      case "processGroupMonitoring": {
        const monitoringMode =
          setting as ProcessGroupConfigTypes["processGroupMonitoring"];
        if (monitoringMode.value != null) {
          resObj["Process Group Monitoring"] = [
            `${key} : ${monitoringMode.value}`,
          ] as string[];
        }
        break;
      }

      case "processGroupConnectivityAlerts": {
        const connectivityAlerts =
          setting as ProcessGroupConfigTypes["processGroupConnectivityAlerts"];
        if (connectivityAlerts.value != null) {
          resObj["Connectivity Alerts"] = [
            `${key} : ${connectivityAlerts.value}`,
          ] as string[];
        }
        break;
      }

      case "processGroupDeveloperObservability": {
        const developerObs =
          setting as ProcessGroupConfigTypes["processGroupDeveloperObservability"];
        if (developerObs.value != null) {
          resObj["Developer Observability"] = [
            `${key} : ${developerObs.value}`,
          ] as string[];
        }
        break;
      }

      case "processGroupOneAgentSideMaksing": {
        const sideMaskingSettings =
          setting as ProcessGroupConfigTypes["processGroupOneAgentSideMaksing"];

        if (
          Object.values(sideMaskingSettings.value).some((each) => each !== null)
        ) {
          for (const [k, v] of Object.entries(sideMaskingSettings.value)) {
            if (v !== null) {
              resObj["OneAgent SideMasking"] = [
                ...(resObj["OneAgent SideMasking"] ?? []),
                `${k} : ${v as string}`,
              ];
            }
          }
        }
        break;
      }

      // Array values are not shown in summary
      case "hostContainerTech":
      case "oneAgentFeatures": {
        break;
      }

      default:
        return resObj;
    }
  }

  return resObj;
};
