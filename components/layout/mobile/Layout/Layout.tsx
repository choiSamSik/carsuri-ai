'use client';
import React, { useMemo, type FC, type ReactNode } from 'react';
import clsx from 'clsx';
import Header from '../Header/Header';
import { HIDE_FOOTER_URLS } from '@/const/url/hide-footer.url';
import { usePathname } from 'next/navigation';
import { authStore } from '@/store/auth.store';
import useIsMobileUrl from '@/hooks/useIsMobileUrl';

interface Props {
  children: ReactNode;
  title: string;
  className?: string;
  isPrev?: boolean;
  handleClickPrev?: () => void;
  onClickPrev?: () => void;
  isClose?: boolean;
  handleExit?: () => void;
  handleSave?: () => void;
  transparent?: boolean;
  right?: React.ReactNode;
}

const Layout: FC<Props> = ({
  children,
  title,
  className,
  isPrev,
  handleClickPrev,
  onClickPrev,
  isClose,
  handleExit,
  handleSave,
  transparent,
  right,
}) => {
  const isMobile = useIsMobileUrl();
  const me = authStore();
  const pathname = usePathname();

  const hideHeaderPages = useMemo(() => {
    // pathname이 HIDE_FOOTER_URLS에 정의된 어떤 패턴과도 일치하지 않아야 true
    const isHiddenPath = HIDE_FOOTER_URLS.some((el) => {
      if (typeof el === 'string') {
        return el === pathname;
      } else if (el instanceof RegExp) {
        return el.test(pathname);
      }
      return false;
    });

    if (!isHiddenPath && me) {
      return true;
    }

    return false;
  }, [pathname, me]);

  return (
    <div
      className={clsx(
        'container__inner',
        className,
        !hideHeaderPages && !isMobile && '!w-full !p-0',
      )}
    >
      {((!hideHeaderPages && isMobile) || hideHeaderPages) && (
        <Header
          title={title}
          isPrev={isPrev}
          handleClickPrev={handleClickPrev}
          onClickPrev={onClickPrev}
          right={right}
          isClose={isClose}
          handleExit={handleExit}
          handleSave={handleSave}
          transparent={transparent}
        />
      )}
      {/* <Header
        title={title}
        isPrev={isPrev}
        handleClickPrev={handleClickPrev}
        onClickPrev={onClickPrev}
        right={right}
        isClose={isClose}
        handleExit={handleExit}
        handleSave={handleSave}
        transparent={transparent}
      /> */}
      {children}
    </div>
  );
};

export default Layout;
