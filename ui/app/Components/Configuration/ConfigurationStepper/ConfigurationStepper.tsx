import { Button } from "@dynatrace/strato-components/buttons";
import { Flex } from "@dynatrace/strato-components/layouts";
import { Text } from "@dynatrace/strato-components/typography";
import { type SingleExpanded } from "@dynatrace/strato-components-preview/content";
import React, { Fragment, useEffect, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useForm } from "react-hook-form";
import { FormattedMessage, useIntl } from "react-intl";
import { useSettingsContext } from "../../../Context/SettingsContextV2/SettingsContextV2";
import CustomStepper from "../../Reusable/CustomStepper/CustomStepper";
import { ErrorBoundaryFallbackUI } from "../../Reusable/ErrorBoundaryFallback/ErrorBoundaryFallback";
import ConfigurationApplyButton from "../ConfigurationApplyButton/ConfigurationApplyButton";
import ConfigurationEntitiesSelector from "../ConfigurationEntitiesSelector/ConfigurationEntitiesSelector";
import ConfigurationReview from "../ConfigurationReview/ConfigurationReview";
import ConfigurationSettings from "../ConfigurationSettings/ConfigurationSettings";
import ConfigurationType from "../ConfigurationType/ConfigurationType";
import { nextButtonLabelMessage, stepNumberMessage } from "./messages";
import type { ConfigNameUseFormType } from "../../../Interfaces/Interfaces";

type SectionStatus = Record<number, boolean>;

export interface ConfigurationStepperProps {
  handleConfigModalClose: VoidFunction;
  isReadConfig: boolean;
}

const ConfigurationStepper: React.FC<ConfigurationStepperProps> = ({
  handleConfigModalClose,
  isReadConfig,
}) => {
  const sectionIds = [1, 2, 3, 4];
  const intl = useIntl();

  const [singleSection, setSingleSection] = useState<SingleExpanded>(
    sectionIds[0],
  );

  /**
     * {
      1: false,
      2: false,
      3: false,
      4: false,
      5: false....
    })
     */
  const [didUserEnteredData, setUserEnteredData] = useState<SectionStatus>(
    sectionIds.reduce<SectionStatus>((acc, curr) => {
      // If it is Read Config, then all the icons should be green
      acc[curr] = isReadConfig ? true : false;
      return acc;
    }, {}),
  );

  const stepNumberInfoLabel = intl.formatMessage(stepNumberMessage, {
    currentStep: singleSection,
    totalSteps: sectionIds.length,
  });

  const { config } = useSettingsContext();

  /*** Select Configuration Step SubTitle */
  const configTypeSubTitle =
    config.type === "HostSettings" ? "Host Settings" : "ProcessGroup Settings";

  /** Select Entities Step SubTitle */
  const selectedEntitiesLength = Object.keys(config.selectedRows).length;
  const entitiesStepSubTitle =
    selectedEntitiesLength > 0
      ? `Selected ${selectedEntitiesLength} Entities`
      : "";

  /** Displays Dynamic Config Name based on Settings Type & Entities Length */
  const dynamicConfigurationName = `Update ${configTypeSubTitle} for ${selectedEntitiesLength} Entities`;

  /** useForm to handle the config text input */
  const configName = useForm<ConfigNameUseFormType>({
    defaultValues: { configName: dynamicConfigurationName },
    mode: "onChange",
  });

  /** For Auto-filling Configuration Name */
  useEffect(() => {
    configName.setValue("configName", dynamicConfigurationName);
  }, [configName, dynamicConfigurationName]);

  return (
    <Fragment>
      <CustomStepper
        expanded={singleSection}
        onExpandChange={setSingleSection}
        sections={[
          {
            sectionId: 1,
            didUserEnteredData: didUserEnteredData[1],
            sectionTitle: "Select Configuration Type",
            sectionContent: (
              <ErrorBoundary FallbackComponent={ErrorBoundaryFallbackUI}>
                <ConfigurationType isReadConfig={isReadConfig} />
              </ErrorBoundary>
            ),
            sectionSubTitle: didUserEnteredData[1] ? configTypeSubTitle : "",
          },
          {
            sectionId: 2,
            didUserEnteredData: didUserEnteredData[2],
            sectionTitle: "Select Entities",
            sectionContent: (
              <ErrorBoundary FallbackComponent={ErrorBoundaryFallbackUI}>
                <ConfigurationEntitiesSelector isReadConfig={isReadConfig} />
              </ErrorBoundary>
            ),
            sectionSubTitle: didUserEnteredData[2] ? entitiesStepSubTitle : "",
          },
          {
            sectionId: 3,
            didUserEnteredData: didUserEnteredData[3],
            sectionTitle: "Configure Settings",
            sectionContent: (
              <ErrorBoundary FallbackComponent={ErrorBoundaryFallbackUI}>
                <ConfigurationSettings />
              </ErrorBoundary>
            ),
            sectionSubTitle: didUserEnteredData[3] ? "Updated Settings" : "",
          },
          {
            sectionId: 4,
            didUserEnteredData: didUserEnteredData[4],
            sectionTitle: "Review Configuration",
            sectionContent: (
              <ErrorBoundary FallbackComponent={ErrorBoundaryFallbackUI}>
                <ConfigurationReview
                  configName={configName}
                  isReadConfig={isReadConfig}
                />
              </ErrorBoundary>
            ),
            sectionSubTitle: didUserEnteredData[4] ? "Reviewed" : "",
          },
        ]}
      />
      <br />
      <Flex justifyContent="space-between">
        <Text>{stepNumberInfoLabel}</Text>

        {/* Buttons Apply & Next */}
        {singleSection === sectionIds.length ? (
          <ConfigurationApplyButton
            configName={configName}
            handleConfigModalClose={handleConfigModalClose}
            isReadConfig={isReadConfig}
          />
        ) : (
          <Button
            data-testid="config-stepper-next-button"
            variant="emphasized"
            onClick={() => {
              // 1. Update the User Entered State
              setUserEnteredData((prev) => {
                const currentSection = singleSection as number;
                return {
                  ...prev,
                  [currentSection]: true,
                };
              });

              // 2. Move to Next Section
              setSingleSection((prev) => {
                const next = prev as number;
                return next + 1;
              });
            }}
          >
            <FormattedMessage {...nextButtonLabelMessage} />
          </Button>
        )}
      </Flex>
    </Fragment>
  );
};

export default ConfigurationStepper;
