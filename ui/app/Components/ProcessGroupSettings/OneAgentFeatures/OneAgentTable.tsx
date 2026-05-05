import { Button } from "@dynatrace/strato-components/buttons";
import { Chip } from "@dynatrace/strato-components-preview/content";
import { Switch } from "@dynatrace/strato-components-preview/forms";
import { DeleteIcon } from "@dynatrace/strato-icons";
import { isUndefined } from "lodash-es";
import React, { useMemo } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { FormattedMessage } from "react-intl";
import { useSearchParams } from "react-router-dom";
import { useSettingsContext } from "../../../Context/SettingsContextV2/SettingsContextV2";
import GenericDataTableV2 from "../../Reusable/DataTableV2/GenericDataTableV2";
import { ErrorBoundaryFallbackUI } from "../../Reusable/ErrorBoundaryFallback/ErrorBoundaryFallback";
import { notSupportedLabelMessage } from "../messages";
import type { OneagentFeatureType } from "../../../Interfaces/processGroupTypes";
import type { DataTableColumnDefinition } from "../../../Interfaces/Interfaces";

interface OneAgentTableProps {
  features: OneagentFeatureType[];
  deleteOneAgentFeature: (singleFeature: OneagentFeatureType) => void;
  updateOneAgentFeatures: (features: OneagentFeatureType[]) => void;
}

const OneAgentTable: React.FC<OneAgentTableProps> = ({
  features,
  deleteOneAgentFeature,
  updateOneAgentFeatures,
}) => {
  const { config } = useSettingsContext();

  /** Actually Need to take from Props, Since this Comp is deeply nested, which makes it to take from 5-6 parent components. So, Directly taking from URL */
  const [params] = useSearchParams();
  const isReadConfig = params.get("readConfig");

  const columnsV2 = useMemo<DataTableColumnDefinition<OneagentFeatureType>[]>(
    () => [
      {
        header: "Enabled",
        accessor: "enabled",
        id: "enabled",
        alignment: "center",
        cell: ({ rowData }) => {
          if (
            Object.hasOwn(rowData, "enabled") &&
            config.type === "ProcessGroups"
          ) {
            return (
              <Switch
                value={rowData.enabled}
                name="enabled"
                onChange={(newValue) => {
                  const updatedFeatures =
                    config.settings.oneAgentFeatures.value.map((f) =>
                      f.key === rowData.key ? { ...f, enabled: newValue } : f,
                    );
                  updateOneAgentFeatures(updatedFeatures);
                }}
              />
            );
          } else {
            return <div></div>;
          }
        },
      },
      {
        header: "Key",
        accessor: "key",
        id: "key",
        alignment: "center",
        width: "content",
      },
      {
        header: "Instrumentation",
        accessor: "instrumentation",
        id: "instrumentation",
        alignment: "center",
        cell: ({ rowData }) => {
          if (
            Object.hasOwn(rowData, "instrumentation") &&
            !isUndefined(rowData.instrumentation) &&
            config.type === "ProcessGroups"
          ) {
            return (
              <Switch
                value={rowData.instrumentation}
                name="instrumentation"
                onChange={(newValue) => {
                  const updatedFeatures =
                    config.settings.oneAgentFeatures.value.map((f) =>
                      f.key === rowData.key
                        ? { ...f, instrumentation: newValue }
                        : f,
                    );
                  updateOneAgentFeatures(updatedFeatures);
                }}
              />
            );
          } else {
            return (
              <Chip>
                <FormattedMessage {...notSupportedLabelMessage} />
              </Chip>
            );
          }
        },
      },
      {
        header: "Forcible",
        accessor: "forcible",
        id: "forcible",
        alignment: "center",
        cell: ({ rowData }) => {
          if (
            Object.hasOwn(rowData, "forcible") &&
            !isUndefined(rowData.forcible) &&
            config.type === "ProcessGroups"
          ) {
            return (
              <Switch
                value={rowData.forcible}
                name="forcible"
                onChange={(newValue) => {
                  const updatedFeatures =
                    config.settings.oneAgentFeatures.value.map((f) =>
                      f.key === rowData.key ? { ...f, forcible: newValue } : f,
                    );
                  updateOneAgentFeatures(updatedFeatures);
                }}
              />
            );
          } else {
            return (
              <Chip>
                <FormattedMessage {...notSupportedLabelMessage} />
              </Chip>
            );
          }
        },
      },
      {
        header: "Delete",
        accessor: "delete",
        id: "delete",
        alignment: "center",
        cell: ({ rowData }) => (
          <Button
            onClick={() => deleteOneAgentFeature(rowData)}
            color="critical"
          >
            <DeleteIcon />
          </Button>
        ),
      },
    ],
    [config, deleteOneAgentFeature, updateOneAgentFeatures],
  );

  return (
    <ErrorBoundary FallbackComponent={ErrorBoundaryFallbackUI}>
      <GenericDataTableV2
        columns={columnsV2}
        data={features}
        isThereRowActions={false}
        isLoading={false}
        pageOptionsSize={[4, 5]}
        visibleColumnsInTable={{ delete: !isReadConfig }}
      />
    </ErrorBoundary>
  );
};

export default OneAgentTable;
