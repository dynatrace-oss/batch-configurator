import { Flex } from '@dynatrace/strato-components/layouts';
import React from 'react';
import { useIntl } from 'react-intl';
import { optionsForEnableDisable } from '../../../constants/selectOptions';
import { useSettingsContext } from '../../../Context/SettingsContextV2/SettingsContextV2';
import CustomSelect from '../../Reusable/FormComponents/Custom/CustomSelect/CustomSelect';
import { hostCrashDumpLabelMessage } from '../messages';
import type { HostCrashDumpAnalyticsType } from '../../../Interfaces/hostSettingsTypes';
import type { SelectSingleValueType } from '../../../Interfaces/Interfaces';

const CrashDumpAnalysis: React.FC = () => {
  const { config, handleHostSettingsConfigs } = useSettingsContext();

  const intl = useIntl();

  const handleHostCrashDumpSettings = (currentValue: SelectSingleValueType) => {
    handleHostSettingsConfigs({
      hostCrashDump: {
        value: currentValue as HostCrashDumpAnalyticsType['value'],
      },
    });
  };

  if (config.type !== 'HostSettings') return null;

  return (
    <Flex>
      <CustomSelect
        label={intl.formatMessage(hostCrashDumpLabelMessage)}
        value={config.settings.hostCrashDump.value}
        options={optionsForEnableDisable}
        onChange={handleHostCrashDumpSettings}
        dataTestid='select-crash-dump'
      />
    </Flex>
  );
};

export default CrashDumpAnalysis;
