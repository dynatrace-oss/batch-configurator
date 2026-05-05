import { Flex, Surface } from '@dynatrace/strato-components/layouts';
import { Accordion, HealthIndicator, type SingleExpanded } from '@dynatrace/strato-components-preview/content';
import React, { type ReactNode } from 'react';
import CustomStepperIcon from './CustomStepperIcon';
import CustomStepperTitle from './CustomStepperTitle';

interface SingelStepType {
  sectionId: number;
  didUserEnteredData: boolean;
  sectionTitle: string;
  sectionSubTitle?: string;
  sectionContent: ReactNode;
}

export interface CustomStepperProps {
  expanded: SingleExpanded;
  onExpandChange: React.Dispatch<React.SetStateAction<SingleExpanded>>;
  sections: SingelStepType[];
}

/**
 * Styled Resuable Stepper Component with Styled Label Icons & Titles
 * Only For Step Navigation. Cannot be used as Generic
 */
const CustomStepper: React.FC<CustomStepperProps> = ({ expanded, onExpandChange, sections }) => {
  return (
    <Accordion showDividers={false} expanded={expanded} onExpandChange={onExpandChange}>
      {sections.map((eachSection) => {
        return (
          <Accordion.Section id={eachSection.sectionId} as={Surface} key={eachSection.sectionId}>
            <Accordion.SectionLabel>
              {eachSection.didUserEnteredData ? (
                <Flex rowGap={4} alignItems='center'>
                  <CustomStepperIcon color='success'>
                    <Flex>
                      <HealthIndicator status='ideal' visual='icon' />
                    </Flex>
                  </CustomStepperIcon>
                  <CustomStepperTitle title={eachSection.sectionTitle} subTitle={eachSection.sectionSubTitle} />
                </Flex>
              ) : (
                <Flex rowGap={4} alignItems='center'>
                  <CustomStepperIcon
                    color='primary'
                    // If Expanded Section is === SectionId, then change Icon Variant
                    variant={expanded === eachSection.sectionId ? 'emphasized' : 'minimal'}
                  >
                    {eachSection.sectionId}
                  </CustomStepperIcon>
                  <CustomStepperTitle title={eachSection.sectionTitle} />
                </Flex>
              )}
            </Accordion.SectionLabel>
            <Accordion.SectionContent>{eachSection.sectionContent}</Accordion.SectionContent>
          </Accordion.Section>
        );
      })}
    </Accordion>
  );
};

export default CustomStepper;
