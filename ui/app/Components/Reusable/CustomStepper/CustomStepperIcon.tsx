import { type ContainerOwnProps, Container } from '@dynatrace/strato-components/layouts';
import React, { type ReactNode } from 'react';

interface CustomStepperIconProps {
  color: ContainerOwnProps['color'];
  children: ReactNode;
  variant?: ContainerOwnProps['variant'];
}

/**
 *
 * @param color
 * @returns Styled Stepper Icon
 */
const CustomStepperIcon: React.FC<CustomStepperIconProps> = ({ color, children, variant }) => {
  return (
    <Container
      style={{ width: '1px', height: '1px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      variant={variant ?? 'minimal'}
      color={color}
    >
      {children}
    </Container>
  );
};

export default CustomStepperIcon;
