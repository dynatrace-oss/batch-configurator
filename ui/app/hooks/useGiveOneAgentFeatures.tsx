import { useQuery } from '@tanstack/react-query';
import { PROCESS_GROUP_ONEAGENT_FEATURES_SETTINGS_SCHEMA_ID } from '../constants/schemaIds';
import { getSettingsObjectsUsingClassicV2 } from '../services/classicV2';
import { extractErrorMessage } from '../utils/helpers';
import type { OneagentFeatureType } from '../Interfaces/processGroupTypes';

interface ResponseType {
  objectId: string;
  value: OneagentFeatureType;
}

export async function fetcher(): Promise<OneagentFeatureType[]> {
  try {
    const res = await getSettingsObjectsUsingClassicV2({
      schemaId: PROCESS_GROUP_ONEAGENT_FEATURES_SETTINGS_SCHEMA_ID,
      scopes: 'environment',
      pageSize: 500, // 1 to 500 is the max limit we can use for this schemaID
    });

    // console.log(res);

    return res.items.map((each) => {
      const data = each as ResponseType;

      return {
        key: data.value.key,
        enabled: data.value.enabled || false,
        forcible: data.value.forcible ?? undefined,
        instrumentation: data.value.instrumentation ?? undefined,
      };
    });
  } catch (error) {
    console.error('Failed to fetch OneAgent features');
    console.log(error);
    const message = extractErrorMessage(error).message;
    throw new Error(message);
  }
}

const useGiveOneAgentFeatures = () => {
  return useQuery({
    queryFn: fetcher,
    queryKey: ['built in OneAgentFeatures'],
    retry: 2, // Retry 2 times on failure
  });
};

export default useGiveOneAgentFeatures;
