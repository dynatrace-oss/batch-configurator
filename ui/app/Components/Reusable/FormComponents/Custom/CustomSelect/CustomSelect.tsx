import { FormField, Label, Select, type SelectSingleValue } from '@dynatrace/strato-components-preview/forms';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import type { SelectOptionType } from '../../../../../Interfaces/Interfaces';

interface CustomSelectComponentProps<T> {
  options: SelectOptionType<T>[];
  value: T | null;
  onChange: (value: SelectSingleValue<T>) => void;
  label?: string;
  triggerWidth?: string;
  isOptionsLoading?: boolean;
  enableFiltering?: boolean;
  disabled?: boolean;
  clearable?: boolean;
  isError?: boolean;
  hintMessage?: string;
  required?: boolean;
  dataTestid?: string;
}

const CustomSelect = <T,>(props: CustomSelectComponentProps<T>) => {
  const {
    label,
    onChange,
    options,
    value,
    triggerWidth,
    isOptionsLoading,
    enableFiltering,
    disabled,
    clearable,
    isError,
    hintMessage,
    required,
  } = props;

  return (
    <FormField style={{ width: '100%' }} required={required}>
      {label ? <Label>{label}</Label> : null}
      <Select
        value={value}
        onChange={onChange}
        clearable={clearable ?? true}
        disabled={disabled}
        controlState={{ state: isError ? 'error' : 'valid', hint: isError ? hintMessage : '' }}
      >
        <Select.Trigger width={triggerWidth ?? 'full'} data-testid={props.dataTestid} />
        <Select.Content loading={isOptionsLoading}>
          {options.map((option) => (
            <Select.Option key={option.id} value={option.value} data-testid={`select-option-id-${option.id}`}>
              {option.icon ? <Select.Prefix>{option.icon}</Select.Prefix> : null}
              {option.label}
            </Select.Option>
          ))}
          {enableFiltering ? <Select.Filter /> : null}
          <Select.EmptyState>
            <FormattedMessage defaultMessage='No Matches Found' id='N97eZyM+6IMp9zQE' />
          </Select.EmptyState>
        </Select.Content>
      </Select>
    </FormField>
  );
};

export default CustomSelect;
