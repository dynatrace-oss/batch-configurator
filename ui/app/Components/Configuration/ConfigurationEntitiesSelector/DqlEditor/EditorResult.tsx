import { Skeleton } from "@dynatrace/strato-components/content";
import { Container, Flex } from "@dynatrace/strato-components/layouts";
import { type ResultRecord } from "@dynatrace-sdk/client-query";
import React, { Fragment } from "react";
import { FormattedMessage } from "react-intl";
import GenericDataTableV2 from "../../../Reusable/DataTableV2/GenericDataTableV2";
import { queryWithNoRecordsMessage, emptyContainerMessage } from "./messages";
import type {
  SelectRowInTableType,
  DataTableColumnDefinition,
} from "../../../../Interfaces/Interfaces";

export interface SelectableRowType {
  selectedRows: SelectRowInTableType;
  setSelectedRows: (rows: SelectRowInTableType) => void;
}

export interface EditorResultProps extends SelectableRowType {
  tableV2Columns: DataTableColumnDefinition<ResultRecord | null>[];
  queryRecords: (ResultRecord | null)[];
  queryStatus: "idle" | "loading" | "success" | "error";
}

const QueryWithZeroRecords: React.FC = () => {
  return (
    <Container>
      <Flex>
        <FormattedMessage {...queryWithNoRecordsMessage} />
      </Flex>
    </Container>
  );
};

const EmptyContainerWhenQueryNotRunning: React.FC = () => {
  return (
    <Container>
      <Flex>
        <FormattedMessage {...emptyContainerMessage} />
      </Flex>
    </Container>
  );
};

const EditorResult: React.FC<EditorResultProps> = (props) => {
  const {
    queryRecords,
    tableV2Columns,
    queryStatus,
    selectedRows,
    setSelectedRows,
  } = props;

  return (
    <Fragment>
      {queryStatus === "loading" ? <Skeleton height={230} /> : null}

      {/* If Table is Suited, and Query Result is greater than 0 */}
      {queryStatus === "success" && queryRecords.length > 0 ? (
        <GenericDataTableV2
          columns={tableV2Columns}
          data={queryRecords}
          isLoading={false}
          isThereRowActions={false}
          pageOptionsSize={[4, 5]} // limiting to only 5 results. Bcoz we're showing this table in modal
          selectableRows={{ selectAllBehavior: "all" }}
          selectedRows={selectedRows}
          onRowSelectionChange={setSelectedRows}
          variant={{ rowSeparation: "horizontalDividers" }}
        />
      ) : null}

      {/* If Table is Suited, and Query is Success, and Query Result is 0  */}
      {queryStatus === "success" && queryRecords.length === 0 ? (
        <QueryWithZeroRecords />
      ) : null}

      {queryStatus === "idle" ? <EmptyContainerWhenQueryNotRunning /> : null}
    </Fragment>
  );
};

export default EditorResult;
