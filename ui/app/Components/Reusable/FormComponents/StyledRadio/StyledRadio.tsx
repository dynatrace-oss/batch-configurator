import { Container, Flex } from '@dynatrace/strato-components/layouts';
import { Paragraph, Text } from '@dynatrace/strato-components/typography';
import { Radio, RadioGroup } from '@dynatrace/strato-components-preview/forms';
import React, { type ReactNode } from 'react';
import { type SettingType } from '../../../../Interfaces/Interfaces';

/**
 * Styled Radio
 */

interface SingleRadioType {
  key: string | number;
  icon: ReactNode;
  value: SettingType;
  title: string;
  subTitle: string;
  isDisabled?: boolean;
}

interface StyledRadioProps {
  radioList: SingleRadioType[];
  radioVal: SettingType;
  onChange: (type: string) => void;
}

const StyledRadio: React.FC<StyledRadioProps> = ({ radioList, radioVal, onChange }) => {
  return (
    <RadioGroup value={radioVal} onChange={onChange} name='config-select-type'>
      <Flex
        width='100%'
        alignContent='center'
        justifyContent='center'
        // style={{ border: '2px solid red' }}
      >
        {radioList.map((eachRadio) => {
          return (
            <Container
              key={eachRadio.key}
              variant={radioVal === eachRadio.value ? 'emphasized' : 'minimal'}
              style={{ cursor: 'pointer' }}
              width='40%'
              data-testid={`styled-radio-container-${eachRadio.value}`}
            >
              <Radio
                aria-label={eachRadio.value}
                value={eachRadio.value}
                key={eachRadio.key}
                disabled={eachRadio.isDisabled}
                // style={{ border: '1px solid red' }}
              >
                <Flex flexDirection='column'>
                  {/* For Icon & Name */}
                  <Flex>
                    {eachRadio.icon}
                    <Text>{eachRadio.title}</Text>
                  </Flex>

                  {/* For SubTitle */}
                  <Flex>
                    <Paragraph style={{ opacity: 0.7 }}>{eachRadio.subTitle}</Paragraph>
                  </Flex>
                </Flex>
              </Radio>
            </Container>
          );
        })}
      </Flex>
    </RadioGroup>
  );
};
export default StyledRadio;
