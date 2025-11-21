// OrdersMarker.tsx 수정 - 드래그 방지 로직 추가 (첫번째 기준으로)
import { CustomOverlayMap } from "react-kakao-maps-sdk"
import { MarkerLabel } from "../../label"
import ButtonMarkerUtilMore from "../../button/ButtonMarkerUtilMore"
import { CarFront, Check, LockKeyhole, Scaling, Send } from "lucide-react"

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/ko';
import { useState, useCallback, useEffect } from "react";
import { ingMap } from "@/util/ingmap/util"
import clsx from "clsx"

dayjs.extend(relativeTime);
dayjs.locale('ko');

const OrdersMarkerContent = ({data, selectState, handleEvt, isBtns, active}: any) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  
  const {
    id,
    customerOrderNumber,
    customer,
    location, 
    customersCar,
    serviceDetailByCustomer,
    orderCategory,
    status
  } = data;

  const isSelectMarker = active
  const {
    handleTransportRequest,
    handleSelectedMarkerData,
    handleMarkerClickMapMov
  } = handleEvt

  const statusTypeInfo = ingMap.getStatusInfo(status);

  const timeDiff = (endT: any) => {
    const targetTime = dayjs(endT);
    const currentTime = dayjs();
    
    const isFuture = targetTime.isAfter(currentTime);
    
    const diffInDays = Math.abs(targetTime.diff(currentTime, 'day'));
    const diffInHours = Math.abs(targetTime.diff(currentTime, 'hour') % 24);
    
    let result = '';
    
    if (diffInDays === 0 && diffInHours === 0) {
      result = '방금 전';
    } else {
      const parts: string[] = [];
      if (diffInDays > 0) parts.push(`${diffInDays}일`);
      if (diffInHours > 0) parts.push(`${diffInHours}시간`);
      
      result = parts.join(' ') + (isFuture ? ' 후' : ' 전');
    }
    
    return result;
  };

  const blockTypes = ['장애블락', '사고블락', '점검블락'];
  
  const filteredReservations = serviceDetailByCustomer?.nextReservations?.filter((item: any) => 
    blockTypes.some(blockType => item.customersMember.includes(blockType))
  ) || [];

  const sortedReservations = filteredReservations
    .filter((item: any) => dayjs(item.endTime).isAfter(dayjs()))
    .sort((a: any, b: any) => {
      const now = dayjs();
      const aTime = dayjs(a.endTime);
      const bTime = dayjs(b.endTime);
      
      const aDiff = aTime.diff(now);
      const bDiff = bTime.diff(now);
      
      return aDiff - bDiff;
    });

  const isEndTimePast = (endTime: string) => {
    return dayjs(endTime).isAfter(dayjs());
  };

  // 마우스 다운
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMouseDown(true);
    setDragStartPos({ x: e.clientX, y: e.clientY });
    setIsDragging(false);
  };

  // 전역 마우스 무브
  const handleGlobalMouseMove = useCallback((e: MouseEvent) => {
    if (!isMouseDown) return;
    
    const deltaX = Math.abs(e.clientX - dragStartPos.x);
    const deltaY = Math.abs(e.clientY - dragStartPos.y);
    
    if (deltaX > 5 || deltaY > 5) {
      setIsDragging(true);
    }
  }, [isMouseDown, dragStartPos]);

  // 전역 마우스 업
  const handleGlobalMouseUp = useCallback(() => {
    if (isMouseDown && !isDragging) {
      
      // 진짜 클릭일 때만 실행
      handleSelectedMarkerData(data);
      handleMarkerClickMapMov(location?.latitude, location?.longitude, id, 4)
    }
    
    setIsMouseDown(false);
    setIsDragging(false);
    setDragStartPos({ x: 0, y: 0 });
  }, [isMouseDown, isDragging, handleSelectedMarkerData, data]);

  // 전역 이벤트 등록
  useEffect(() => {
    if (isMouseDown) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleGlobalMouseMove);
        document.removeEventListener('mouseup', handleGlobalMouseUp);
      };
    }
  }, [isMouseDown, handleGlobalMouseMove, handleGlobalMouseUp]);

  // 탁송신청 핸들러 - 드래그 체크 추가
  const handleTransportRequestClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    
    if (isDragging) {
      return;
    }
    
    handleTransportRequest();
  };

  // 버튼 영역 마우스 다운 핸들러 - 마커 클릭 이벤트 방지
  const handleButtonMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
  };

  return (
    <>
        <div 
          className={clsx(
            'relative bg-[#fff] shadow-custom rounded-2xl select-none [&+&]:border-t [&+&]:border-solid [&+&]:border-t-gray-20 cursor-pointer hover:bg-coolgray-10',
            isSelectMarker && 'before:content-[""] before:rounded-2xl before:absolute before:border-4 before:border-solid before:border-blue-60 before:w-full before:h-full',
          )}
          onMouseDown={handleMouseDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className=''>
            {/* 바디 */}
            <div className='flex flex-col gap-3 p-3'>
              <div>
                <div>
                  <div className='flex items-center justify-between'>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center p-1 bg-primary-dark rounded-full">
                        <CarFront size={20} color="#fff" />
                      </div>
                      <p className="text-body-lg-strong font-extrabold">{customersCar.carNumber}</p>
                    </div>
                    <div className="flex items-center">
                      <MarkerLabel 
                        txt={statusTypeInfo.text}
                        theme={statusTypeInfo.theme}
                      />
                    </div>
                  </div>
                </div>
                <div className='flex gap-2 mt-2'>
                  <MarkerLabel
                    txt={`카랑 ${id}`}
                    theme='purple'
                  />
                  <MarkerLabel
                    txt={`${customer.name} ${customerOrderNumber}`}
                    theme='geekBlue'
                  />
                  <MarkerLabel
                    txt={orderCategory.name}
                    theme='primary'
                  />
                </div>
              </div>
            </div>
          </div>
          {
            isBtns !== false && (
              <div 
                className={clsx("border-solid border-t border-t-gray-20 flex text-body-sm-strong h-[40px]")}
                onMouseDown={handleButtonMouseDown}
              >
                {(status === 'REGIST' || status === 'ASSIGN') && (
                  <button 
                    className="flex-1 p-2 text-primary-main" 
                    onClick={handleTransportRequestClick}
                    onMouseDown={handleButtonMouseDown}
                  >
                    배정
                  </button>
                )}
                <button 
                  className="relative flex-1 p-2 before:content-[''] before:inline-block before:absolute before:left-[0px] before:w-[1px] before:h-[20px] before:bg-gray-20"
                  onMouseDown={handleButtonMouseDown}
                >
                  탁송요청
                </button>
              </div>
            )
          }

        </div>
      
    </>
  )
}

export default OrdersMarkerContent