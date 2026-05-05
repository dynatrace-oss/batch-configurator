import { Flex } from '@dynatrace/strato-components/layouts';
import React from 'react';
import { type UseFormReturn } from 'react-hook-form';
import { type ConfigNameUseFormType } from '../../../Interfaces/Interfaces';
import ConfigurationName from './ConfigurationName/ConfigurationName';
import ConfigurationSummary from './ConfigurationSummary/ConfigurationSummary';

interface ConfigurationReviewProps {
  configName: UseFormReturn<ConfigNameUseFormType, unknown, ConfigNameUseFormType>;
  isReadConfig: boolean;
}

/**
 * Configuration Review Step
 */
const ConfigurationReview: React.FC<ConfigurationReviewProps> = ({ configName, isReadConfig }) => {
  return (
    <Flex flexDirection='column' alignContent='center' p={8}>
      <ConfigurationName configName={configName} isReadConfig={isReadConfig} />
      <ConfigurationSummary />
    </Flex>
  );
};

export default ConfigurationReview;
