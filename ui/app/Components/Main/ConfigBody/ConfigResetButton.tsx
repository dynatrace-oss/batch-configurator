import { Button } from '@dynatrace/strato-components/buttons';
import { Tooltip } from '@dynatrace/strato-components-preview/overlays';
import { ResetIcon } from '@dynatrace/strato-icons';
import React from 'react';

export interface ConfigResetButtonProps {
  handleReset: VoidFunction;
}

/** Resets All the filters including Author filter */
const ConfigResetButton: React.FC<ConfigResetButtonProps> = ({ handleReset }) => {
  return (
    <Tooltip text='Resets all filters'>
      <Button variant='emphasized' onClick={handleReset}>
        <Button.Prefix>
          <ResetIcon />
        </Button.Prefix>
      </Button>
    </Tooltip>
  );
};

export default ConfigResetButton;
