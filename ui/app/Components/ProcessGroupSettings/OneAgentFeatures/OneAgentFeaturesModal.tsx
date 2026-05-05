import React from 'react';
import { useIntl } from 'react-intl';
import CustomAppModal from '../../Reusable/Modal/CustomAppModal';
import OneAgentFeatures from './OneAgentFeatures';

interface OneagentFeaturesModalProps {
  open: boolean;
  handleClose: VoidFunction;
}

/** OneAgent Features Settings Modal */
const OneAgentFeaturesModal: React.FC<OneagentFeaturesModalProps> = ({ open, handleClose }) => {
  const intl = useIntl();

  return (
    <CustomAppModal
      title={intl.formatMessage({ defaultMessage: 'OneAgent Features', id: 'nt7dNs7aiViOG30d' })}
      open={open}
      onClose={handleClose}
      style={{ maxHeight: '80vh' }}
    >
      <OneAgentFeatures />
    </CustomAppModal>
  );
};
export default OneAgentFeaturesModal;
