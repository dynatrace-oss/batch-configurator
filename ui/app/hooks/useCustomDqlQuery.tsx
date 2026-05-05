import { type ErrorResponse, queryExecutionClient, type QueryResult } from '@dynatrace-sdk/client-query';
import { useQuery, type UseQueryResult } from '@tanstack/react-query';

interface CustomDqlHookProps {
  body: {
    query: string;
  };
  queryKeyValue?: string;
  enabled?: boolean;
  staleTime?: number;
}

export const fetchQueryData = async (query: string): Promise<QueryResult> => {
  // console.log('Fetching from Grail...');
  const res = await queryExecutionClient.queryExecute({ body: { query } });

  if (res.requestToken) {
    let queryData: QueryResult | undefined;

    while (!queryData) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const pollRes = await queryExecutionClient.queryPoll({ requestToken: res.requestToken });
      queryData = pollRes.result;
    }

    return queryData;
  }
  throw new Error('No request token received');
};

const refetchInterval = 30000;

const useCustomDqlQuery = ({
  body,
  queryKeyValue,
  enabled = true,
  staleTime,
}: CustomDqlHookProps): UseQueryResult<QueryResult, ErrorResponse> => {
  return useQuery({
    queryKey: [queryKeyValue],
    queryFn: () => fetchQueryData(body.query),
    enabled,
    staleTime: staleTime ?? refetchInterval,
    gcTime: refetchInterval * 2,
    retry: 1,
  });
};

export default useCustomDqlQuery;
