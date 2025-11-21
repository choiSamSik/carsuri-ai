'use client';
import React, { useEffect } from 'react';
import Portal from '../Portal';
import { IconCancel } from '../icon';
import clsx from 'clsx';
import { ButtonNormal } from '../button';
import { useRouter } from 'next/navigation';
import { useHistoryStore } from '@/store/history.state';
import { handleBack } from '@/util';

interface Props {
  open: boolean;
  handleToggle: () => void;
  children: React.ReactNode;
  title: string;
  confirmText: string;
  onConfirm: (() => void) | (() => Promise<void>);
  confirmDisabled: boolean;
  cancelText?: string;
  cancelDisabled?: boolean;
  onCancel?: () => void | (() => Promise<void>);
  className?: string;
}

const overlay = 'fixed top-0 left-0 right-0 bottom-0 bg-[#000] bg-opacity-40 z-[100]';

const contents = [
  'fixed w-[454px] h-auto top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-text-white z-[100] rounded-lg',
  'mobile:sm:w-full mobile:sm:h-full mobile:sm:rounded-none',
];

const ModalFull: React.FC<Props> = ({
  title,
  children,
  handleToggle,
  open,
  confirmText,
  onConfirm,
  confirmDisabled,
  cancelText,
  cancelDisabled,
  onCancel,
  className = '',
}) => {
  const { push } = useHistoryStore();

  const handleConfirm = async () => {
    const result = onConfirm();
    if (result instanceof Promise) {
      await result;
    }

    handleBack();
  };

  const handleCancel = async () => {
    if (!onCancel) {
      handleBack();
      return;
    }
    const result = onCancel();
    if (result instanceof Promise) {
      await result;
    }

    handleBack();
  };

  useEffect(() => {
    if (open) {
      push('mf', null, handleToggle);
      document.body.style.overflowY = 'scroll';
      document.body.style.overflowX = 'hidden';

      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.top = '0';
    }
    return () => {
      document.body.style.overflowY = 'auto';
      document.body.style.overflowX = 'auto';

      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
    };
  }, [open]);

  return (
    <Portal isModalOpen={open}>
      {open && (
        <React.Fragment>
          <div className={overlay} onClick={handleBack} />
          <div className={clsx(...contents, className)}>
            <header className="relative h-12 py-2 px-4 flex flex-row items-center justify-center">
              <p className="text-body-lg-strong text-center text-opacity-black-100">{title}</p>
              <IconCancel
                onClick={handleBack}
                className="absolute top-3 right-4 mobile:sm:right-auto mobile:sm:left-4"
              />
            </header>
            <main className="p-4">{children}</main>
            <footer
              className={
                'mobile:sm:absolute mobile:sm:bottom-0 mobile:sm:block flex justify-end items-center p-4 border-t border-solid border-opacity-black-10 bg-transparent mobile:sm:border-none gap-x-2'
              }
            >
              {cancelText && (
                <ButtonNormal
                  onClick={handleCancel}
                  className="mobile:sm:w-full w-auto"
                  buttonSize="sm"
                  buttonColor="sub-bg"
                  disabled={cancelDisabled}
                >
                  {cancelText}
                </ButtonNormal>
              )}
              <ButtonNormal
                disabled={confirmDisabled}
                onClick={handleConfirm}
                className="mobile:sm:w-full w-auto"
                buttonSize="sm"
              >
                {confirmText}
              </ButtonNormal>
            </footer>
          </div>
        </React.Fragment>
      )}
    </Portal>
  );
};

export default ModalFull;
