import { Flex } from '@dynatrace/strato-components/layouts';
import React from 'react';
import { useIntl } from 'react-intl';
import { optionsForEnableDisable } from '../../../constants/selectOptions';
import { useSettingsContext } from '../../../Context/SettingsContextV2/SettingsContextV2';
import CustomSelect from '../../Reusable/FormComponents/Custom/CustomSelect/CustomSelect';
import { connectivityAlertsLabelMessage } from '../messages';
import type { SelectSingleValueType } from '../../../Interfaces/Interfaces';
import type { ProcessGroupConnectivityAlertsType } from '../../../Interfaces/processGroupTypes';

/** Connectivity Alerts Settings */
const ConnectivityAlerts: React.FC = () => {
  const { handleProcessGroupsConfig, config } = useSettingsContext();

  const intl = useIntl();

  const handleConnectivityAlertsChange = (currentValue: SelectSingleValueType) => {
    handleProcessGroupsConfig({
      processGroupConnectivityAlerts: {
        value: currentValue as ProcessGroupConnectivityAlertsType['value'],
      },
    });
  };

  if (config.type !== 'ProcessGroups') return null;

  return (
    <Flex>
      <CustomSelect
        label={intl.formatMessage(connectivityAlertsLabelMessage)}
        value={config.settings.processGroupConnectivityAlerts.value}
        options={optionsForEnableDisable}
        onChange={handleConnectivityAlertsChange}
      />
    </Flex>
  );
};

export default ConnectivityAlerts;
