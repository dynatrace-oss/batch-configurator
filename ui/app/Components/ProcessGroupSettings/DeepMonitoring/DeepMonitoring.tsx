import { Flex } from '@dynatrace/strato-components/layouts';
import React from 'react';
import { useIntl } from 'react-intl';
import { optionsForMonitoringMode } from '../../../constants/selectOptions';
import { useSettingsContext } from '../../../Context/SettingsContextV2/SettingsContextV2';
import CustomSelect from '../../Reusable/FormComponents/Custom/CustomSelect/CustomSelect';
import { monitoringModeLabelMessage } from '../messages';
import type { SelectSingleValueType } from '../../../Interfaces/Interfaces';
import type { ProcessGroupMonitoringModeType } from '../../../Interfaces/processGroupTypes';

/** Deep Monitoring Settings */
const DeepMonitoring: React.FC = () => {
  const { handleProcessGroupsConfig, config } = useSettingsContext();

  const intl = useIntl();

  const handleMonitoringModeChange = (currentValue: SelectSingleValueType) => {
    handleProcessGroupsConfig({
      processGroupMonitoring: {
        value: currentValue as ProcessGroupMonitoringModeType['value'],
      },
    });
  };

  if (config.type !== 'ProcessGroups') return null;

  return (
    <Flex>
      <CustomSelect
        label={intl.formatMessage(monitoringModeLabelMessage)}
        value={config.settings.processGroupMonitoring.value}
        options={optionsForMonitoringMode}
        onChange={handleMonitoringModeChange}
      />
    </Flex>
  );
};

export default DeepMonitoring;
