'use client';

import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import { ButtonNormal, Portal } from '@/components';
import './style.scss';
import modalConfirmStore from '@/store/modal-confirm.store';
import { useHistoryStore } from '@/store/history.state';
import { handleBack } from '@/util';

const ModalConfirm: React.FC = () => {
  const { push } = useHistoryStore();
  const [hasPushed, setHasPushed] = useState(false); // push가 발생했는지를 추적하는 추가 상태

  const {
    open,
    title,
    description,
    cancelTitle,
    confirmTitle,
    isHistoryPush,
    isConfirmHistoryBack,
    canClose,
    onConfirm,
    onCancel,
    closeModal,
  } = modalConfirmStore();

  useEffect(() => {
    if (open && !hasPushed) {
      if (isHistoryPush === true) {
        // push('mc', null, closeModal);
      }
      // setHasPushed(true); // push가 발생했음을 표시하여 반복 호출 방지
    } else if (!open && hasPushed) {
      // setHasPushed(false); // 모달이 닫힐 때 hasPushed 상태 초기화
    }
  }, [open]);

  if (!open) return null;

  const handleConfirm = () => {
    // back을 먼저 실행하여 해시 제거
    if (isConfirmHistoryBack === true) handleBack();
    else {
      closeModal();
    }

    // 모달의 상태를 지운 후에 onConfirm 실행
    setTimeout(() => {
      if (onConfirm) {
        onConfirm(); // back 호출 이후에 onConfirm을 호출하여 링크 이동이 가능하게 함
      }
    }, 100);
  };

  const handleCancel = () => {
    // back을 먼저 실행하여 해시 제거
    if (isConfirmHistoryBack === true) handleBack();
    else {
      closeModal();
    }

    // 모달의 상태를 지운 후에 onCancel 실행
    setTimeout(() => {
      if (onCancel) {
        onCancel();
      }
    }, 100);
  };

  return (
    <Portal isModalOpen={open}>
      <div
        className={clsx(
          'modal z-[1000] fixed left-0 top-0 right-0 bottom-0 h-dvh flex flex-col items-center justify-center',
          { open },
        )}
      >
        <div
          className="absolute left-0 top-0 right-0 bottom-0 bg-opacity-black-40"
          onClick={() => {
            if (canClose === true) {
              closeModal();
            }
          }}
        />
        <div className="z-[101] min-w-[300px] p-4 rounded-2xl gap-6 bg-opacity-white-100 flex flex-col items-center justify-center mobile:sm:justify-start">
          <div className="w-full flex flex-col items-center justify-center gap-3">
            <div className="w-full text-label-lg-strong text-text-light whitespace-pre-line">
              {title}
            </div>
            <div
              className="w-full text-body-sm-medium text-text-lighter whitespace-pre-line"  
            >
              {description}
            </div>
          </div>
          <div className={clsx('grid gap-x-2 w-full', cancelTitle ? 'grid-cols-2' : 'grid-cols-1')}>
            {cancelTitle && (
              <ButtonNormal
                onClick={handleCancel}
                className="w-full"
                buttonColor="sub-bg"
                buttonSize="md"
              >
                {cancelTitle}
              </ButtonNormal>
            )}
            <ButtonNormal onClick={handleConfirm} className="w-full" buttonSize="md" buttonColor='primary-bg'>
              {confirmTitle}
            </ButtonNormal>
          </div>
        </div>
      </div>
    </Portal>
  );
};

export default React.memo(ModalConfirm);
