import { useQuery } from '@tanstack/react-query';
import { HOST_CONTAINER_TECHNOLOGIES_SCHEMA_ID } from '../constants/schemaIds';
import { getSettingsSchemaValues } from '../services/classicV2';
import { extractErrorMessage } from '../utils/helpers';
import type { ContainerTechnologiesType } from '../Interfaces/hostSettingsTypes';

export async function fetcher() {
  try {
    const res = await getSettingsSchemaValues({
      schemaId: HOST_CONTAINER_TECHNOLOGIES_SCHEMA_ID,
    });

    // console.log(res);

    // we require, enabled , feature name, platform, status, OS, min oneagent version
    const modifiedResponse: ContainerTechnologiesType[] = Object.keys(res.properties)
      .map((eachFeatureKey) => {
        const current = res.properties[eachFeatureKey];

        if (current && current.description) {
          // description: Platform: Docker\n\nStatus: Early adopter\n\nOperating system: Windows\n\nMin agent version: 1.149

          const extra = current.description.split('\n\n');

          const enabledByDefault = current.default as boolean;
          const featureName = current.displayName;
          const minOneAgentVersion = current.metadata?.minAgentVersion ?? '';
          const platformType = extra[0].split(':')[1].trim(); // TODO: TEMP
          const status = extra[1].split(':')[1].trim();
          const osType = extra[2].split(':')[1].trim();
          const key = eachFeatureKey;

          return { enabledByDefault, featureName, minOneAgentVersion, platformType, status, osType, key };
        }
      })
      .filter((data) => data !== undefined);

    // console.log(modifiedResponse);
    return modifiedResponse;
  } catch (error) {
    console.error('Failed to fetch container technologies data');
    console.log(error);
    const message = extractErrorMessage(error).message;
    throw new Error(message);
  }
}

const useGiveHostContainerTechData = () => {
  return useQuery({
    queryFn: fetcher,
    queryKey: ['built in container technologies'],
    retry: 1, // Retry 1 time on failure
  });
};

export default useGiveHostContainerTechData;
