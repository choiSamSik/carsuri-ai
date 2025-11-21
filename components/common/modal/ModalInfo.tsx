'use client';

import React, { useEffect } from 'react';
import modalInfoStore from '@/store/modal-info.store';
import clsx from 'clsx';
import { ButtonNormal, Portal } from '@/components';
import { useHistoryStore } from '@/store/history.state';
import { handleBack } from '@/util';

const ModalInfo: React.FC = () => {
  const { push } = useHistoryStore();
  const { confirmTitle, onConfirm, description, open, title, closeModal } = modalInfoStore(
    (state) => ({
      open: state.open,
      title: state.title,
      confirmTitle: state.confirmTitle,
      onConfirm: state.onConfirm,
      closeModal: state.closeModal,
      description: state.description,
    }),
  );

  useEffect(() => {
    if (open) {
      push('mi', null, closeModal);
    }
  }, [open]);

  if (!open) {
    return null;
  }

  const handleConfirm = () => {
    handleBack();

    setTimeout(() => {
      if (onConfirm) {
        onConfirm();
      }
    }, 100);
  };

  return (
    <Portal isModalOpen={open}>
      <div
        className={clsx(
          'modal z-[100] fixed left-0 top-0 right-0 bottom-0 h-dvh flex flex-col items-center justify-center',
          { open },
        )}
      >
        <div
          className="absolute left-0 top-0 right-0 bottom-0 bg-opacity-black-40"
          onClick={handleBack}
        ></div>
        <div className="z-[101] w-[300px] min-h-40 p-4 rounded-2xl bg-text-white">
          <div className="h-[76px]">
            {title && <p className="text-label-lg-strong text-text-light mt-1">{title}</p>}
            {description && (
              <p className="mt-3 text-text-lighter text-label-sm-light">{description}</p>
            )}
          </div>
          <div className="mt-6">
            <ButtonNormal onClick={handleConfirm} buttonSize="md" className="w-full">
              {confirmTitle}
            </ButtonNormal>
          </div>
        </div>
      </div>
    </Portal>
  );
};

export default React.memo(ModalInfo);
