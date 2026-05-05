import React from 'react';
import { useSettingsContext } from '../../../Context/SettingsContextV2/SettingsContextV2';
import HostSettings from '../../HostSettings/Index';
import ProcessGroupSettings from '../../ProcessGroupSettings/Index';

const ConfigurationSettings: React.FC = () => {
  /** Context */
  const { config } = useSettingsContext();

  return (
    <div>
      {/* Render Settings Component based on Config Type */}
      {config.type === 'HostSettings' ? <HostSettings /> : <ProcessGroupSettings />}
    </div>
  );
};

export default ConfigurationSettings;
