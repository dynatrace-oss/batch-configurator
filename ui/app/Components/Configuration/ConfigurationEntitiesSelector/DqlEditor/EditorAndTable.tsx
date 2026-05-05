import { Flex } from '@dynatrace/strato-components/layouts';
import React, { useMemo, useState } from 'react';
import { appInitialDqlQuery } from '../../../../constants/appQueries';
import { useSettingsContext } from '../../../../Context/SettingsContextV2/SettingsContextV2';
import useCustomDqlQuery from '../../../../hooks/useCustomDqlQuery';
import { extractColumnsAndTableDataFroDataTableV2, getDqlQueryButtonStatus } from '../../../../utils/helpers';
import { showErrorToast } from '../../../Reusable/Toasts/toasts';
import Editor from './Editor';
import EditorResult from './EditorResult';
import type { EntityType, SelectRowInTableType } from '../../../../Interfaces/Interfaces';

/**
 * This Component Renders Editor & Editor Result in DataTableV2
 */
const EditorAndTable: React.FC<{ isReadConfig: boolean }> = ({ isReadConfig }) => {
  /**
   * Explanation for using two separate states for the query.
   *
   * - `queryString`: This state is passed to the `useDqlQuery` hook to fetch data.
   * - If we directly use the setter `setQueryString` on every keystroke, it triggers `useDqlQuery` to run and fetch data after every single character change, which can cause performance issues.
   *
   * To avoid this, we use a temporary state, `tempQueryString`, to hold the value of the editor as the user types.
   * Only when certain conditions are met (e.g., user clicks `run query` button),
   * we update the main `queryString` state with the value of `tempQueryString`, triggering the hook to run and query the data.
   *
   * This strategy helps minimize unnecessary API calls and optimizes the query process.
   */

  // settings context
  const { setConfig, config } = useSettingsContext();

  // Temporary state to hold the current query string while typing
  const [tempQueryString, setTempQueryString] = useState(config.grailQuery);

  // Main state used to trigger the data query (passed to the hook)
  const [queryString, setQueryString] = useState(config.grailQuery);

  // Handle Row Selection State
  const [selectedRows, setSelectedRows] = useState<SelectRowInTableType>(config.selectedRows);

  // run button
  const [shouldRunQuery, setShouldRunQuery] = useState(false);

  const {
    data: queryData,
    error: queryErrorDetails,
    isLoading: isQueryLoading,
    isRefetching: isQueryRefetching,
    refetch: refetchQueryOperation,
    status: dqlQueryStatus,
    fetchStatus,
  } = useCustomDqlQuery({
    body: { query: queryString },
    enabled: shouldRunQuery,
    queryKeyValue: `select-entities-dql-${queryString}`,
  });

  /** Handle Temp State Update */
  const handleTempQueryStringUpdate = (val: string) => setTempQueryString(val);

  /** Handle Run Query Button Click */
  const onClickQuery = () => {
    // it means user is queryng only required type of entity
    if (tempQueryString.includes(appInitialDqlQuery(config.type))) {
      setShouldRunQuery(true); // only run query if selectedSettingsType is same as DQL query entity
      setSelectedRows({});
      setQueryString(tempQueryString);
      void refetchQueryOperation();
    } else {
      showErrorToast({ title: `Error!`, message: `Cannot Query Other than ${config.type}!` });
    }
  };

  /** Get Table Columns Based on Query Result */
  const { columnsV2: tableV2Columns, records: queryRecords } = useMemo(
    () => extractColumnsAndTableDataFroDataTableV2(queryData),
    [queryData],
  );

  const handleSelectEntitiesInTable = (clickedRows: SelectRowInTableType) => {
    setSelectedRows(clickedRows);

    if (queryData?.records) {
      const entities = queryData.records.filter((_, index) => clickedRows[index]);

      const hasRequiredProperties = entities.every((eachEntity) => {
        const hasId = eachEntity?.id !== undefined;
        const hasEntityName = eachEntity?.['entity.name'] !== undefined;
        return hasId && hasEntityName;
      });

      if (hasRequiredProperties) {
        setConfig((prevValues) => ({
          ...prevValues,
          entities: entities as unknown as EntityType[],
          selectedRows: clickedRows,
        }));
      } else {
        showErrorToast({ title: 'Error!', message: 'Modify DQL that returns Entity Id' });
      }
    }
  };

  return (
    <Flex flexDirection='column' marginLeft={24}>
      <Editor
        handleTempQueryStringUpdate={handleTempQueryStringUpdate}
        queryErrorDetails={queryErrorDetails}
        queryStatus={getDqlQueryButtonStatus({
          fetchStatus,
          isLoading: isQueryLoading,
          isRefetching: isQueryRefetching,
          dqlStatus: dqlQueryStatus,
        })}
        onClickQuery={onClickQuery}
        queryString={queryString}
        isReadConfig={isReadConfig}
      />
      <EditorResult
        tableV2Columns={tableV2Columns}
        queryRecords={queryRecords}
        selectedRows={selectedRows}
        setSelectedRows={handleSelectEntitiesInTable}
        queryStatus={getDqlQueryButtonStatus({
          fetchStatus,
          isLoading: isQueryLoading,
          isRefetching: isQueryRefetching,
          dqlStatus: dqlQueryStatus,
        })}
      />
    </Flex>
  );
};

export default EditorAndTable;
