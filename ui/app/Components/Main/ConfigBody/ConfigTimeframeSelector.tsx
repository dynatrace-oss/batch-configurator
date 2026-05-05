import { type Timeframe } from '@dynatrace/strato-components-preview/core';
import { TimeframeSelector } from '@dynatrace/strato-components-preview/filters';
import { isNull } from 'lodash-es';
import React from 'react';
import { useConfigurationsContext } from '../../../Context/ConfigsContext/ConfigsContext';

const ConfigTimeframeSelector: React.FC = () => {
  const { timeframe, updateTimeFrame } = useConfigurationsContext();

  // handle timframe change and set the selected value to context
  const handleTimeChange = (val: Timeframe | null) => {
    if (!isNull(val)) {
      updateTimeFrame({ from: val.from, to: val.to });
    }
  };

  return <TimeframeSelector value={timeframe} onChange={handleTimeChange} stepper={false} />;
};

export default ConfigTimeframeSelector;
