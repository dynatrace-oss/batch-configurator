import { type ErrorResponse } from '@dynatrace-sdk/client-query';
import { type QueryObserverResult } from '@tanstack/react-query';
import type { BizEventIngestPayloadType, QueryTimeFrameType } from '../../Interfaces/Interfaces';

export type ConfigRefetchType = Promise<QueryObserverResult<BizEventIngestPayloadType, ErrorResponse>>;

export interface ConfigurationsContextType {
  configList: BizEventIngestPayloadType[];
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  error: ErrorResponse | null;
  refetch: () => ConfigRefetchType;
  timeframe: QueryTimeFrameType;
  updateTimeFrame: (val: QueryTimeFrameType) => void;
}
