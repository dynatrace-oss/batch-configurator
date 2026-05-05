/**
 * @jest-environment @dynatrace/js-runtime/lib/test-environment
 */

const fetchMock = jest.fn();
globalThis.fetch = fetchMock;

import {
  settingsObjectsClient,
  type SettingsObjectResponse,
} from "@dynatrace-sdk/client-classic-environment-v2";
import {
  hostSettings,
  initialHostConfigValues,
  pgSettingsValues,
} from "../ui/app/Context/SettingsContextV2/InitialValues";
import changeSettingsFunctionInstance from "./change-entities-settings.function";
import type { AppSupportedSettingsType } from "../ui/app/Interfaces/Interfaces";

jest.mock("@dynatrace-sdk/client-classic-environment-v2", () => ({
  settingsObjectsClient: {
    postSettingsObjects: jest.fn(),
  },
  isErrorEnvelopeError: jest.fn(),
  isSettingsObjectResponseArrayError: jest.fn(),
  isSettingsObjectResponseError: jest.fn(),
}));

jest.mock("../ui/app/utils/helpers.ts", () => ({
  extractErrorMessage: jest.fn(() => ({ message: "Generic error" })),
}));

jest.mock("../ui/app/utils/app-function-utils/hostSettings", () => ({
  buildHostMonitoringSettings: jest.fn(() => [{ id: "host-monitoring" }]),
  buildHostMonitoringModeSettings: jest.fn(() => [
    { id: "host-monitoring-mode" },
  ]),
}));

jest.mock("../ui/app/utils/app-function-utils/processGroupSettings", () => ({
  buildRumSettings: jest.fn(() => [{ id: "rum-setting" }]),
  buildPgMonitoringModeSettings: jest.fn(() => [{ id: "pg-monitoring" }]),
  buildConnectivityAlertsSettings: jest.fn(() => [
    { id: "connectivity-alerts" },
  ]),
  buildDevObsSettings: jest.fn(() => [{ id: "dev-obs" }]),
  buildOneAgentFeaturesSettings: jest.fn(() => [{ id: "oa-features" }]),
  buildOneAgentSideMaskingSettings: jest.fn(() => [{ id: "oa-side-masking" }]),
}));

jest.mock("../ui/app/utils/app-function-utils/hostSettings.ts", () => ({
  buildHostContainerTechnologiesSettings: jest.fn(() => [
    { id: "host-container-settings" },
  ]),
  buildHostCrashDumpAnalyticsSettings: jest.fn(() => [
    { id: "host-crash-dump" },
  ]),
  buildHostEECSettings: jest.fn(() => [{ id: "host-eec-settings" }]),
  buildHostMonitoringModeSettings: jest.fn(() => [
    { id: "host-monitoring-mode-settings" },
  ]),
  buildHostMonitoringSettings: jest.fn(() => [
    { id: "host-monitoring-settings" },
  ]),
  buildHostProcessDetectionFlagsSettings: jest.fn(() => [
    { id: "host-pg-detection-flags" },
  ]),
}));

const mockedClassicV2Settings = jest.mocked(settingsObjectsClient);

const postSettingsObjectsResolvedValue: SettingsObjectResponse[] = [
  { code: 200, objectId: "object-123" },
];

describe("Test AppFunction", () => {
  beforeEach(() => {
    mockedClassicV2Settings.postSettingsObjects.mockResolvedValueOnce(
      postSettingsObjectsResolvedValue,
    );
  });

  test("should make api call for host settings", async () => {
    const payload: AppSupportedSettingsType = {
      type: "HostSettings",
      entities: [{ id: "HOST-ID-xxx" }],
      grailQuery: "fetch grail",
      selectedRows: {},
      settings: hostSettings,
    };

    const result = await changeSettingsFunctionInstance(payload);
    console.log(result);
    expect(result).toEqual(postSettingsObjectsResolvedValue);
    expect(settingsObjectsClient.postSettingsObjects).toHaveBeenCalledWith({
      body: expect.arrayContaining([
        expect.objectContaining({ id: "host-container-settings" }),
        expect.objectContaining({ id: "host-crash-dump" }),
        expect.objectContaining({ id: "host-eec-settings" }),
        expect.objectContaining({ id: "host-monitoring-mode-settings" }),
        expect.objectContaining({ id: "host-monitoring-settings" }),
        expect.objectContaining({ id: "host-pg-detection-flags" }),
      ]),
    });
  });

  test("should make api call for processGroup settings", async () => {
    const payload: AppSupportedSettingsType = {
      type: "ProcessGroups",
      entities: [{ id: "PROCESS_GROUP_!@#" }],
      grailQuery: "fetch grail",
      selectedRows: {},
      settings: pgSettingsValues,
    };

    const result = await changeSettingsFunctionInstance(payload);
    console.log(result);
    expect(result).toEqual(postSettingsObjectsResolvedValue);
    expect(settingsObjectsClient.postSettingsObjects).toHaveBeenCalledWith({
      body: expect.arrayContaining([
        expect.objectContaining({ id: "rum-setting" }),
        expect.objectContaining({ id: "connectivity-alerts" }),
        expect.objectContaining({ id: "pg-monitoring" }),
        expect.objectContaining({ id: "dev-obs" }),
        expect.objectContaining({ id: "oa-features" }),
        expect.objectContaining({ id: "oa-side-masking" }),
      ]),
    });
  });

  test("should not invoke api when no settings/entities are configured", async () => {
    const payload: AppSupportedSettingsType = initialHostConfigValues;
    const result = await changeSettingsFunctionInstance(payload);
    console.log(result);
    expect(result).toEqual([]);
  });
});
