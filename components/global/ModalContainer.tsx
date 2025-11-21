'use client';
import React from 'react';
import {
  ModalInfo,
  ModalConfirm,
} from '@/components';

const ModalContainer: React.FC = () => {
  return (
    <React.Fragment>
      <ModalInfo />
      <ModalConfirm />
    </React.Fragment>
  );
};

export default React.memo(ModalContainer);
