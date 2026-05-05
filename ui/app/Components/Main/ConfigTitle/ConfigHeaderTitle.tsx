import React from 'react';
import { useIntl } from 'react-intl';
import { useConfigurationsContext } from '../../../Context/ConfigsContext/ConfigsContext';
import PageTitle from '../../Reusable/PageTitle/PageTitle';
import ConfigHeaderActions from './ConfigHeaderActions';
import {
  configSubTitleHeadingMessage,
  configTitleHeadingMessage,
  configTitleHeadingMessageWithSingleValue,
} from './messages';

export interface ConfigHeaderTitleProps {
  handleConfigModalOpen: VoidFunction;
}

const ConfigHeaderTitle: React.FC<ConfigHeaderTitleProps> = ({ handleConfigModalOpen }) => {
  const intl = useIntl();

  const { configList, isLoading } = useConfigurationsContext();

  const singleConfigListMessage = intl.formatMessage(configTitleHeadingMessageWithSingleValue, {
    noOfConfigs: configList.length,
  });

  const multipleConfigListMessage = intl.formatMessage(configTitleHeadingMessage, {
    noOfConfigs: configList.length,
  });

  const appHeadingMessage = configList.length === 1 ? singleConfigListMessage : multipleConfigListMessage;

  return (
    <PageTitle
      title={appHeadingMessage}
      description={intl.formatMessage(configSubTitleHeadingMessage)}
      actions={<ConfigHeaderActions isLoading={isLoading} handleConfigModalOpen={handleConfigModalOpen} />}
    />
  );
};

export default ConfigHeaderTitle;
