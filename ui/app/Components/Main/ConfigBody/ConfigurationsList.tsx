import { Flex } from "@dynatrace/strato-components/layouts";
import { FilterBar } from "@dynatrace/strato-components-preview/filters";
import { TextInput } from "@dynatrace/strato-components-preview/forms";
import { MagnifyingGlassIcon, XmarkIcon } from "@dynatrace/strato-icons";
import { getCurrentUserDetails } from "@dynatrace-sdk/app-environment";
import React, { useMemo, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useIntl } from "react-intl";
import { useConfigurationsContext } from "../../../Context/ConfigsContext/ConfigsContext";
import useGiveDataTableFilter from "../../../hooks/useGiveTableFilterData";
import { ErrorBoundaryFallbackUI } from "../../Reusable/ErrorBoundaryFallback/ErrorBoundaryFallback";
import ConfigAuthorFilter from "./ConfigAuthorFilter";
import ConfigDataTable from "./ConfigDataTable";
import ConfigRefreshButton from "./ConfigRefreshButton";
import ConfigResetButton from "./ConfigResetButton";
import ConfigTimeframeSelector from "./ConfigTimeframeSelector";
import { filterBarPlaceholderMessage } from "./messages";
import useGiveTableColumns from "./useGiveTableColumns";
import type {
  ConfigMetaDataType,
  SelectSingleValueType,
} from "../../../Interfaces/Interfaces";
import type { ResultRecord } from "@dynatrace-sdk/client-query";

// select value when option is 'All'
export const ALL_CONFIGS_VALUE = "all";

const ConfigurationsList: React.FC = () => {
  /** Internal State */
  const [searchInput, setSearchInput] = useState("");
  const [configAuthor, setConfigAuthor] = useState<string | null>(
    () => getCurrentUserDetails().name,
  );

  /** Table Columns */
  const { columns } = useGiveTableColumns();

  /** Intl */
  const intl = useIntl();

  /** Context Values */
  const { isError, isLoading, error, configList } = useConfigurationsContext();

  const configMeta = useMemo(
    () => configList.map((each) => each.configMetaData),
    [configList],
  );

  // Custom Hooks
  const { dataTableFilteredData, onFilterChange } = useGiveDataTableFilter({
    queryRecords: configMeta as unknown as ResultRecord[],
  });

  /** For Updating Filter Bar */
  const handleFilter = (val: string) => {
    setSearchInput(val);
    onFilterChange({ filterItem: { value: val } });
  };

  /** Resets Filter Bar (TextInput & FilterValues) */
  const handleSearchReset = () => {
    setSearchInput("");
    onFilterChange({});
  };

  /** Reset handler to reset FilterBar, Config Author */
  const handleAllFiltersReset = () => {
    setSearchInput("");
    onFilterChange({});
    setConfigAuthor(ALL_CONFIGS_VALUE); // reset to `all` configs
  };

  /** Table Actions -> Filter Bar */
  const tableActions = () => {
    return (
      <FilterBar onFilterChange={() => {}} style={{ width: "100%" }}>
        <FilterBar.Item name="filterItem" label="Filter">
          <TextInput
            data-testid="configs-search-box"
            placeholder={intl.formatMessage(filterBarPlaceholderMessage)}
            value={searchInput}
            onChange={handleFilter}
          >
            <TextInput.Prefix>
              <MagnifyingGlassIcon />
            </TextInput.Prefix>
            <TextInput.Suffix>
              <TextInput.Button onClick={handleSearchReset}>
                <XmarkIcon />
              </TextInput.Button>
            </TextInput.Suffix>
          </TextInput>
        </FilterBar.Item>
      </FilterBar>
    );
  };

  return (
    <ErrorBoundary FallbackComponent={ErrorBoundaryFallbackUI}>
      <Flex flexDirection="column" mt={6}>
        {/* First Container -> Table Toolbar like filter, timeframe, refresh button etc.. */}

        {/* First Internal Container - Filter Bar, Owner Filter */}
        <Flex justifyContent="space-between" alignItems="center">
          <Flex justifyContent="flex-start" rowGap={6}>
            <Flex>{tableActions()}</Flex>
            <Flex>
              <ConfigAuthorFilter
                value={configAuthor}
                handleAuthorFilter={(val: SelectSingleValueType) =>
                  setConfigAuthor(val)
                }
                currentUserDetails={getCurrentUserDetails().name}
              />
            </Flex>
            <Flex alignSelf="self-end">
              <ConfigResetButton handleReset={handleAllFiltersReset} />
            </Flex>
          </Flex>

          {/* Second Internal Container - TimeFrame & Refresh Button */}
          <Flex alignSelf="self-end">
            <ConfigTimeframeSelector />
            <ConfigRefreshButton />
          </Flex>
        </Flex>

        {/* Second Container -> Table */}
        <Flex>
          <ConfigDataTable
            columns={columns}
            isLoading={isLoading}
            isError={isError}
            error={error}
            tableData={(
              dataTableFilteredData as unknown as ConfigMetaDataType[]
            ).filter((eachConfig) => {
              // Show All configs, when value is all/null/ includes dt.missing
              if (
                configAuthor === ALL_CONFIGS_VALUE ||
                configAuthor === null ||
                configAuthor.includes("dt.missing")
              ) {
                return true; // keep all configs
              }
              return eachConfig?.configAuthor === configAuthor;
            })}
          />
        </Flex>
      </Flex>
    </ErrorBoundary>
  );
};

export default ConfigurationsList;
