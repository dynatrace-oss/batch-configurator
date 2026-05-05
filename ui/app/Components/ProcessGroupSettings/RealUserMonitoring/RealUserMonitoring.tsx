import { Flex } from '@dynatrace/strato-components/layouts';
import React from 'react';
import { useIntl } from 'react-intl';
import { optionsForEnableDisable } from '../../../constants/selectOptions';
import { useSettingsContext } from '../../../Context/SettingsContextV2/SettingsContextV2';
import CustomSelect from '../../Reusable/FormComponents/Custom/CustomSelect/CustomSelect';
import { rumSwitchLabelMessage } from '../messages';
import type { SelectSingleValueType } from '../../../Interfaces/Interfaces';
import type { ProcessGroupRumModeType } from '../../../Interfaces/processGroupTypes';

/** Real User Monitoring Settings */
const RealUserMonitoring: React.FC = () => {
  const { handleProcessGroupsConfig, config } = useSettingsContext();

  const intl = useIntl();

  const handleRumChange = (currentValue: SelectSingleValueType) => {
    handleProcessGroupsConfig({
      rum: {
        value: currentValue as ProcessGroupRumModeType['value'],
      },
    });
  };

  if (config.type !== 'ProcessGroups') return null;

  return (
    <Flex>
      {/* Rum Settings */}
      <CustomSelect
        label={intl.formatMessage(rumSwitchLabelMessage)}
        value={config.settings.rum.value}
        options={optionsForEnableDisable}
        onChange={handleRumChange}
      />
    </Flex>
  );
};

export default RealUserMonitoring;
