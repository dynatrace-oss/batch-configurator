import { FormField, Label, TextInput, type TextInputProps } from '@dynatrace/strato-components-preview/forms';
import { XmarkIcon } from '@dynatrace/strato-icons';
import React from 'react';
import { type FieldValues, type UseControllerProps, type ValidationValueMessage, useController } from 'react-hook-form';
import { IsFieldRequired } from '../../../../../utils/helpers';

type CustomTextInputProps<T extends FieldValues> = {
  label: string;
  hintErrorMessage?: string;
  handleTextReset?: () => void;
} & TextInputProps &
  UseControllerProps<T>;

/**
 * Generic Text Input Component by using react-hook-form
 */

const CustomTextInput = <T extends FieldValues>(props: CustomTextInputProps<T>) => {
  const {
    field,
    fieldState: { error },
  } = useController(props);

  return (
    <FormField required={IsFieldRequired(props.rules?.required as ValidationValueMessage)}>
      <Label>{props.label}</Label>
      <TextInput
        placeholder={props.placeholder}
        controlState={{
          state: error ? 'error' : 'valid',
          hint: error?.message ?? props.hintErrorMessage,
        }}
        data-testid={props['data-testid']}
        {...field}
      >
        {props.handleTextReset ? (
          <TextInput.Suffix>
            <TextInput.Button onClick={props.handleTextReset}>
              <XmarkIcon />
            </TextInput.Button>
          </TextInput.Suffix>
        ) : null}
      </TextInput>
    </FormField>
  );
};

export default CustomTextInput;
