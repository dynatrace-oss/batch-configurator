import {
  settingsObjectsClient,
  isErrorEnvelopeError,
  isSettingsObjectResponseArrayError,
  isBizEventIngestResultError,
  settingsSchemasClient,
  isSettingsObjectResponseError,
  businessEventsClient,
} from '@dynatrace-sdk/client-classic-environment-v2';
import { APP_ID_BASE } from '../constants/appIds';
import { extractErrorMessage } from '../utils/helpers';
import type { BizEventIngestPayloadType, SettingType } from '../Interfaces/Interfaces';

export const buildSettingsErrorMessage = (error: unknown) => {
  let message = '';

  if (
    isSettingsObjectResponseArrayError(error) ||
    isErrorEnvelopeError(error) ||
    isSettingsObjectResponseError(error) ||
    isBizEventIngestResultError(error)
  ) {
    message = error.message;
  }

  if (message && message.length !== 0) {
    return message;
  } else {
    return extractErrorMessage(error).message;
  }
};

interface GetSettingsObjectsArgsType {
  schemaId: string;
  scopes: string;
  pageSize?: number;
  abortSignal?: AbortSignal;
}

export const getSettingsObjectsUsingClassicV2 = async ({
  schemaId,
  scopes,
  pageSize,
  abortSignal,
}: GetSettingsObjectsArgsType) => {
  try {
    return await settingsObjectsClient.getSettingsObjects({ schemaIds: schemaId, scopes, pageSize, abortSignal });
  } catch (error) {
    console.log(error);

    const message = buildSettingsErrorMessage(error);
    throw new Error(message);
  }
};

export const getSettingsSchemaValues = async ({ schemaId }: { schemaId: string }) => {
  try {
    return await settingsSchemasClient.getSchemaDefinition({ schemaId });
  } catch (error) {
    console.log(error);
    const message = buildSettingsErrorMessage(error);
    throw new Error(message);
  }
};

type APP_NAME_AS_TYPE = typeof APP_ID_BASE;

export type BizEventConfigType = `${APP_NAME_AS_TYPE}.create.config.${SettingType}`;

export interface CreateConfigBizEventParamsType {
  id: string;
  type: BizEventConfigType;
  data: BizEventIngestPayloadType;
}

/**
 * Creates bizEvent
 * Once the bizEvent is created, DT adds extra context to the event -> https://docs.dynatrace.com/docs/observe/business-analytics/ba-events-enrichment#oneagent-and-external-business-event-enrichment
 *
 * To Know more about CloudEvents -> https://docs.dynatrace.com/docs/observe/business-analytics/ba-api-ingest#expand--example-cloudevents-payload--4
 */
export const createConfigBizEvent = async ({ id, data, type }: CreateConfigBizEventParamsType) => {
  try {
    await businessEventsClient.ingest({
      type: 'application/cloudevent+json',
      body: {
        id, // Unique Id for BizEvent
        type, // Infer type
        specversion: '1.0', // Initial Version of bizEvent
        source: APP_ID_BASE, // App Name
        // BizEvent Data includes Config MetaData & Config Settings
        data: {
          // Stringify the data, otherwise event can't be accepted by API
          configMetaData: JSON.stringify(data.configMetaData),
          configSettings: JSON.stringify(data.configSettings),
        },
      },
    });
  } catch (error: unknown) {
    console.log(error);

    const message = buildSettingsErrorMessage(error);
    throw new Error(message);
  }
};
