import { TextEllipsis } from '@dynatrace/strato-components/typography';
import { Label, FormField, Select } from '@dynatrace/strato-components-preview/forms';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import { ALL_CONFIGS_VALUE } from './ConfigurationsList';
import type { SelectSingleValueType } from '../../../Interfaces/Interfaces';

export interface ConfigAuthorFilterProps {
  value: string | null;
  currentUserDetails: string;
  handleAuthorFilter: (val: SelectSingleValueType) => void;
}

const ConfigAuthorFilter: React.FC<ConfigAuthorFilterProps> = ({ value, currentUserDetails, handleAuthorFilter }) => {
  return (
    <FormField>
      <Label>
        <FormattedMessage defaultMessage='Author' id='X9oj1iAVuZ+yqfhr' />
      </Label>
      <Select name='config-author-select' value={value} onChange={handleAuthorFilter}>
        <Select.Content width='content'>
          <Select.Option value={ALL_CONFIGS_VALUE} data-testid='select-option-id-auth-users-all'>
            <FormattedMessage defaultMessage='All' id='anIIVlPkxb6MdkDI' />
          </Select.Option>
          <Select.Option value={currentUserDetails}>
            <TextEllipsis truncationMode='end'>{currentUserDetails}</TextEllipsis>
          </Select.Option>
        </Select.Content>
      </Select>
    </FormField>
  );
};

export default ConfigAuthorFilter;
