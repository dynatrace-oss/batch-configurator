import { Flex } from "@dynatrace/strato-components/layouts";
import { Link } from "@dynatrace/strato-components/typography";
import { Chip, Avatar } from "@dynatrace/strato-components-preview/content";
import { CheckmarkIcon, WarningIcon } from "@dynatrace/strato-icons";
import React, { useMemo } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { useSearchParams } from "react-router-dom";
import { failedMessage, successMessage, tableColumnMessages } from "./messages";
import type {
  ConfigMetaDataType,
  DataTableColumnDefinition,
} from "../../../Interfaces/Interfaces";

const useGiveTableColumns = () => {
  const intl = useIntl();

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, setUrlSearchParams] = useSearchParams();

  const columns: DataTableColumnDefinition<ConfigMetaDataType>[] = useMemo(
    () => [
      {
        header: intl.formatMessage(tableColumnMessages.nameHeader),
        accessor: "configName",
        id: "configName",
        alignment: "left",
        width: "1fr",
        cell: ({ rowData }) => {
          // TODO: fix Style
          return (
            <Link
              style={{ marginLeft: "8px", cursor: "pointer" }}
              onClick={() =>
                setUrlSearchParams({ readConfig: rowData.configId })
              }
            >
              {rowData.configName}
            </Link>
          );
        },
      },
      {
        header: intl.formatMessage(tableColumnMessages.configTypeHeader),
        accessor: "configType",
        id: "configType",
      },
      {
        header: intl.formatMessage(tableColumnMessages.statusHeader),
        accessor: "configStatus",
        id: "configStatus",
        cell: ({ rowData }) => {
          if (rowData.configStatus === "Success") {
            return (
              <Chip color="success" size="condensed">
                <Chip.Prefix>
                  <CheckmarkIcon />
                </Chip.Prefix>
                <FormattedMessage {...successMessage} />
              </Chip>
            );
          } else {
            return (
              <Chip color="critical" size="condensed">
                <Chip.Prefix>
                  <WarningIcon />
                </Chip.Prefix>
                <FormattedMessage {...failedMessage} />
              </Chip>
            );
          }
        },
      },
      {
        header: intl.formatMessage(tableColumnMessages.authorHeader),
        accessor: "configAuthor",
        id: "configAuthor",
        cell: ({ rowData }) => {
          // U stands for Unknown
          const firstAlphabet: string = rowData.configAuthor[0];
          return (
            <Flex>
              <Avatar abbreviation={firstAlphabet} size="small">
                <Avatar.Label>{rowData.configAuthor}</Avatar.Label>
              </Avatar>
            </Flex>
          );
        },
      },
      {
        header: intl.formatMessage(tableColumnMessages.createdTimeHeader),
        accessor: "createdTime",
        id: "createdTime",
        columnType: "date",
      },
    ],
    [intl, setUrlSearchParams],
  );

  return { columns };
};

export default useGiveTableColumns;
