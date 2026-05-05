export const configurationNameInputFormRules = {
  required: {
    value: true,
    message: 'Please enter a Configuration Name',
  },
  minLength: {
    value: 5,
    message: 'The Configuration Name cannot have less than 5 characters',
  },
  maxLength: {
    value: 40,
    message: 'The Configuration Name cannot have more than 40 characters',
  },
};
