import { Button } from '@dynatrace/strato-components/buttons';
import React, { useState } from 'react';
import { FormattedMessage } from 'react-intl';
import CustomSubStepper from '../Reusable/CustomSubStepper/CustomSubStepper';
import ConnectivityAlerts from './ConnectivityAlerts/ConnectivityAlerts';
import DeepMonitoring from './DeepMonitoring/DeepMonitoring';
import DeveloperObservability from './DeveloperObservability/DeveloperObservability';
import OneAgentFeaturesModal from './OneAgentFeatures/OneAgentFeaturesModal';
import OneAgentSideMasking from './OneAgentSideMasking/OneAgentSideMasking';
import RealUserMonitoring from './RealUserMonitoring/RealUserMonitoring';

const Index: React.FC = () => {
  /** OneAgent Feautures Settings Modal State */
  const [oneagentFeaturesModalState, setOneagentFeaturesModalState] = useState(false);
  const handleOneagentFeaturesModalClose = () => setOneagentFeaturesModalState(false);

  return (
    <div>
      <CustomSubStepper
        steps={[
          {
            id: 1,
            stepName: 'A',
            title: 'Real User Monitoring',
            content: <RealUserMonitoring />,
          },
          {
            id: 2,
            stepName: 'B',
            title: 'Deep Monitoring',
            content: <DeepMonitoring />,
          },
          {
            id: 3,
            stepName: 'C',
            title: 'OneAgent Features',
            content: (
              <Button
                variant='emphasized'
                onClick={() => setOneagentFeaturesModalState(true)}
                data-testid='oneagent-features-modal-button'
              >
                <FormattedMessage defaultMessage='Open Settings' id='E0Y16aKm/4E7FkEq' />
              </Button>
            ),
          },
          {
            id: 4,
            stepName: 'D',
            title: 'OneAgent Side Masking',
            content: <OneAgentSideMasking />,
          },
          {
            id: 5,
            stepName: 'E',
            title: 'Connectivity Alerts',
            content: <ConnectivityAlerts />,
          },
          {
            id: 6,
            stepName: 'F',
            title: 'Developer Observability',
            content: <DeveloperObservability />,
          },
        ]}
      />

      {/* OneAgent Feature Settings Modal */}
      <OneAgentFeaturesModal open={oneagentFeaturesModalState} handleClose={handleOneagentFeaturesModalClose} />
    </div>
  );
};

export default Index;
