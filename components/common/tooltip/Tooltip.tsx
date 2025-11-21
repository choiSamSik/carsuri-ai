'use client';

import React, { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import Image from 'next/image';

interface Props {
  text: string;
  className?: string;
}

/**
 * @todo 가운데로 위치하도록, 화면에 스크롤 없을 경우
 */
const Tooltip: React.FC<Props> = ({ text, className = '' }) => {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState('bottom'); // 기본 위치
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const iconRef = useRef<HTMLImageElement | null>(null);

  const updateTooltipPosition = () => {
    if (!tooltipRef.current || !iconRef.current) return;
    if (visible) {
      const iconRect = iconRef.current.getBoundingClientRect();
      const tooltipRect = tooltipRef.current.getBoundingClientRect();

      const spaceAbove = iconRect.top; // 아이콘 위 공간
      const spaceBelow = window.innerHeight - iconRect.bottom; // 아이콘 아래 공간
      const spaceLeft = iconRect.left; // 아이콘 왼쪽 공간
      const spaceRight = window.innerWidth - iconRect.right; // 아이콘 오른쪽 공간

      // console.log('window.innerHeight :: ', window.innerHeight);
      // console.log('window.innerWidth :: ', window.innerWidth);
      // console.log('spaceAbove :: ', spaceAbove);
      // console.log('spaceBelow :: ', spaceBelow);
      // console.log('spaceLeft :: ', spaceLeft);
      // console.log('spaceRight :: ', spaceRight);

      // 수직 위치 결정
      let verticalPosition = null;
      if (spaceAbove >= tooltipRect.height && spaceAbove > spaceBelow) {
        verticalPosition = 'bottom';
      } else if (spaceBelow >= tooltipRect.height) {
        verticalPosition = 'top';
      }

      // 수평 위치 결정
      let horizontalPosition = null;
      if (spaceLeft >= tooltipRect.width) {
        horizontalPosition = 'right';
      } else if (spaceRight >= tooltipRect.width) {
        horizontalPosition = 'left';
      } else {
        horizontalPosition = 'center';
      }

      // 위치 설정
      if (verticalPosition && horizontalPosition) {
        setPosition(`${verticalPosition}-${horizontalPosition}`);
      } else if (verticalPosition) {
        setPosition(verticalPosition);
      } else if (horizontalPosition) {
        setPosition(`middle-${horizontalPosition}`);
      } else {
        setPosition('bottom');
      }
    }
  };

  useEffect(() => {
    if (visible) {
      updateTooltipPosition();
      window.addEventListener('scroll', updateTooltipPosition);
      window.addEventListener('resize', updateTooltipPosition);
    }

    return () => {
      window.removeEventListener('scroll', updateTooltipPosition);
      window.removeEventListener('resize', updateTooltipPosition);
    };
  }, [visible]);

  return (
    <div className="relative w-5 h-5">
      <Image
        ref={iconRef}
        className="w-5 h-5 cursor-pointer"
        width={20}
        height={20}
        alt="icon_tooltip"
        src="/images/icons/etc/tooltip.png"
        onMouseEnter={() => {
          setVisible(true);
          updateTooltipPosition();
        }}
        onMouseLeave={() => setVisible(false)}
      />
      {visible && (
        <div
          ref={tooltipRef}
          className={clsx(
            'z-[41] absolute p-2 rounded-lg bg-opacity-black-100 min-w-[200px] max-w-[320px] mobile:sm:min-w-[143px] mobile:sm:max-w-[200px]',
            position.includes('top') && 'top-full',
            position.includes('bottom') && 'bottom-full',
            position.includes('left') && 'left-full',
            position.includes('middle') && 'left-1/2 transform -translate-x-1/2',
            position.includes('right') && 'right-full',
            className && className
          )}
        >
          <p className="text-label-xs-strong text-text-white w-full text-center whitespace-pre-line">
            {text}
          </p>
        </div>
      )}
    </div>
  );
};

export default Tooltip;
