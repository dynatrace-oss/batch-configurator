import React from 'react';
import { type UseFormReturn } from 'react-hook-form';
import { useIntl } from 'react-intl';
import { configurationNameInputFormRules } from '../../../../constants/formRules';
import CustomTextInput from '../../../Reusable/FormComponents/WithController/CustomTextInput/CustomTextInput';
import { configNameInputLabelMessage, configNameInputPlaceholderMessage } from './messages';
import type { ConfigNameUseFormType } from '../../../../Interfaces/Interfaces';

interface ConfigurationNameProps {
  configName: UseFormReturn<ConfigNameUseFormType, unknown, ConfigNameUseFormType>;
  isReadConfig: boolean;
}

/**
 * Configuration Name/Input Component
 */
const ConfigurationName: React.FC<ConfigurationNameProps> = ({ configName, isReadConfig }) => {
  /** Imported Hooks */
  const intl = useIntl();

  return (
    <div>
      <form noValidate>
        <CustomTextInput
          control={configName.control}
          name='configName'
          label={intl.formatMessage(configNameInputLabelMessage)}
          placeholder={intl.formatMessage(configNameInputPlaceholderMessage)}
          type='text'
          handleTextReset={() => configName.setValue('configName', '')}
          rules={configurationNameInputFormRules}
          data-testid='config-name-input-box'
          disabled={isReadConfig}
        />
      </form>
    </div>
  );
};

export default ConfigurationName;
