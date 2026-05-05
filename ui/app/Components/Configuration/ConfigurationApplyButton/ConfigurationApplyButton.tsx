import { Button } from "@dynatrace/strato-components/buttons";
import { ProgressCircle } from "@dynatrace/strato-components/content";
import { functions } from "@dynatrace-sdk/app-utils";
import React, { useState } from "react";
import { type UseFormReturn } from "react-hook-form";
import { useIntl } from "react-intl";
import { useConfigurationsContext } from "../../../Context/ConfigsContext/ConfigsContext";
import { useSettingsContext } from "../../../Context/SettingsContextV2/SettingsContextV2";
import {
  createConfigBizEvent,
  type CreateConfigBizEventParamsType,
  type BizEventConfigType,
} from "../../../services/classicV2";
import {
  createConfigMetaData,
  generateRandomId,
  extractErrorMessage,
} from "../../../utils/helpers";
import {
  showErrorToast,
  showInfoToast,
  showSuccessToast,
} from "../../Reusable/Toasts/toasts";
import {
  applyButtonSubmittingMessage,
  applyConfigButtonLabelMessage,
  progressBarLabelMessage,
} from "./messages";
import type { ConfigNameUseFormType } from "../../../Interfaces/Interfaces";

interface ConfigurationApplyButtonProps {
  configName: UseFormReturn<
    ConfigNameUseFormType,
    unknown,
    ConfigNameUseFormType
  >;
  handleConfigModalClose: VoidFunction;
  isReadConfig: boolean;
}

const ConfigurationApplyButton: React.FC<ConfigurationApplyButtonProps> = ({
  configName,
  handleConfigModalClose,
  isReadConfig,
}) => {
  /** Internal State */
  const [isApplying, setIsApplying] = useState(false);

  /** Context Values */
  const { config } = useSettingsContext();
  const { refetch } = useConfigurationsContext();
  const intl = useIntl();

  /** Creates Config BizEvent */
  const createEvent = async (data: CreateConfigBizEventParamsType) => {
    try {
      await createConfigBizEvent({ ...data });

      await refetch();
    } catch (error: unknown) {
      console.error(error);
      const { message } = extractErrorMessage(error);
      throw new Error(message);
    }
  };

  /** Invokes App Function and returns isSuccess boolean based on status */
  const makeApiCall = async (): Promise<{ isSuccess: boolean }> => {
    try {
      const response = await functions.call("change-entities-settings", {
        data: config,
      });
      const settingsApiResponse = (await response.json()) as unknown;
      console.log(settingsApiResponse);
      return { isSuccess: true };
    } catch (error) {
      console.log(error);
      const { message } = extractErrorMessage(error);
      // App Function Error
      showErrorToast({ title: "Error in Updating Settings!", message });
      return { isSuccess: false };
    }
  };

  /**
   * Step 1: Invokes the `App Function` to update settings
   * Step 2: Create the `Config MetaData` with required details
   * Step 3: `Ingest` the `BizEvent` with Config Settings & Config MetaData
   * Step 4: Handle thrown `errors using toastbars`
   */
  const updateSettingsAndCreateConfig = async () => {
    setIsApplying(true); // Update state, to show loading indicator

    const apiResult = await makeApiCall();
    const configId = generateRandomId(10); // Generates 10 digit unique randomID
    const configMetaData = createConfigMetaData({
      name: configName.getValues("configName"),
      type: config.type,
      status: apiResult.isSuccess ? "Success" : "Fail",
      id: configId,
    });
    const eventType: BizEventConfigType =
      config.type === "HostSettings"
        ? "dynatrace.batch.configurator.create.config.HostSettings"
        : "dynatrace.batch.configurator.create.config.ProcessGroups";

    // console.log(configMetaData, eventType);

    try {
      await createEvent({
        id: configId,
        type: eventType,
        data: { configMetaData, configSettings: config },
      });
      showSuccessToast({
        title: "Configuration Created!",
        postition: "bottom-left",
      });
      showInfoToast({
        title:
          "It takes a few minutes for the configuration to appear in the table",
        lifespan: 15000,
      });
    } catch (error) {
      console.log(error);
      const { message } = extractErrorMessage(error);
      // BizEvent Ingest Error
      showErrorToast({ title: "Error while creating configuration", message });
    } finally {
      setIsApplying(false); // reset to false
      handleConfigModalClose(); // close config modal
    }
  };

  const getButtonText = () => {
    if (isApplying) {
      return intl.formatMessage(applyButtonSubmittingMessage);
    }
    return intl.formatMessage(applyConfigButtonLabelMessage);
  };

  return (
    <Button
      variant="emphasized"
      color="success"
      onClick={() => {
        void updateSettingsAndCreateConfig();
      }}
      disabled={isApplying || isReadConfig}
    >
      <Button.Prefix>
        {isApplying ? (
          <ProgressCircle
            size="small"
            aria-label={intl.formatMessage(progressBarLabelMessage)}
          />
        ) : null}
      </Button.Prefix>
      {getButtonText()}
    </Button>
  );
};

export default ConfigurationApplyButton;
