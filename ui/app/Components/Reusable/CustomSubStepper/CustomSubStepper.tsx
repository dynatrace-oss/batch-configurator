import { Divider, Flex } from '@dynatrace/strato-components/layouts';
import React, { Fragment, type ReactNode } from 'react';
import CustomStepperIcon from '../CustomStepper/CustomStepperIcon';
import CustomStepperTitle from '../CustomStepper/CustomStepperTitle';

interface SubStepperProps {
  id: number;
  stepName: string;
  title: string;
  content: ReactNode;
}

interface CustomSubStepperProps {
  steps: SubStepperProps[];
}

const CustomSubStepper: React.FC<CustomSubStepperProps> = ({ steps }) => {
  return (
    <div>
      {steps.map((eachStep) => {
        return (
          <Fragment key={eachStep.id}>
            <Flex flexDirection='column' width='100%'>
              {/* Flex Box 1 */}
              <Flex flexDirection='row' alignItems='center' width='100%'>
                {/* Icon */}
                <Flex flexItem width='36px'>
                  <CustomStepperIcon color='primary' variant='emphasized'>
                    {eachStep.stepName}
                  </CustomStepperIcon>
                </Flex>

                {/* Name */}
                <Flex flexItem>
                  <CustomStepperTitle title={eachStep.title} />
                </Flex>
              </Flex>

              {/* Flex Box 2 */}
              <Flex flexDirection='row'>
                {/* Divider */}
                <Flex width='32px' justifyContent='center'>
                  <Divider orientation='vertical' as='hr' flexItem variant='accent' />
                </Flex>

                {/* Content */}
                <Flex width='80%'>{eachStep.content}</Flex>
              </Flex>
            </Flex>

            <br />
          </Fragment>
        );
      })}
    </div>
  );
};

export default CustomSubStepper;
