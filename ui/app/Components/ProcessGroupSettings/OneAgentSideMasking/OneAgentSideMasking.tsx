import { Flex } from '@dynatrace/strato-components/layouts';
import React from 'react';
import { useIntl } from 'react-intl';
import { optionsForEnableDisable } from '../../../constants/selectOptions';
import { useSettingsContext } from '../../../Context/SettingsContextV2/SettingsContextV2';
import { type OneAgentSideMaskingType } from '../../../Interfaces/processGroupTypes';
import CustomSelect from '../../Reusable/FormComponents/Custom/CustomSelect/CustomSelect';
import {
  emailMaskingLabelMessage,
  financialMaskingLabelMessage,
  numberMaskingLabelMessage,
  queryMaskingLabelMessage,
} from '../messages';
import type { SelectSingleValueType } from '../../../Interfaces/Interfaces';

/** OneAgent SideMasking Settings */
const OneAgentSideMasking: React.FC = () => {
  const { config, handleProcessGroupsConfig } = useSettingsContext();

  const intl = useIntl();

  if (config.type !== 'ProcessGroups') return null;

  const handleOneAgentSideMaskingSettings = (
    currentValue: SelectSingleValueType,
    key: keyof OneAgentSideMaskingType,
  ) => {
    handleProcessGroupsConfig({
      processGroupOneAgentSideMaksing: {
        value: {
          ...config.settings.processGroupOneAgentSideMaksing.value,
          [key]: currentValue,
        },
      },
    });
  };

  return (
    <Flex flexDirection='row' gap={24} alignItems='center'>
      {/* Email Masking */}
      <Flex flex={1}>
        <CustomSelect
          label={intl.formatMessage(emailMaskingLabelMessage)}
          value={config.settings.processGroupOneAgentSideMaksing.value.emailMasking}
          options={optionsForEnableDisable}
          onChange={(newVal) => handleOneAgentSideMaskingSettings(newVal, 'emailMasking')}
          dataTestid='oneAgentSideMasking-emailMasking'
        />
      </Flex>

      {/* Query Parameters Masking */}
      <Flex flex={1}>
        <CustomSelect
          label={intl.formatMessage(queryMaskingLabelMessage)}
          value={config.settings.processGroupOneAgentSideMaksing.value.queryMasking}
          options={optionsForEnableDisable}
          onChange={(newVal) => handleOneAgentSideMaskingSettings(newVal, 'queryMasking')}
          dataTestid='oneAgentSideMasking-queryMasking'
        />
      </Flex>
      {/* Financial Masking */}
      <Flex flex={2}>
        <CustomSelect
          label={intl.formatMessage(financialMaskingLabelMessage)}
          value={config.settings.processGroupOneAgentSideMaksing.value.financialMasking}
          options={optionsForEnableDisable}
          onChange={(newVal) => handleOneAgentSideMaskingSettings(newVal, 'financialMasking')}
          dataTestid='oneAgentSideMasking-financialMasking'
        />
      </Flex>

      {/* Id's and Number Masking */}
      <Flex flex={2}>
        <CustomSelect
          label={intl.formatMessage(numberMaskingLabelMessage)}
          value={config.settings.processGroupOneAgentSideMaksing.value.numberMasking}
          options={optionsForEnableDisable}
          onChange={(newVal) => handleOneAgentSideMaskingSettings(newVal, 'numberMasking')}
          dataTestid='oneAgentSideMasking-numberMasking'
        />
      </Flex>
    </Flex>
  );
};

export default OneAgentSideMasking;
