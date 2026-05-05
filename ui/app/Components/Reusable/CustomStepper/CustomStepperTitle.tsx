import { Heading, Paragraph } from '@dynatrace/strato-components/typography';
import { TitleBar } from '@dynatrace/strato-components-preview/layouts';
import React from 'react';

interface CustomStepperTitleProps {
  title: string;
  subTitle?: string;
}

/**
 *
 * @param title
 * @param subTitle
 * @returns Styled Stepper Title & SubTitle
 */
const CustomStepperTitle: React.FC<CustomStepperTitleProps> = ({ title, subTitle }) => {
  return (
    <TitleBar showDivider={false}>
      <TitleBar.Title style={{ fontSize: '12px' }}>
        <Heading level={6} as='h6'>
          {title}
        </Heading>
      </TitleBar.Title>
      {subTitle ? (
        <TitleBar.Subtitle>
          <Paragraph>{subTitle}</Paragraph>
        </TitleBar.Subtitle>
      ) : null}
    </TitleBar>
  );
};

export default CustomStepperTitle;
