'use client';

import React, { useEffect } from 'react';
import modalInfoStore from '@/store/modal-info.store';
import clsx from 'clsx';
import { ButtonNormal, IconCancel, Portal } from '@/components';
import { useHistoryStore } from '@/store/history.state';
import { handleBack } from '@/util';
import { X } from 'lucide-react';
interface Props {
  open: boolean;
  handleToggle: () => void;
  children: React.ReactNode;
  data : any
}
const ModalBase: React.FC<Props> = ({ handleToggle, open, children, data }) => {
  const { push } = useHistoryStore();
  const { confirmTitle, onConfirm, description, title, closeModal } = modalInfoStore(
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
      //push('mi', null, closeModal);
    }
  }, [open]);

  if (!open) {
    return null;
  }

  const handleConfirm = () => {
    handleToggle();
    //closeModal();
    

    // setTimeout(() => {
    //   if (onConfirm) {
    //     onConfirm();
    //   }
    // }, 100);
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
          onClick={handleToggle}
        ></div>

        <div className="z-[101] w-[80dvh] h-[80dvh] p-4 rounded-2xl bg-text-white">
          <div className="w-full h-full flex flex-col">
            <div className='pb-2 flex justify-between'>
              <div>
                <p className='flex gap-2 text-body-md-strong'>
                  <span>{data?.customersCar.carNumber}</span>
                  <span>[ ZONE : {data?.customersCar?.byCustomer?.zone?.name} ]</span>
                </p>
              </div>
              <div>
                <button className="" onClick={handleToggle}>
                  <X />
                </button>
              </div>
            </div>
            <div className='h-full'>
              {children}
            </div>
          </div>
        </div>
      </div>
    </Portal>
  );
};

export default React.memo(ModalBase);
