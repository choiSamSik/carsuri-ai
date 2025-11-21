'use client';
import { useRouter } from 'next/navigation';
import './style.scss';
import { IconBack } from '@/components';
import clsx from 'clsx';
import Image from 'next/image';
import { handleBack } from '@/util';

type HeaderProp = {
  title: string; // header title
  isPrev?: boolean; // prev 버튼 유/무
  handleClickPrev?: () => void; // prev 버튼 클릭시 event 없을 경우 router.back()
  onClickPrev?: () => void; // handleClickPrev를 쓰려헀으나 지워진상태고 다른페이지에서 쓰여서 괜히 했다가 에러날수도있어서 그냥 onCLickprev추가
  isClose?: boolean; // close 버튼 유/무
  handleExit?: () => void; // close 버튼 클릭시 event 없을 경우 router.push(`/property`)
  handleSave?: () => void; // 임시저장 버튼 유/무 & 클릭시 event
  transparent?: boolean; // header 배경 투명인지 default는 white
  right?: React.ReactNode; // 오른쪽에 버튼 있는 경우
};

const Header = ({
  title,
  isPrev,
  handleClickPrev,
  onClickPrev,
  isClose,
  handleExit,
  handleSave,
  transparent = false,
  right,
}: HeaderProp) => {
  const router = useRouter();

  return (
    <div className={clsx('header-mobile', transparent && 'transparent')}>
      <div className="flex items-center">
        {isPrev && (
          <IconBack
            onClick={() => {
              if (onClickPrev) {
                onClickPrev();
              } else {
                handleBack();
              }
            }}
            className="before:content-[''] before:w-full before:h-full before:absolute before:top-0 before:left-0 before:scale-150"
          />
        )}
        {isClose && (
          <div
            className="button-close"
            onClick={() => {
              handleExit ? handleExit() : router.push(`/property`);
            }}
          />
        )}
      </div>

      {title === '인증 요청' || title === 'bdsLogo' ? (
        <div className="w-full flex flex-row items-center justify-center">
          <Image src="/images/logo_new01.png" width={120} height={28} alt="logo" />
        </div>
      ) : (
        <h2 className="flex justify-center items-center">{title}</h2>
      )}

      <div className={`header-content flex flex-row items-center justify-end`}>{right ?? ''}</div>
    </div>
  );
};

export default Header;
