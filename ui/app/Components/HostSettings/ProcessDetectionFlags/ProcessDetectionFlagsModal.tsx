import React from 'react';
import { useIntl } from 'react-intl';
import CustomAppModal from '../../Reusable/Modal/CustomAppModal';
import { processDetectionFlagModalTitle } from './messages';
import ProcessDetectionFlags from './ProcessDetectionFlags';

interface ProcessDetectionFlagsModalProps {
  open: boolean;
  handleClose: VoidFunction;
}

const ProcessDetectionFlagsModal: React.FC<ProcessDetectionFlagsModalProps> = ({ open, handleClose }) => {
  const intl = useIntl();

  return (
    <CustomAppModal
      title={intl.formatMessage(processDetectionFlagModalTitle)}
      open={open}
      onClose={handleClose}
      style={{ maxHeight: '80vh' }}
    >
      <ProcessDetectionFlags />
    </CustomAppModal>
  );
};

export default ProcessDetectionFlagsModal;
