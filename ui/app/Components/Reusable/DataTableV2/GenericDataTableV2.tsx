import {
  DataTable,
  type DataTableProps,
  type DataTableColumnDef,
  type DataTableColumnVisibilityState,
} from "@dynatrace/strato-components-preview/tables";
import { isUndefined } from "lodash-es";
import React, { type ReactElement } from "react";
import { type MessageDescriptor } from "react-intl";
import CustomEmptyState from "../CustomEmptyState/CustomEmptyState";

interface SelectRowsExtraOptions {
  selectAllBehavior: "page" | "all" | undefined;
  disableRowSelection?: (row: unknown) => boolean;
  limit?: number;
}

// component generic
type GenericDataTableV2Props<T> = {
  data: T[];
  isLoading: boolean;
  columns: DataTableColumnDef<T>[];
  isThereRowActions?: boolean;
  rowActionsJsx?: (rowData: T) => ReactElement;
  selectableRows?: boolean | SelectRowsExtraOptions;
  selectedRows?: Record<string, boolean>;
  onRowSelectionChange?: (selectedRows: Record<string, boolean>) => void;
  emptyStateMessage?: string;
  pageOptionsSize?: number[];
  emptyDataMessage?: MessageDescriptor;
  visibleColumnsInTable?: DataTableColumnVisibilityState;
  isThereExpandableRows?: boolean;
  expandableRowsJsx?: (rowData: T) => ReactElement;
  isThereTableHeaderActions?: boolean;
  tableHeaderActionsJsx?: () => ReactElement;
} & DataTableProps<T>;

const GenericDataTableV2 = <T,>(props: GenericDataTableV2Props<T>) => {
  const {
    data,
    isLoading,
    columns,
    rowActionsJsx,
    isThereRowActions,
    selectableRows,
    selectedRows,
    onRowSelectionChange,
    pageOptionsSize,
    emptyDataMessage,
    visibleColumnsInTable,
    isThereExpandableRows,
    expandableRowsJsx,
    isThereTableHeaderActions,
    tableHeaderActionsJsx,
  } = props;

  const secondaryEmptyStateMessage = "There is no data to be shown.";

  return (
    <div style={{ width: "100%" }}>
      <DataTable
        columns={columns}
        data={data}
        fullWidth
        resizable
        sortable
        loading={isLoading}
        variant={{
          rowDensity: "comfortable",
          rowSeparation: props.variant?.rowSeparation ?? "horizontalDividers",
          verticalDividers: props.variant?.verticalDividers ?? true,
          contained: props.variant?.contained ?? true,
          verticalAlignment: "center",
        }}
        selectableRows={selectableRows}
        selectedRows={selectedRows}
        onRowSelectionChange={onRowSelectionChange}
        columnVisibility={visibleColumnsInTable}
      >
        {/* Table Pagination */}
        <DataTable.Pagination
          pageSizeOptions={pageOptionsSize ?? [10, 15]}
          defaultPageSize={pageOptionsSize ? pageOptionsSize[0] : 10}
        />
        {/* For Table Actions */}
        {!isUndefined(isThereRowActions) && !isUndefined(rowActionsJsx) && (
          <DataTable.RowActions>
            {(row: T) => rowActionsJsx(row)}
          </DataTable.RowActions>
        )}

        {/* For Expandable rows. */}
        {!isUndefined(isThereExpandableRows) &&
          !isUndefined(expandableRowsJsx) && (
            <DataTable.ExpandableRow>
              {({ row }: { row: T }) => expandableRowsJsx(row)}
            </DataTable.ExpandableRow>
          )}

        {/* Empty State if Query Result is 0  */}
        <DataTable.EmptyState style={{ padding: "15px" }}>
          <CustomEmptyState
            context="table"
            type="no-result"
            titleMessage={emptyDataMessage}
          />
        </DataTable.EmptyState>

        {/* For Table Header Actions */}
        {!isUndefined(isThereTableHeaderActions) &&
          !isUndefined(tableHeaderActionsJsx) && (
            <DataTable.TableActions>
              {tableHeaderActionsJsx()}
            </DataTable.TableActions>
          )}

        {/* Customized Empty State Value */}
        <DataTable.EmptyState>
          {props.emptyStateMessage ?? secondaryEmptyStateMessage}
        </DataTable.EmptyState>
      </DataTable>
    </div>
  );
};

export default GenericDataTableV2;
