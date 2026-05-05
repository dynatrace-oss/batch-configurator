import { Flex } from "@dynatrace/strato-components/layouts";
import { type ErrorResponse } from "@dynatrace-sdk/client-query";
import React from "react";
import { ErrorBoundary } from "react-error-boundary";
import GenericDataTableV2 from "../../Reusable/DataTableV2/GenericDataTableV2";
import {
  ErrorBoundaryFallbackUI,
  ErrorFallbackUIFetchingDQL,
} from "../../Reusable/ErrorBoundaryFallback/ErrorBoundaryFallback";
import type {
  ConfigMetaDataType,
  DataTableColumnDefinition,
} from "../../../Interfaces/Interfaces";

export interface ConfigDataTableProps {
  isLoading: boolean;
  isError: boolean;
  columns: DataTableColumnDefinition<ConfigMetaDataType>[];
  tableData: ConfigMetaDataType[];
  error: ErrorResponse | null;
}

const ConfigDataTable: React.FC<ConfigDataTableProps> = ({
  columns,
  isLoading,
  isError,
  tableData,
  error,
}) => {
  return (
    <Flex style={{ width: "100%" }}>
      {!isError ? (
        <ErrorBoundary FallbackComponent={ErrorBoundaryFallbackUI}>
          <GenericDataTableV2
            isLoading={isLoading}
            columns={columns}
            data={tableData}
            emptyStateMessage="No Configurations Available!"
            variant={{ rowSeparation: "none", verticalDividers: false }}
          />
        </ErrorBoundary>
      ) : null}
      {isError ? (
        <ErrorFallbackUIFetchingDQL
          heading="Error while fetching Configurations"
          error={{
            message: error?.message ?? "",
            name: "Error while fetching Configurations",
          }}
        />
      ) : null}
    </Flex>
  );
};

export default ConfigDataTable;
