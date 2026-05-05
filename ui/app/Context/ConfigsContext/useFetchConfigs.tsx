import { useMemo } from 'react';
import { configQuery } from '../../constants/appQueries';
import useCustomDqlQuery from '../../hooks/useCustomDqlQuery';
import { timeframeConverterBasedOnType } from '../../utils/helpers';
import type {
  AppSupportedSettingsType,
  BizEventIngestPayloadType,
  ConfigMetaDataType,
  QueryTimeFrameType,
} from '../../Interfaces/Interfaces';

interface UseFetchConfigHookPropsType {
  timeframe: QueryTimeFrameType;
}

const useFetchConfigs = ({ timeframe }: UseFetchConfigHookPropsType) => {
  const query = configQuery({ time: timeframe });
  const queryKeyValue = `list-of-configs-with-tf-${timeframeConverterBasedOnType(timeframe)}`;

  // console.log(query);

  const fetchResult = useCustomDqlQuery({
    body: { query },
    queryKeyValue,
    staleTime: 0,
  });

  const configList: BizEventIngestPayloadType[] = useMemo(() => {
    const records = fetchResult.data?.records;
    // console.log(records);

    if (!records || records.length === 0) {
      return [];
    }
    const list = records
      .filter((each) => each !== null)
      .map((eachEvent) => {
        /**
         * Since while creating the bizEvent, we are passing `data` as
         * data: {
         * configMetaData: JSON.stringify(meta),
         * configSettings: JSON.stringify(settings)
         * }
         *
         * We need to take configMetaData from eachEvent and parse it back
         */
        const stringifiedMeta = eachEvent.configMetaData as string;
        const stringifiedSettings = eachEvent.configSettings as string;
        const settings = JSON.parse(stringifiedSettings) as unknown as AppSupportedSettingsType;
        const meta = JSON.parse(stringifiedMeta) as unknown as ConfigMetaDataType;
        return {
          configMetaData: {
            configAuthor: meta.configAuthor,
            configName: meta.configName,
            configStatus: meta.configStatus,
            configType: meta.configType,
            createdTime: meta.createdTime,
            configId: meta.configId || (eachEvent['event.id'] as string),
          },
          configSettings: settings,
        };
      });

    return list;
  }, [fetchResult.data?.records]);

  return { ...fetchResult, configList };
};

export default useFetchConfigs;
