import React from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { ErrorBoundaryFallbackUI } from '../../Reusable/ErrorBoundaryFallback/ErrorBoundaryFallback';
import DqlEditor from './DqlEditor/DqlEditor';

/**
 * Configuration Entities Selector
 * DQL Editor with Query Result in DataTableV2
 */
const ConfigurationEntitiesSelector: React.FC<{ isReadConfig: boolean }> = ({ isReadConfig }) => {
  return (
    <ErrorBoundary FallbackComponent={ErrorBoundaryFallbackUI}>
      <DqlEditor isReadConfig={isReadConfig} />
    </ErrorBoundary>
  );
};

export default ConfigurationEntitiesSelector;
