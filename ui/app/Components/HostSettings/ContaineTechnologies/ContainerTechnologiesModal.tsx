import React, { useRef } from 'react';
import { useIntl } from 'react-intl';
import CustomAppModal from '../../Reusable/Modal/CustomAppModal';
import ContainerTechnologies from './ContainerTechnologies';
import { containerTechModalTitleMessage } from './messages';

interface ContainerTechnologiesModalProps {
  open: boolean;
  handleClose: VoidFunction;
}

const ContainerTechnologiesModal: React.FC<ContainerTechnologiesModalProps> = ({ open, handleClose }) => {
  const intl = useIntl();
  const hasContainerTechInitializedInContext = useRef(false);

  return (
    <CustomAppModal title={intl.formatMessage(containerTechModalTitleMessage)} open={open} onClose={handleClose}>
      <ContainerTechnologies hasContextInitialized={hasContainerTechInitializedInContext} />
    </CustomAppModal>
  );
};

export default ContainerTechnologiesModal;
