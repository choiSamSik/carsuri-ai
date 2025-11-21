'use client';
import modalConfirmStore from '@/store/modal-confirm.store';
import React, { useEffect } from 'react';

const VersionCheckContainer: React.FC = () => {
  const { open, showModal, canClose } = modalConfirmStore();

  useEffect(() => {
    // 클라이언트 사이드에서만 실행되도록 window 객체 체크
    if (typeof window !== 'undefined' && window?.Android?.isApp()) {
      if (parseInt(window?.Android?.getVersionCode()) < 3008) {
        showModal({
          title: `새로운 버전이 출시되었어요`,
          description:
            '원활한 서비스 이용을 위해 업데이트가 필요해요.\n지금 바로 업데이트 해주세요.',
          confirmTitle: '업데이트하기',
          onConfirm: () => {
            window?.Android?.goAppDownload();
          },
          canClose: false,
        });
      }
    }
  }, [open, showModal, canClose]);

  return null;
};

export default React.memo(VersionCheckContainer);
