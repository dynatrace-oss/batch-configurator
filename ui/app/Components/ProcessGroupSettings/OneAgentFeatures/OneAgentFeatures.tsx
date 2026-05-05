import { Flex, Surface } from '@dynatrace/strato-components/layouts';
import React, { useCallback } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { useSettingsContext } from '../../../Context/SettingsContextV2/SettingsContextV2';
import useGiveOneAgentFeatures from '../../../hooks/useGiveOneAgentFeatures';
import { ErrorBoundaryFallbackUI } from '../../Reusable/ErrorBoundaryFallback/ErrorBoundaryFallback';
import { showErrorToast } from '../../Reusable/Toasts/toasts';
import OneAgentDropDown from './OneAgentDropDown';
import OneAgentTable from './OneAgentTable';
import type { OneagentFeatureType } from '../../../Interfaces/processGroupTypes';

const OneAgentFeatures: React.FC = () => {
  const { data: oneAgentList, isLoading, isError, error } = useGiveOneAgentFeatures();

  const { config, handleProcessGroupsConfig } = useSettingsContext();

  const addOneAgentFeature = useCallback(
    (feature: OneagentFeatureType) => {
      if (config.type === 'ProcessGroups') {
        if (!config.settings.oneAgentFeatures.value.some((f) => f.key === feature.key)) {
          const updatedFeatures = [...config.settings.oneAgentFeatures.value, feature];
          handleProcessGroupsConfig({
            oneAgentFeatures: { ...config.settings.oneAgentFeatures, value: updatedFeatures }, // TODO Bharadwaj: add logic to shouldInvoke
          });
        }
      }
    },
    [config, handleProcessGroupsConfig],
  );

  const deleteOneAgentFeature = useCallback(
    (feature: OneagentFeatureType) => {
      if (config.type === 'ProcessGroups') {
        const updatedFeatures = config.settings.oneAgentFeatures.value.filter((f) => f.key !== feature.key);

        handleProcessGroupsConfig({
          oneAgentFeatures: {
            ...config.settings.oneAgentFeatures,
            value: updatedFeatures,
          },
        });
      }
    },
    [config, handleProcessGroupsConfig],
  );

  const updateOneAgentFeatures = useCallback((updated: OneagentFeatureType[]) => {
    if (config.type === 'ProcessGroups') {
      handleProcessGroupsConfig({
        oneAgentFeatures: {
          ...config.settings.oneAgentFeatures,
          value: updated,
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (config.type !== 'ProcessGroups') return null;

  if (isError) {
    showErrorToast({
      title: 'Error Fetching OneAgent Features List',
      message: error.message,
    });
  }

  return (
    <ErrorBoundary FallbackComponent={ErrorBoundaryFallbackUI}>
      <Surface elevation='flat'>
        <Flex flexDirection='column' gap={20}>
          <OneAgentDropDown
            features={oneAgentList}
            featuresLoading={isLoading}
            addOneAgentFeatureToContext={addOneAgentFeature}
          />
          <OneAgentTable
            features={config.settings.oneAgentFeatures.value}
            deleteOneAgentFeature={deleteOneAgentFeature}
            updateOneAgentFeatures={updateOneAgentFeatures}
          />
        </Flex>
      </Surface>
    </ErrorBoundary>
  );
};

export default OneAgentFeatures;
