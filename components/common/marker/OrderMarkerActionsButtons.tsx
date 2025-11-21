import React, { useState } from 'react';
import { Send, LockKeyhole } from 'lucide-react';
import ButtonMarkerUtilMore from '../button/ButtonMarkerUtilMore';
import clsx from 'clsx';

interface OrderMarkerActionsProps {
  data: any;
  handleEvt: any;
  className? : string
}

const OrderMarkerActionsButtons: React.FC<OrderMarkerActionsProps> = ({ data, handleEvt, className = '' }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 });

  // 드래그 감지 함수들
  const handleMouseDown = (e: React.MouseEvent) => {
    setDragStartPos({ x: e.clientX, y: e.clientY });
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const deltaX = Math.abs(e.clientX - dragStartPos.x);
    const deltaY = Math.abs(e.clientY - dragStartPos.y);
    
    // 5픽셀 이상 움직이면 드래그로 간주
    if (deltaX > 5 || deltaY > 5) {
      setIsDragging(true);
    }
  };

  // 탁송신청 핸들러 - 드래그 체크 추가
  const handleTransportRequestClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // 이벤트 버블링 방지
    
    
    if (handleEvt?.handleTransportRequest) {
      handleEvt.handleTransportRequest(data, {
        leftView : true
      });
    }

  };

  // 블락요청 핸들러 (필요시 추가)
  const handleBlockRequestClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (isDragging) {
      return;
    }
    
    if (handleEvt?.handleEventOutLinkBlockRequest) {
      handleEvt.handleEventOutLinkBlockRequest(data?.customersCar?.carNumber)
    }
  };

  return (
    <div className={clsx('flex h-[50px] border-t border-solid border-t-gray-20', className)}>


      {(data.status === 'REGIST' || data.status === 'ASSIGN') && (
        <button 
          className="absolute bottom-20 inline-flex h-[50px] px-6 bg-primary-dark text-[#fff] items-center font-bold rounded-2xl left-1/2 -translate-x-1/2 shadow-lg shadow-coolgray-40" 
          onClick={handleTransportRequestClick}
          onMouseDown={handleEvt.handleButtonMouseDown}
        >
          정비소 배정하기!
        </button>
      )}

      <button 
        className="relative flex-1 h-full inline-flex items-center justify-center gap-1 text-body-sm-strong text-[#fff] hover:bg-coolgray-50 hover:text-red-600 transition-colors before:inline-block before:absolute before:left-[0px] before:w-[1px] before:h-[22px] cursor-not-allowed"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onClick={handleTransportRequestClick}
      >
        <Send size={16} strokeWidth={1.5} />
        탁송신청<span className='text-body-xs-regular'>(개발중)</span>
      </button>
      
      <button 
        className="relative flex-1 h-full inline-flex items-center justify-center gap-1 text-body-sm-strong text-[#fff] hover:bg-coolgray-50 hover:text-red-600 transition-colors before:content-[''] before:inline-block before:absolute before:left-[0px] before:w-[1px] before:h-[22px] before:bg-coolgray-60"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onClick={handleBlockRequestClick}
      >
        <LockKeyhole size={16} strokeWidth={1.5} color={"#fff"} />
        블락요청
      </button>
      
      <ButtonMarkerUtilMore
        data={data}
        handleEvt={handleEvt}
      />
    </div>
  );
};

export default OrderMarkerActionsButtons;