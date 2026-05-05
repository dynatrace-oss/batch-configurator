import { Flex } from "@dynatrace/strato-components/layouts";
import React from "react";
import GenericDataTableV2 from "../../Reusable/DataTableV2/GenericDataTableV2";
import type { ContainerTechnologiesType } from "../../../Interfaces/hostSettingsTypes";
import type { DataTableColumnDefinition } from "../../../Interfaces/Interfaces";

export interface ContainerTechTableProps {
  isLoading: boolean;
  tableColumnsV2: DataTableColumnDefinition<ContainerTechnologiesType>[];
  tableData: ContainerTechnologiesType[];
}

const ContainerTechTable: React.FC<ContainerTechTableProps> = (props) => {
  return (
    <Flex p={12}>
      <GenericDataTableV2
        columns={props.tableColumnsV2}
        data={props.tableData}
        isLoading={props.isLoading}
        pageOptionsSize={[10, 11]}
        visibleColumnsInTable={{ enabledByDefault: false }}
      />
    </Flex>
  );
};

export default ContainerTechTable;
