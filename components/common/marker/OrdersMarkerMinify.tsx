// OrdersMarkerMinify.tsx
import { CustomOverlayMap } from "react-kakao-maps-sdk"
import { MarkerLabel } from "../label"
import ButtonMarkerUtilMore from "../button/ButtonMarkerUtilMore"
import { CarFront, Check, LockKeyhole, Scaling, Send } from "lucide-react"
import DotMarker from "./DotMarker"

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/ko';
import { useState, useCallback, useEffect } from "react";
import { format } from '@/util/format';
import { ingMap } from "@/util/ingmap/util"
import MarkerTail from "./MarkerTail"
import clsx from "clsx"

dayjs.extend(relativeTime);
dayjs.locale('ko');

const OrdersMarkerMinify = ({
  data, 
  selectState, 
  handleEvt, 
  isBtns, 
  isHovered: externalIsHovered,
  active, 
  className, 
  transportRequestMode, 
  isFilterDistanceCalcMode,
  isMapMarker = true
}: any) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 });
  const [internalIsHovered, setInternalIsHovered] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const isHovered = externalIsHovered || internalIsHovered;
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
      // 지도 마커가 아닐 때는 항상 클릭 동작 허용
      if (!isMapMarker) {
        handleSelectedMarkerData(data);
        handleMarkerClickMapMov(location?.latitude, location?.longitude, id, 4)
      } 
      // 지도 마커일 때는 기존 로직 유지
      else if (isBtns !== false && !isFilterDistanceCalcMode) {
        handleSelectedMarkerData(data);
      }
    }
    
    setIsMouseDown(false);
    setIsDragging(false);
    setDragStartPos({ x: 0, y: 0 });
  }, [isMouseDown, isDragging, handleSelectedMarkerData, data, isBtns, isFilterDistanceCalcMode, isMapMarker]);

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

  const markerContent = (
    <div 
      className={clsx(
        '',
        ` border-solid  border-t-none`,
        isBtns && 'cursor-pointer',
        (!transportRequestMode && isMapMarker && isSelectMarker) ? `border-[${statusTypeInfo.bgRgb}] border-[3px] shadow-coolgray-80 shadow-custom-2` : 'border border-coolgray-30',
        transportRequestMode && `!border-[${statusTypeInfo.bgRgb}] border-[4px]`,
        className,
        isFilterDistanceCalcMode && 'opacity-80 !cursor-default',
        isMapMarker && 'absolute min-w-[262px] max-w-[500px] bg-[#fff] shadow-custom rounded-xl select-none rounded-t-none',
        !isMapMarker && 'relative bg-[#fff] rounded-md',
        (isMapMarker && isHovered) && !isSelectMarker && `border-[3px] shadow-gray-90 shadow-custom-2 border-coolgray-100`,
        !isMapMarker && isHovered && `border-coolgray-90`
        // isMapMarker && isHovered && `border-[${statusTypeInfo.bgRgb}]`
      )}
      style={isMapMarker ? {
        "transform": "translate(calc(-50%), calc(-100% - 10px)"
      } : undefined}
      onMouseDown={handleMouseDown}
      onMouseEnter={() => setInternalIsHovered(true)} // 내부 상태 업데이트
      onMouseLeave={() => setInternalIsHovered(false)} // 내부 상태 업데이트
    >
      <div className={clsx(
        isMapMarker && `border-[${statusTypeInfo.bgRgb}] border-t-8 border-solid`,
        !isMapMarker && ``
      )}>
        {/* 바디 */}
        <div className='flex flex-col gap-3 p-3'>
          <div>
            <div>
              <div className='flex items-center justify-between'>
                <div className="flex items-center gap-2">
                  <div className={clsx(
                    "flex items-center p-1 rounded-full",
                    statusTypeInfo.bg
                  )}>
                    <CarFront size={25} color="#fff" />
                  </div>
                  <p className="text-heading-xs-strong font-extrabold">{customersCar.carNumber}</p>
                </div>
                <div className="flex items-center">
                  <MarkerLabel 
                    txt={statusTypeInfo.text}
                    theme={statusTypeInfo.theme}
                  />
                </div>
              </div>
            </div>
            <p className='text-body-sm-regular flex gap-2 items-end justify-between mt-1 mb-1'>
              <span className='text-body-sm-medium flex items-center gap-2'>zone<span>{customersCar.byCustomer?.zone?.currentZoneName}</span></span>{customersCar.byCustomer?.zoneToCarDistance ? format.formatDistance(customersCar.byCustomer?.zoneToCarDistance) : '-'}
            </p>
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
              <MarkerLabel
                txt={serviceDetailByCustomer?.status}
                theme={ingMap.getCustomerStatusInfo(serviceDetailByCustomer?.status)}
              />
            </div>
          </div>
        </div>
      </div>
      {
        isFilterDistanceCalcMode || isBtns !== false && (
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
              탁송요청<span className="text-body-xs-regular">(개발중)</span>
            </button>
          </div>
        )
      }
      {transportRequestMode && (
        <div className="absolute top-[-14px] left-[11px] rounded-lg px-2 py-1 bg-coolgray-90 text-[#fff] z-10 text-body-xs-strong font-extrabold">⭐️⭐️ 배정할 정비소를 선택해주세요</div>
      )}
      
      {isMapMarker && (
        <MarkerTail 
          borderColor={clsx(  
            transportRequestMode && statusTypeInfo.bgRgb,
            isSelectMarker ? statusTypeInfo.bgRgb : statusTypeInfo.bgRgb
          )}
          backgroundColor="#ffffff"
          size={12}
          shadowColor="rgba(0, 0, 0, 0.1)"
          shadowBlur={0}
          shadowOffsetX={3}
          shadowOffsetY={3}
          borderWidth={transportRequestMode || isSelectMarker ? 3 : 0}
        />
      )}
    </div>
  );

  if (!isMapMarker) {
    return markerContent;
  }

  return (
    <>
      <CustomOverlayMap
        position={{
          lat: location.latitude,
          lng: location.longitude,
        }}
        zIndex={isHovered || isSelectMarker || transportRequestMode ? 1001 : 14}
        key={location.latitude + location.longitude + 'OrdersMarker'}
      >
        {markerContent}
      </CustomOverlayMap>
    </>
  )
}

export default OrdersMarkerMinify