/* eslint-disable noSecrets/no-secrets */
import { Flex } from "@dynatrace/strato-components/layouts";
import React from "react";
import { useIntl } from "react-intl";
import { optionsForEnableDisable } from "../../../constants/selectOptions";
import { useSettingsContext } from "../../../Context/SettingsContextV2/SettingsContextV2";
import CustomSelect from "../../Reusable/FormComponents/Custom/CustomSelect/CustomSelect";
import { hostProcessDetectionFlagsLabels } from "./messages";
import type { ProcessDetectionFlagType } from "../../../Interfaces/hostSettingsTypes";
import type { SelectSingleValueType } from "../../../Interfaces/Interfaces";

const ProcessDetectionFlags: React.FC = () => {
  const intl = useIntl();
  const { config, handleHostSettingsConfigs } = useSettingsContext();

  if (config.type !== "HostSettings") return null;

  const handlePDFValues = (
    currentValue: SelectSingleValueType,
    key: keyof ProcessDetectionFlagType,
  ) => {
    handleHostSettingsConfigs({
      hostProcessDetectionFlags: {
        value: {
          ...config.settings.hostProcessDetectionFlags.value,
          [key]: currentValue,
        },
      },
    });
  };

  return (
    <Flex
      style={{ overflow: "scroll", padding: "16px 12px" }}
      flexDirection="column"
      gap={32}
    >
      {/* Ignore Unique Identifiers  */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.ignoreUniqueIdentifiersLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value
            .ignoreUniqueIdentifiers
        }
        onChange={(newVal) =>
          handlePDFValues(newVal, "ignoreUniqueIdentifiers")
        }
        dataTestid="pdf-ignoreUniqueIdentifiers"
      />

      {/* Use Catalina Base */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.useCatalinaBaseLabel,
        )}
        options={optionsForEnableDisable}
        value={config.settings.hostProcessDetectionFlags.value.useCatalinaBase}
        onChange={(newVal) => handlePDFValues(newVal, "useCatalinaBase")}
        dataTestid="pdf-useCatalinaBase"
      />

      {/* Use Docker Container Name */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.useDockerContainerNameLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value.useDockerContainerName
        }
        onChange={(newVal) => handlePDFValues(newVal, "useDockerContainerName")}
        dataTestid="pdf-useDockerContainerName"
      />

      {/* Auto Detect Cassandra Clusters */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.autoDetectCassandraClustersLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value
            .autoDetectCassandraClusters
        }
        onChange={(newVal) =>
          handlePDFValues(newVal, "autoDetectCassandraClusters")
        }
        dataTestid="pdf-autoDetectCassandraClusters"
      />

      {/* Add NodeJS Script Name */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.addNodeJsScriptNameLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value.addNodeJsScriptName
        }
        onChange={(newVal) => handlePDFValues(newVal, "addNodeJsScriptName")}
        dataTestid="pdf-addNodeJsScriptName"
      />

      {/* Auto Detect Tibco Engines */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.autoDetectTibcoEnginesLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value.autoDetectTibcoEngines
        }
        onChange={(newVal) => handlePDFValues(newVal, "autoDetectTibcoEngines")}
        dataTestid="pdf-autoDetectTibcoEngines"
      />

      {/* Identify Jboss Server By System Property */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.identifyJbossServerBySystemPropertyLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value
            .identifyJbossServerBySystemProperty
        }
        onChange={(newVal) =>
          handlePDFValues(newVal, "identifyJbossServerBySystemProperty")
        }
        dataTestid="pdf-identifyJbossServerBySystemProperty"
      />

      {/* Auto Detect Web Methods Integration Server */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.autoDetectWebMethodsIntegrationServerLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value
            .autoDetectWebMethodsIntegrationServer
        }
        onChange={(newVal) =>
          handlePDFValues(newVal, "autoDetectWebMethodsIntegrationServer")
        }
        dataTestid="pdf-autoDetectWebMethodsIntegrationServer"
      />

      {/* Auto Detect Spring Boot */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.autoDetectSpringBootLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value.autoDetectSpringBoot
        }
        onChange={(newVal) => handlePDFValues(newVal, "autoDetectSpringBoot")}
        dataTestid="pdf-autoDetectSpringBoot"
      />

      {/* Auto Detect Tibco Container Edition Engines */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.autoDetectTibcoContainerEditionEnginesLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value
            .autoDetectTibcoContainerEditionEngines
        }
        onChange={(newVal) =>
          handlePDFValues(newVal, "autoDetectTibcoContainerEditionEngines")
        }
        dataTestid="pdf-autoDetectTibcoContainerEditionEngines"
      />

      {/* Split Oracle Database PG */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.splitOracleDatabasePGLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value.splitOracleDatabasePG
        }
        onChange={(newVal) => handlePDFValues(newVal, "splitOracleDatabasePG")}
        dataTestid="pdf-splitOracleDatabasePG"
      />

      {/* Split Oracle Listener PG */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.splitOracleListenerPGLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value.splitOracleListenerPG
        }
        onChange={(newVal) => handlePDFValues(newVal, "splitOracleListenerPG")}
        dataTestid="pdf-splitOracleListenerPG"
      />

      {/* Auto Detect WebSphere Liberty Application */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.autoDetectWebSphereLibertyApplicationLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value
            .autoDetectWebSphereLibertyApplication
        }
        onChange={(newVal) =>
          handlePDFValues(newVal, "autoDetectWebSphereLibertyApplication")
        }
        dataTestid="pdf-autoDetectWebSphereLibertyApplication"
      />

      {/* Short Live Processes Monitoring */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.shortLivedProcessesMonitoringLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value
            .shortLivedProcessesMonitoring
        }
        onChange={(newVal) =>
          handlePDFValues(newVal, "shortLivedProcessesMonitoring")
        }
        dataTestid="pdf-shortLivedProcessesMonitoring"
      />

      {/* Group IBMMQ by Instance */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.groupIBMMQbyInstanceNameLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value
            .groupIBMMQbyInstanceName
        }
        onChange={(newVal) =>
          handlePDFValues(newVal, "groupIBMMQbyInstanceName")
        }
        dataTestid="pdf-groupIBMMQbyInstanceName"
      />

      {/* Security Software Detection Enabled */}
      <CustomSelect
        label={intl.formatMessage(
          hostProcessDetectionFlagsLabels.securitySoftwareDetectionEnabledLabel,
        )}
        options={optionsForEnableDisable}
        value={
          config.settings.hostProcessDetectionFlags.value
            .securitySoftwareDetectionEnabled
        }
        onChange={(newVal) =>
          handlePDFValues(newVal, "securitySoftwareDetectionEnabled")
        }
        dataTestid="pdf-securitySoftwareDetectionEnabled"
      />
    </Flex>
  );
};

export default ProcessDetectionFlags;
