import { Flex } from '@dynatrace/strato-components/layouts';
import React from 'react';
import { useIntl } from 'react-intl';
import { optionsForEECperformanceProfile, optionsForEnableDisable } from '../../../constants/selectOptions';
import { useSettingsContext } from '../../../Context/SettingsContextV2/SettingsContextV2';
import CustomSelect from '../../Reusable/FormComponents/Custom/CustomSelect/CustomSelect';
import { hostEECSettingsLabelMessages } from './messages';
import type { ExtensionExecutionControllerType } from '../../../Interfaces/hostSettingsTypes';
import type { SelectSingleValueType } from '../../../Interfaces/Interfaces';

const ExtensionExecutionContorller: React.FC = () => {
  const { config, handleHostSettingsConfigs } = useSettingsContext();

  const intl = useIntl();

  if (config.type !== 'HostSettings') return null;

  const handleEECValues = (currentValue: SelectSingleValueType, key: keyof ExtensionExecutionControllerType) => {
    handleHostSettingsConfigs({
      hostEEC: {
        value: {
          ...config.settings.hostEEC.value,
          [key]: currentValue,
        },
      },
    });
  };

  return (
    <Flex gap={40} width='100%' alignItems='center'>
      {/* Host Extension Execution Controller */}
      <Flex flexItem>
        <CustomSelect
          label={intl.formatMessage(hostEECSettingsLabelMessages.enabled)}
          value={config.settings.hostEEC.value.enabled}
          options={optionsForEnableDisable}
          onChange={(newValue) => handleEECValues(newValue, 'enabled')}
        />
      </Flex>

      <Flex
        gap={32}
        style={{ display: config.settings.hostEEC.value.enabled === 'ENABLE' ? 'flex' : 'none' }}
        data-testid='eec-other-extra-options'
        alignItems='center'
        flexItem
        flex={3}
      >
        {/* Ingest Active */}
        <CustomSelect
          label={intl.formatMessage(hostEECSettingsLabelMessages.ingestActive)}
          value={config.settings.hostEEC.value.ingestActive}
          options={optionsForEnableDisable}
          onChange={(newValue) => handleEECValues(newValue, 'ingestActive')}
          clearable={false} // user cannot send empty value, hence keeping as false
          required
        />

        {/* Stats Active */}
        <CustomSelect
          label={intl.formatMessage(hostEECSettingsLabelMessages.statsD)}
          value={config.settings.hostEEC.value.statsDActive}
          options={optionsForEnableDisable}
          onChange={(newValue) => handleEECValues(newValue, 'statsDActive')}
          clearable={false} // user cannot send empty value, hence keeping as false
          required
        />

        {/* Performance Profile */}
        <CustomSelect
          label={intl.formatMessage(hostEECSettingsLabelMessages.performanceProfile)}
          value={config.settings.hostEEC.value.performanceProfile}
          options={optionsForEECperformanceProfile}
          onChange={(newValue) => handleEECValues(newValue, 'performanceProfile')}
          clearable={false} // user cannot send empty value, hence keeping as false
          required
        />
      </Flex>
    </Flex>
  );
};

export default ExtensionExecutionContorller;
