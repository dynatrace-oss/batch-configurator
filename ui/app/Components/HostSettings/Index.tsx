import { Button } from "@dynatrace/strato-components/buttons";
import { Flex } from "@dynatrace/strato-components/layouts";
import { InformationOverlay } from "@dynatrace/strato-components/content";
import React, { useState } from "react";
import { FormattedMessage } from "react-intl";
import CustomSubStepper from "../Reusable/CustomSubStepper/CustomSubStepper";
import ContainerTechnologiesModal from "./ContaineTechnologies/ContainerTechnologiesModal";
import CrashDumpAnalysis from "./CrashDumpAnalysis/CrashDumpAnalysis";
import ExtensionExecutionController from "./ExtensionExecutionController/ExtensionExecutionController";
import HostMonitoringSettings from "./HostMonitoring/HostMonitoringSettings";
import ProcessDetectionFlagsModal from "./ProcessDetectionFlags/ProcessDetectionFlagsModal";

const Index: React.FC = () => {
  /** Process Detection Flag Settings Modal State  */
  const [pdModalState, setpdModalState] = useState(false);
  const handleProcessDetectionFlagsModal = () => setpdModalState(false);

  /** Container Technologies Settings Modal State */
  const [ctModalState, setCtModalState] = useState(false);
  const handleContainerTechModalClose = () => setCtModalState(false);

  return (
    <div style={{ marginTop: "4px" }}>
      <CustomSubStepper
        steps={[
          {
            id: 1,
            stepName: "A",
            title: "Host Monitoring",
            content: <HostMonitoringSettings />,
          },
          {
            id: 2,
            stepName: "B",
            title: "Containter Technologies",
            content: (
              <Flex alignItems="center">
                <Button
                  onClick={() => setCtModalState(true)}
                  variant="emphasized"
                  data-testid="ct-settings-modal-button"
                >
                  <FormattedMessage
                    defaultMessage="Open Settings"
                    id="E0Y16aKm/4E7FkEq"
                  />
                </Button>
                <InformationOverlay color="warning" placement="right">
                  <InformationOverlay.Trigger />
                  <InformationOverlay.Content>
                    <FormattedMessage
                      defaultMessage="This Settings are still in Development"
                      id="DFnOp+ovTFuPjErl"
                    />
                  </InformationOverlay.Content>
                </InformationOverlay>
              </Flex>
            ),
          },
          {
            id: 3,
            stepName: "C",
            title: "Extension Execution Controller",
            content: <ExtensionExecutionController />,
          },
          {
            id: 4,
            stepName: "D",
            title: "Process Detection Flags",
            content: (
              <Button
                onClick={() => setpdModalState(true)}
                variant="emphasized"
                data-testid="process-detection-flag-settings-modal-button"
              >
                <FormattedMessage
                  defaultMessage="Open Settings"
                  id="E0Y16aKm/4E7FkEq"
                />
              </Button>
            ),
          },
          {
            id: 5,
            stepName: "E",
            title: "Crash Dump Analytics",
            content: <CrashDumpAnalysis />,
          },
        ]}
      />

      {/* ProcessDetection Modal */}
      <ProcessDetectionFlagsModal
        open={pdModalState}
        handleClose={handleProcessDetectionFlagsModal}
      />

      {/* Container Technologies Modal */}
      <ContainerTechnologiesModal
        open={ctModalState}
        handleClose={handleContainerTechModalClose}
      />
    </div>
  );
};

export default Index;
