import { Button } from "@dynatrace/strato-components/buttons";
import { Flex } from "@dynatrace/strato-components/layouts";
import React, { useState } from "react";
import { FormattedMessage } from "react-intl";
import CustomSelect from "../../Reusable/FormComponents/Custom/CustomSelect/CustomSelect";
import type { SelectOptionType } from "../../../Interfaces/Interfaces";
import type { OneagentFeatureType } from "../../../Interfaces/processGroupTypes";

interface OneAgentDropDownProps {
  features: OneagentFeatureType[] | undefined;
  featuresLoading: boolean;
  addOneAgentFeatureToContext: (feature: OneagentFeatureType) => void;
}

const OneAgentDropDown: React.FC<OneAgentDropDownProps> = ({
  features,
  featuresLoading,
  addOneAgentFeatureToContext,
}) => {
  const [feature, setFeature] = useState<OneagentFeatureType | null>(null);

  /** Options fetched from api */
  const oneAgentOptions: SelectOptionType<OneagentFeatureType>[] = features
    ? features.map((each) => ({ id: each.key, value: each, label: each.key }))
    : [];

  const addOneAgentFeature = () => {
    if (feature) {
      addOneAgentFeatureToContext(feature);
      setFeature(null);
    }
  };

  return (
    <Flex flexDirection="column" gap={20}>
      <Flex width="100%">
        <Flex flexItem flex={3}>
          <CustomSelect
            value={feature}
            isOptionsLoading={featuresLoading}
            onChange={(value) =>
              // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
              setFeature(value as unknown as OneagentFeatureType)
            }
            options={oneAgentOptions}
            triggerWidth="full"
            enableFiltering
          />
        </Flex>
        <Flex flexItem flex={1}>
          <Button
            variant="accent"
            onClick={addOneAgentFeature}
            disabled={!feature}
          >
            <FormattedMessage
              defaultMessage="Add Override"
              id="l8+U2TVZS9tjgrzV"
            />
          </Button>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default OneAgentDropDown;
