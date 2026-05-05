import { Flex } from '@dynatrace/strato-components/layouts';
import React from 'react';
import { useIntl } from 'react-intl';
import { optionsForEnableDisable } from '../../../constants/selectOptions';
import { useSettingsContext } from '../../../Context/SettingsContextV2/SettingsContextV2';
import CustomSelect from '../../Reusable/FormComponents/Custom/CustomSelect/CustomSelect';
import { developerObservabilityLabelMessage } from '../messages';
import type { SelectSingleValueType } from '../../../Interfaces/Interfaces';
import type { ProcessGroupDeveloperObservabilityType } from '../../../Interfaces/processGroupTypes';

/** Developer Observability Settings */
const DeveloperObservability: React.FC = () => {
  const { handleProcessGroupsConfig, config } = useSettingsContext();

  const intl = useIntl();

  const handleDeveloperObservabilityChange = (currentValue: SelectSingleValueType) => {
    handleProcessGroupsConfig({
      processGroupDeveloperObservability: {
        value: currentValue as ProcessGroupDeveloperObservabilityType['value'],
      },
    });
  };

  if (config.type !== 'ProcessGroups') return null;

  return (
    <Flex>
      <CustomSelect
        label={intl.formatMessage(developerObservabilityLabelMessage)}
        value={config.settings.processGroupDeveloperObservability.value}
        options={optionsForEnableDisable}
        onChange={handleDeveloperObservabilityChange}
      />
    </Flex>
  );
};

export default DeveloperObservability;
