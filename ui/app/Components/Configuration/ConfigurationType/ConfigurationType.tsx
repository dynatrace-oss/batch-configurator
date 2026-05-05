import { HostsIcon, ProcessGroupIcon } from '@dynatrace/strato-icons';
import React from 'react';
import {
  initialHostConfigValues,
  initialProcessGroupConfigValues,
} from '../../../Context/SettingsContextV2/InitialValues';
import { useSettingsContext } from '../../../Context/SettingsContextV2/SettingsContextV2';
import StyledRadio from '../../Reusable/FormComponents/StyledRadio/StyledRadio';
import type { SettingType } from '../../../Interfaces/Interfaces';

interface ConfigurationSelectPropsType {
  isReadConfig: boolean;
}

const ConfigurationType: React.FC<ConfigurationSelectPropsType> = ({ isReadConfig }) => {
  const { selectedType, setSelectedType, setConfig } = useSettingsContext();

  const handleChange = (type: string) => {
    setSelectedType(type as SettingType);

    if (type === 'ProcessGroups') {
      setConfig(initialProcessGroupConfigValues);
    } else {
      setConfig(initialHostConfigValues);
    }
  };

  return (
    <div>
      <StyledRadio
        radioVal={selectedType}
        onChange={handleChange}
        radioList={[
          {
            key: 1,
            icon: <HostsIcon />,
            title: 'Hosts',
            subTitle: 'Host Related Settings',
            value: 'HostSettings',
            isDisabled: isReadConfig && selectedType === 'ProcessGroups', // Disable Host settings when read config settings type is PG
          },
          {
            key: 2,
            icon: <ProcessGroupIcon />,
            title: 'Process Groups',
            subTitle: 'ProcessGroups Related Settings',
            value: 'ProcessGroups',
            isDisabled: isReadConfig && selectedType === 'HostSettings', // Disable PG settings when read config settings type is HS
          },
        ]}
      />
    </div>
  );
};

export default ConfigurationType;
