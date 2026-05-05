import { Button } from "@dynatrace/strato-components/buttons";
import { Flex } from "@dynatrace/strato-components/layouts";
import { Text } from "@dynatrace/strato-components/typography";
import Colors from "@dynatrace/strato-design-tokens/colors";
import React, { useCallback, useEffect, useMemo } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { FormattedMessage, useIntl } from "react-intl";
import { useSettingsContext } from "../../../Context/SettingsContextV2/SettingsContextV2";
import useGiveHostContainerTechData from "../../../hooks/useGiveHostContainerTechData";
import { ErrorBoundaryFallbackUI } from "../../Reusable/ErrorBoundaryFallback/ErrorBoundaryFallback";
import { showErrorToast } from "../../Reusable/Toasts/toasts";
import ContainerTechTable from "./ContainerTechTable";
import {
  containerTechDefaultButtonLabelMessage,
  containerTechTableColumnsMessages,
} from "./messages";
import type { ContainerTechnologiesType } from "../../../Interfaces/hostSettingsTypes";
import type { DataTableColumnDefinition } from "../../../Interfaces/Interfaces";

interface ContainerTechnologiesPropsType {
  hasContextInitialized: React.MutableRefObject<boolean>;
}

const ContainerTechnologies: React.FC<ContainerTechnologiesPropsType> = ({
  hasContextInitialized,
}) => {
  const containerData = useGiveHostContainerTechData();
  const intl = useIntl();
  const { config, handleHostSettingsConfigs } = useSettingsContext();

  const tableColumnsV2 = useMemo<
    DataTableColumnDefinition<ContainerTechnologiesType>[]
  >(
    () => [
      {
        header: intl.formatMessage(
          containerTechTableColumnsMessages.enabledMessage,
        ),
        accessor: "enabledByDefault",
        id: "enabledByDefault",
        alignment: "center",
        cell: () => {
          // if (config.type === 'HostSettings') {
          //   return (
          //     <Switch
          //       value={rowData.enabledByDefault}
          //       data-testid='enable-switch'
          //       onChange={(newVal) => {
          //         // first check whether this featureName is present in config array or not

          //         const existingList = config.settings.hostContainerTech.value;
          //         const isPresent = existingList.find((ea) => ea.featureName === rowData.featureName);

          //         // if already present, then take that rowData and update enable with newVal
          //         // if not there, add the complete rowData with enable as newVal
          //         const updatedItem = isPresent
          //           ? { ...isPresent, enabledByDefault: newVal }
          //           : { ...rowData, enabledByDefault: newVal };

          //         const updatedList = isPresent
          //           ? existingList.map((ea) => (ea.featureName === rowData.featureName ? updatedItem : ea))
          //           : [...existingList, updatedItem];

          //         // update value to context
          //         handleHostSettingsConfigs({
          //           hostContainerTech: {
          //             value: updatedList,
          //           },
          //         });
          //       }}
          //     />
          //   );
          // } else {
          //   return <div></div>;
          // }
          return <div></div>;
        },
      },
      {
        header: intl.formatMessage(
          containerTechTableColumnsMessages.featureNameMessage,
        ),
        accessor: "featureName",
        id: "featureName",
        alignment: "left",
      },
      {
        header: intl.formatMessage(
          containerTechTableColumnsMessages.platformTypeMessage,
        ),
        accessor: "platformType",
        id: "platformType",
        alignment: "center",
      },
      {
        header: intl.formatMessage(
          containerTechTableColumnsMessages.statusMessage,
        ),
        accessor: "status",
        id: "status",
        alignment: "center",
      },
      {
        header: intl.formatMessage(
          containerTechTableColumnsMessages.minAgentVersionMessage,
        ),
        accessor: "minOneAgentVersion",
        id: "minOneAgentVersion",
        alignment: "center",
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [handleHostSettingsConfigs, intl],
  );

  useEffect(() => {
    if (!hasContextInitialized.current && containerData.isSuccess) {
      hasContextInitialized.current = true;

      // const myData = containerData.data.length ? containerData.data : [];

      // handleHostSettingsConfigs({ hostContainerTech: { shouldInvoke: true, value: myData } });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerData.isSuccess, hasContextInitialized.current]);

  if (containerData.isError) {
    showErrorToast({
      title: "Error While Fetching Container Technologies Settings",
      message: containerData.error.message,
    });
  }

  const updateTableWithDefaultValues = useCallback(() => {
    if (containerData.data) {
      handleHostSettingsConfigs({
        hostContainerTech: { value: containerData.data },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerData.data]);

  if (config.type !== "HostSettings") return null;

  return (
    <ErrorBoundary FallbackComponent={ErrorBoundaryFallbackUI}>
      <Flex justifyContent="space-between" alignItems="center" mr={4}>
        <Text
          style={{ color: Colors.Text.Warning.Default, paddingLeft: "8px" }}
        >
          <FormattedMessage
            defaultMessage="⚠️ You’re in Preview Mode"
            id="asjwT1EhtTucDPIS"
          />
        </Text>
        <Button
          color="primary"
          variant="emphasized"
          onClick={updateTableWithDefaultValues}
          // disabled={containerData.isLoading || containerData.isRefetching}
          disabled
        >
          {intl.formatMessage(containerTechDefaultButtonLabelMessage)}
        </Button>
      </Flex>
      <ContainerTechTable
        isLoading={containerData.isLoading || containerData.isRefetching}
        // tableData={config.settings.hostContainerTech.value}
        tableData={containerData.data ?? []}
        tableColumnsV2={tableColumnsV2}
      />
    </ErrorBoundary>
  );
};

export default ContainerTechnologies;
