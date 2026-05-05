import { Switch } from '@dynatrace/strato-components-preview/forms';
import React from 'react';

interface CustomSwitchProps {
  label: string;
  value: boolean;
  handleSwitchChange: (val: boolean) => void;
}

const CustomSwitch: React.FC<CustomSwitchProps> = ({ label, value, handleSwitchChange }) => {
  return (
    <Switch value={value} onChange={handleSwitchChange}>
      {label}
    </Switch>
  );
};

export default CustomSwitch;
