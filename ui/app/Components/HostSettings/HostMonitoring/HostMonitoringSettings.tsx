import { Flex } from '@dynatrace/strato-components/layouts';
import React from 'react';
import { useIntl } from 'react-intl';
import { optionsForEnableDisable, optionsForHostMonitoringMode } from '../../../constants/selectOptions';
import { useSettingsContext } from '../../../Context/SettingsContextV2/SettingsContextV2';
import CustomSelect from '../../Reusable/FormComponents/Custom/CustomSelect/CustomSelect';
import { hostMonitoringLabelMessage, hostMonitoringModeLabelMessage } from '../messages';
import type { HostMonitoringModeSettingsType, HostMonitoringSettingsType } from '../../../Interfaces/hostSettingsTypes';
import type { SelectSingleValueType } from '../../../Interfaces/Interfaces';

const HostMonitoringSettings: React.FC = () => {
  const { config, handleHostSettingsConfigs } = useSettingsContext();

  const intl = useIntl();

  const handleHostMonitoringSettings = (currentValue: SelectSingleValueType) => {
    handleHostSettingsConfigs({
      hostMonitoring: {
        value: currentValue as HostMonitoringSettingsType['value'],
      },
    });
  };

  const handleHostMonitoringModeSettings = (currentValue: SelectSingleValueType) => {
    handleHostSettingsConfigs({
      hostMonitoringMode: {
        value: currentValue as HostMonitoringModeSettingsType['value'],
      },
    });
  };

  if (config.type !== 'HostSettings') return null;

  return (
    <Flex flexDirection='row' gap={32} alignItems='center'>
      {/* Host Monitoring. Like Monitor/Do Not Monitor */}
      <Flex flexItem>
        <CustomSelect
          label={intl.formatMessage(hostMonitoringLabelMessage)}
          value={config.settings.hostMonitoring.value}
          options={optionsForEnableDisable}
          onChange={handleHostMonitoringSettings}
          dataTestid='host-monitoring'
        />
      </Flex>

      {/* Monitoring Mode Settings. Like FullStack/Infra */}
      <Flex flexItem>
        <CustomSelect
          label={intl.formatMessage(hostMonitoringModeLabelMessage)}
          value={config.settings.hostMonitoringMode.value}
          options={optionsForHostMonitoringMode}
          onChange={handleHostMonitoringModeSettings}
          dataTestid='host-monitoring-mode'
        />
      </Flex>
    </Flex>
  );
};

export default HostMonitoringSettings;
