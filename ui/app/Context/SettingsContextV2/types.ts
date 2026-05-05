import type { HostConfigTypes } from '../../Interfaces/hostSettingsTypes';
import type { AppSupportedSettingsType, ReadConfigType, SettingType } from '../../Interfaces/Interfaces';
import type { ProcessGroupConfigTypes } from '../../Interfaces/processGroupTypes';

export interface SettingsContextType {
  selectedType: SettingType;
  config: AppSupportedSettingsType;
  setSelectedType: (type: SettingType) => void;
  setConfig: React.Dispatch<React.SetStateAction<AppSupportedSettingsType>>;
  handleProcessGroupsConfig: (updatedSettings: Partial<ProcessGroupConfigTypes>) => void;
  handleHostSettingsConfigs: (updatedSettings: Partial<HostConfigTypes>) => void;
  applyReadConfigSettings: (editInfo: ReadConfigType) => void;
  resetConifgValues: () => void;
}
