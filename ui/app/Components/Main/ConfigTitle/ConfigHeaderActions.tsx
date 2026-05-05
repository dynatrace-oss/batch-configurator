import { Button } from '@dynatrace/strato-components/buttons';
import { Flex } from '@dynatrace/strato-components/layouts';
import { PlusIcon } from '@dynatrace/strato-icons';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import { addConfigButtonMessage } from './messages';

export interface ConfigHeaderActionsProps {
  isLoading: boolean;
  handleConfigModalOpen: VoidFunction;
}

const ConfigHeaderActions: React.FC<ConfigHeaderActionsProps> = ({ isLoading, handleConfigModalOpen }) => {
  /** Disable buttons when data is loading/re-fetching */
  const shouldDisableButtons = isLoading;

  return (
    <Flex gap={4} style={{ justifyContent: 'flex-end', flexWrap: 'wrap', marginTop: '6px' }}>
      <Button color='primary' variant='accent' onClick={() => handleConfigModalOpen()} disabled={shouldDisableButtons}>
        <Button.Prefix>
          <PlusIcon />
        </Button.Prefix>
        <FormattedMessage {...addConfigButtonMessage} />
      </Button>
    </Flex>
  );
};

export default ConfigHeaderActions;
