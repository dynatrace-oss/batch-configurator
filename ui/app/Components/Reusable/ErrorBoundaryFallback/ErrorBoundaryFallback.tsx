import { Button } from '@dynatrace/strato-components/buttons';
import { Container, Flex, Surface } from '@dynatrace/strato-components/layouts';
import { Text, Paragraph, Heading } from '@dynatrace/strato-components/typography';
import Colors from '@dynatrace/strato-design-tokens/colors';
import { type ErrorResponse } from '@dynatrace-sdk/client-query';
import React from 'react';
import { FormattedMessage } from 'react-intl';

interface ErrorBoundaryFallbackUIProps {
  error: Error;
  resetErrorBoundary: () => void;
}

export const ErrorBoundaryFallbackUI = ({ error, resetErrorBoundary }: ErrorBoundaryFallbackUIProps) => {
  return (
    <Flex>
      <Surface>
        <Paragraph>
          <FormattedMessage defaultMessage='Something went wrong:' id='/fWn7iGI2LV4yTM7' />
          &nbsp; &nbsp;
          {error.message}
          <br />
          <br />
        </Paragraph>
        <Button onClick={resetErrorBoundary} variant='emphasized'>
          <FormattedMessage defaultMessage='Try Again' id='zvL+CTto+pcMfT2b' />
        </Button>
      </Surface>
    </Flex>
  );
};

interface ErrorFallbackUIFetchingDQLProps {
  heading: string;
  error: Error | undefined;
  errorDetails?: ErrorResponse;
}

export const ErrorFallbackUIFetchingDQL = ({ error, heading }: ErrorFallbackUIFetchingDQLProps) => {
  if (error?.message) {
    console.error(error.message);
    const matchedErrorType = RegExp(/errorType:\s*"([^"]+)"/).exec(error.message);
    const errorType = matchedErrorType ? matchedErrorType[1] : 'Unknown Error!';

    const matchedErrorExceptionType = RegExp(/exceptionType:\s*"([^"]+)"/).exec(error.message);
    const errorExceptionType = matchedErrorExceptionType ? matchedErrorExceptionType[1] : 'Unknown Error Exception!';

    const matchedErrorMessage = RegExp(/errorMessage:\s*"([^"]+)"/).exec(error.message);
    const errorMessage = matchedErrorMessage ? matchedErrorMessage[1] : 'UnExpected Error!';

    return (
      <Container mt={8} width='100%'>
        <Heading level={4} style={{ color: Colors.Text.Critical.Default }}>
          {heading}
        </Heading>
        <br />
        <Text style={{ color: Colors.Text.Critical.Default }}>
          <FormattedMessage defaultMessage='Error Type: ' id='+IToMu49fGrq2zdn' /> {errorType}
        </Text>
        <br />
        <Text style={{ color: Colors.Text.Critical.Default }}>
          <FormattedMessage defaultMessage='Error Exception: ' id='TeoXdwX/7RujvJu7' /> {errorExceptionType}
        </Text>
        <br />
        <Text style={{ color: Colors.Text.Critical.Default }}>
          <FormattedMessage defaultMessage='Error Message: ' id='+xGviTkKs7ChJ5pD' />
          {errorMessage}
        </Text>
        <br />
      </Container>
    );
  }
};
