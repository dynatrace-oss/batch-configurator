import React, { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { initialTimeframeValue } from './IntialValues';
import useFetchConfigs from './useFetchConfigs';
import type { ConfigurationsContextType, ConfigRefetchType } from './types';
import type { QueryTimeFrameType } from '../../Interfaces/Interfaces';

interface ChildrenProps {
  children: ReactNode;
}

export const ConfigurationContext = createContext<ConfigurationsContextType | null>(null);

/** Context Hook */
export function useConfigurationsContext() {
  const context = useContext(ConfigurationContext);
  if (!context) {
    throw new Error('useConfigurationsContext must be used within provider');
  }
  return context;
}

const ConfigsContextProvider: React.FC<ChildrenProps> = ({ children }) => {
  /**
   * For Timeframe Values
   */
  const [timeframeValue, setTimeframeValue] = useState(initialTimeframeValue);

  const updateTimeFrame = useCallback((val: QueryTimeFrameType) => {
    setTimeframeValue(val);
  }, []);

  /**
   * Takes the timeframe and Queries Config Events
   */
  const configFetchResult = useFetchConfigs({ timeframe: timeframeValue });

  /**
   * Context Values for Children
   */
  const contextValues: ConfigurationsContextType = useMemo(() => {
    return {
      configList: configFetchResult.configList,
      error: configFetchResult.error,
      isError: configFetchResult.isLoadingError || configFetchResult.isError || configFetchResult.isRefetchError,
      isLoading: configFetchResult.isLoading || configFetchResult.isRefetching,
      isSuccess: configFetchResult.isSuccess,
      refetch: () => configFetchResult.refetch() as unknown as ConfigRefetchType,
      timeframe: timeframeValue,
      updateTimeFrame,
    };
  }, [configFetchResult, timeframeValue, updateTimeFrame]);

  return <ConfigurationContext.Provider value={contextValues}>{children}</ConfigurationContext.Provider>;
};

export default ConfigsContextProvider;
