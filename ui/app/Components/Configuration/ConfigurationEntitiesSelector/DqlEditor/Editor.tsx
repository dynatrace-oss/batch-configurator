import { Flex } from '@dynatrace/strato-components/layouts';
import { Paragraph } from '@dynatrace/strato-components/typography';
import { RunQueryButton } from '@dynatrace/strato-components-preview/buttons';
import { DQLEditor } from '@dynatrace/strato-components-preview/editors';
import * as Colors from '@dynatrace/strato-design-tokens/colors';
import { type ErrorResponse } from '@dynatrace-sdk/client-query';
import React from 'react';
import type { QueryStatus } from '../../../../Interfaces/Interfaces';

// This props are also used in parent component! Make sure you modify it properly
export interface EditorComponentProps {
  onClickQuery: VoidFunction;
  queryString: string;
  handleTempQueryStringUpdate: (val: string) => void;
  queryErrorDetails: ErrorResponse | null;
  queryStatus: QueryStatus;
  isReadConfig: boolean;
}

/**
 * @returns DQL Editor & RunQuery Button to fetch the data
 */

const Editor: React.FC<EditorComponentProps> = ({
  handleTempQueryStringUpdate,
  queryString,
  queryErrorDetails,
  onClickQuery,
  queryStatus,
  isReadConfig,
}) => {
  return (
    <Flex flexDirection='column' padding={12}>
      <Flex flexDirection='row' alignItems='center'>
        <Flex flexItem flex={4}>
          {/*  DQL Editor with queryString i.e, main State is passed. OnChange is handled and updated to temp state */}
          <DQLEditor
            value={queryString}
            onChange={handleTempQueryStringUpdate}
            readOnly={queryStatus === 'loading' || isReadConfig}
            lineWrap
          />
        </Flex>

        <Flex flexItem flex={1}>
          {/* Run Button to re-fetch the query */}
          <RunQueryButton onClick={onClickQuery} queryState={queryStatus} disabled={queryStatus === 'loading'} />
        </Flex>
      </Flex>

      {/* Flex Box with required styling for displaying error messages, when query throws error */}
      <Flex justifyContent={queryErrorDetails ? 'space-between' : 'flex-end'} mt={12}>
        {queryStatus === 'error' && (
          <Flex alignItems='center' width='80%' style={{ color: Colors.default.Text.Critical.Default }}>
            <Paragraph>{queryErrorDetails?.message}</Paragraph>
          </Flex>
        )}
      </Flex>
    </Flex>
  );
};

export default Editor;
