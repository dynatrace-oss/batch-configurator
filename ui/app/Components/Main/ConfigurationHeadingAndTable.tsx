import { Flex } from '@dynatrace/strato-components/layouts';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ConfigurationModal from '../Configuration/ConfigurationModal';
import ConfigurationsList from './ConfigBody/ConfigurationsList';
import ConfigHeaderTitle from './ConfigTitle/ConfigHeaderTitle';

const ConfigurationHeadingAndTable: React.FC = () => {
  /** Component Internal States */
  const [isComponentMounted, setIsComponentMounted] = useState<boolean>(false);
  const [configModal, setConfigModal] = useState(false);

  const [searchParams] = useSearchParams();
  const configId = searchParams.get('readConfig');

  useEffect(() => {
    setIsComponentMounted(true);

    return () => {
      setIsComponentMounted(false);
    };
  }, []);

  /** Automatically open Modal, if Config ID is present */
  useEffect(() => {
    if (configId) {
      setConfigModal(true);
    }
  }, [configId]);

  return (
    <Flex flexDirection='column' rowGap={16}>
      <ConfigHeaderTitle handleConfigModalOpen={() => setConfigModal(true)} />
      {isComponentMounted ? <ConfigurationsList /> : null}

      {/* Configuration Modal */}
      <ConfigurationModal open={configModal} handleClose={() => setConfigModal(false)} readConfigId={configId} />
    </Flex>
  );
};

export default ConfigurationHeadingAndTable;
