import { ProgressCircle } from '@dynatrace/strato-components/content';
import { Flex } from '@dynatrace/strato-components/layouts';
import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

type DelayedRenderProps = {
  children: React.ReactNode;
  time?: number;
};

/** Delays Component Rendering By showing a loading indicator */
const DelayedRender: React.FC<DelayedRenderProps> = ({ children, time }) => {
  const [loading, setLoading] = useState(true);
  const intl = useIntl();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, time ?? 1500);

    return () => clearTimeout(timer); // cleanup on unmount
  }, [time]);

  if (loading) {
    return (
      <Flex alignItems='center' justifyContent='center' p={20}>
        <ProgressCircle
          size='large'
          aria-label={intl.formatMessage({ defaultMessage: 'progress-circle', id: 'ggF1j5pvrMF0KlZ2' })}
        />
      </Flex>
    );
  }

  return <>{children}</>;
};
export default DelayedRender;
