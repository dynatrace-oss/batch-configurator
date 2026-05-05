import React, { useEffect } from 'react';
import { useIntl } from 'react-intl';
import { useSearchParams } from 'react-router-dom';
import { useConfigurationsContext } from '../../Context/ConfigsContext/ConfigsContext';
import { useSettingsContext } from '../../Context/SettingsContextV2/SettingsContextV2';
import DelayedRender from '../Reusable/DelayedRender/DelayedRender';
import CustomAppModal from '../Reusable/Modal/CustomAppModal';
import ConfigurationStepper from './ConfigurationStepper/ConfigurationStepper';
import type { ReadConfigType } from '../../Interfaces/Interfaces';

export interface ConfigurationModalProps {
  open: boolean;
  handleClose: VoidFunction;
  readConfigId: string | null;
}

const ConfigurationModal: React.FC<ConfigurationModalProps> = ({ open, handleClose, readConfigId }) => {
  const intl = useIntl();

  /** Context Hooks */
  const { configList } = useConfigurationsContext();
  const { applyReadConfigSettings, resetConifgValues } = useSettingsContext();

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, setUrlSearchParams] = useSearchParams();

  /** Handles Config Modal Close & Reset Settings & Removes URL SearchParams  */
  const handleModalCloseAndResetSettings = () => {
    setUrlSearchParams({}); // setting back to empty as user closed modal
    resetConifgValues();
    handleClose();
  };

  useEffect(() => {
    if (readConfigId) {
      console.log(`Clicked on Config ID ${readConfigId}`);
      const readConfigData = configList.filter((eachConfig) => eachConfig.configMetaData.configId === readConfigId);
      console.log(readConfigData);

      const readData: ReadConfigType = {
        isReadConfig: true,
        configId: readConfigId,
        metaData: readConfigData[0], // Bcoz, after filtering we'll have only one config
      };

      applyReadConfigSettings(readData);
    } else {
      resetConifgValues();
    }
  }, [configList, applyReadConfigSettings, readConfigId, resetConifgValues]);

  return (
    <CustomAppModal
      open={open}
      onClose={handleModalCloseAndResetSettings}
      size='large'
      title={intl.formatMessage({ defaultMessage: 'Configuration Settings Panel', id: '6sg5lu3ReD6Isr0d' })}
    >
      <DelayedRender>
        <ConfigurationStepper handleConfigModalClose={handleModalCloseAndResetSettings} isReadConfig={!!readConfigId} />
      </DelayedRender>
    </CustomAppModal>
  );
};

export default ConfigurationModal;
