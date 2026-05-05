import React, { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import { showErrorToast } from '../../Components/Reusable/Toasts/toasts';
import { appEditQuery } from '../../constants/appQueries';
import { extractErrorMessage } from '../../utils/helpers';
import { initialHostConfigValues } from './InitialValues';
import type { SettingsContextType } from './types';
import type { HostConfigTypes } from '../../Interfaces/hostSettingsTypes';
import type { AppSupportedSettingsType, ReadConfigType, SettingType } from '../../Interfaces/Interfaces';
import type { ProcessGroupConfigTypes } from '../../Interfaces/processGroupTypes';

interface ChildrenProps {
  children: ReactNode;
}

const SettingsContextV2 = createContext<SettingsContextType | null>(null);

export const useSettingsContext = () => {
  const context = useContext(SettingsContextV2);
  if (!context) {
    throw new Error('useSettingsContext must be used within a SettingsProvider');
  }
  return context;
};

/**
 * Settings Context that can work with multiple types of settings
 */
const SettingsContextProviderV2: React.FC<ChildrenProps> = ({ children }) => {
  const [selectedType, setSelectedType] = useState<SettingType>('HostSettings');

  const [config, setConfig] = useState<AppSupportedSettingsType>(initialHostConfigValues);

  /** Handles ProcessGroupsSettings Values */
  const handleProcessGroupsConfig = useCallback(
    (updatedSettings: Partial<ProcessGroupConfigTypes>) => {
      if (config.type === 'ProcessGroups') {
        setConfig({
          ...config,
          settings: {
            ...config.settings,
            ...updatedSettings,
          },
        });
      }
    },
    [config],
  );

  /** Handles HostSettings Values */
  const handleHostSettingsConfigs = useCallback(
    (updatedSettings: Partial<HostConfigTypes>) => {
      if (config.type === 'HostSettings') {
        setConfig({
          ...config,
          settings: {
            ...config.settings,
            ...updatedSettings,
          },
        });
      }
    },
    [config],
  );

  /** Handles Read Config */
  const applyReadConfigSettings = useCallback((readInfo: ReadConfigType) => {
    if (readInfo.isReadConfig && readInfo.metaData?.configMetaData.configId) {
      try {
        const { type: readSettingsType, entities: editSettingsEntities } = readInfo.metaData.configSettings;
        const restOfTheSettings = readInfo.metaData.configSettings;
        const entityIds = editSettingsEntities.map((entity) => `"${entity.id}"`).join(',');

        // set it to state
        setConfig({ ...restOfTheSettings, grailQuery: appEditQuery({ entityIds, settings: readSettingsType }) });
        setSelectedType(readSettingsType);
      } catch (error: unknown) {
        console.log(error);
        const { message } = extractErrorMessage(error);
        showErrorToast({ title: 'Error Reading Settings Configuration', message });
      }
    }
  }, []);

  /** Reset Config, Used when adding a new config button */
  const resetConifgValues = useCallback(() => {
    setSelectedType('HostSettings');
    setConfig(initialHostConfigValues);
  }, []);

  const contextValue: SettingsContextType = useMemo(
    () => ({
      selectedType,
      config,
      setSelectedType,
      setConfig,
      handleHostSettingsConfigs,
      handleProcessGroupsConfig,
      resetConifgValues,
      applyReadConfigSettings,
    }),
    [
      selectedType,
      config,
      handleHostSettingsConfigs,
      handleProcessGroupsConfig,
      resetConifgValues,
      applyReadConfigSettings,
    ],
  );

  return <SettingsContextV2.Provider value={contextValue}>{children}</SettingsContextV2.Provider>;
};

export default SettingsContextProviderV2;
