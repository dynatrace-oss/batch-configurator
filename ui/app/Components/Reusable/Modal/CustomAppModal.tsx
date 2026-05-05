import { Modal } from '@dynatrace/strato-components-preview/overlays';
import React from 'react';

export interface CustomAppModalProps {
  title: string;
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  size?: 'small' | 'large';
  footer?: React.ReactNode;
  style?: React.CSSProperties;
}

const CustomAppModal: React.FC<CustomAppModalProps> = (props) => {
  const { title, open, onClose, children, size, footer, style } = props;
  return (
    <Modal title={title} show={open} onDismiss={onClose} size={size ?? 'medium'} footer={footer} style={style}>
      {children}
    </Modal>
  );
};

export default CustomAppModal;
