import { CustomOverlayMap } from "react-kakao-maps-sdk"
import { MarkerLabel } from "../label"
import ButtonMarkerUtilMore from "../button/ButtonMarkerUtilMore"
import { CarFront, Check, LockKeyhole, Scaling, Send } from "lucide-react"
import DotMarker from "./DotMarker"

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/ko';
import { useState, useCallback, useEffect } from "react";
import { ingMap } from "@/util/ingmap/util"
import MarkerTail from "./MarkerTail"
import clsx from "clsx"

dayjs.extend(relativeTime);
dayjs.locale('ko');

const OrdersMarkerStrongMinify = ({
  data, 
  selectState, 
  handleEvt, 
  active, 
  isMapMarker = true,
  isHovered:externalIsHovered
}: any) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const finalIsHovered = externalIsHovered || isHovered;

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

  const {
    handleMinifyMarkerClick
  } = handleEvt;
  
  const isSelectMarker = active
  const statusTypeInfo = ingMap.getStatusInfo(status);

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
      handleMinifyMarkerClick(location.latitude, location.longitude, 4, 'orders');
    }
    
    setIsMouseDown(false);
    setIsDragging(false);
    setDragStartPos({ x: 0, y: 0 });
  }, [isMouseDown, isDragging, handleMinifyMarkerClick, location]);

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

  // isMapMarker가 false면 내용만 반환
  const markerContent = (
    <div 
      className={clsx(
        'shadow-custom rounded-xl select-none border border-solid cursor-zoom-in',
        statusTypeInfo.border,
        statusTypeInfo.bg,
        isSelectMarker && 'bounce-active',
        
        isMapMarker && 'absolute', // isMapMarker true일 때만 absolute
        finalIsHovered && 'shadow-custom-2 shadow-coolgray-100'
      )}
      style={isMapMarker ? {
        "transform": "translate(calc(-50%), calc(-100% - 10px)"
      } : undefined}
      onMouseDown={handleMouseDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={clsx('flex items-center justify-between gap-4',
        isMapMarker && 'p-2',
        !isMapMarker && 'p-2'
      )}>
        <div className="flex items-center gap-1">
          <div className={clsx("flex items-center rounded-full w-[25px] h-[25px]",
            statusTypeInfo.bg
          )}>
            <CarFront size={22} color="#fff" />
          </div>
          <p className="text-body-md-strong font-extrabold text-[#fff]">{customersCar.carNumber}</p>
        </div>
      </div>
      {isMapMarker && (
        <MarkerTail 
          borderColor={statusTypeInfo.bgRgb}
          backgroundColor={statusTypeInfo.bgRgb}
          size={10}
          shadowColor="rgba(0, 0, 0, 0.1)"
          shadowBlur={0}
          shadowOffsetX={3}
          shadowOffsetY={3}
          borderWidth={1}
        />
      )}
    </div>
  );

  if (!isMapMarker) {
    return (
      <>
        <style>
          {`
            @keyframes bounce-smooth {
              0%, 100% {
                transform: translateY(0);
              }
              50% {
                transform: translateY(-10px);
              }
            }
            
            .bounce-active {
              animation: bounce-smooth 0.8s ease-in-out infinite;
            }
          `}
        </style>
        {markerContent}
      </>
    );
  }
    
  return (
    <>
      <style>
        {`
          @keyframes bounce-smooth {
            0%, 100% {
              transform: translate(calc(-50%), calc(-100% - 10px)) translateY(0);
            }
            50% {
              transform: translate(calc(-50%), calc(-100% - 10px)) translateY(-10px);
            }
          }
          
          .bounce-active {
            animation: bounce-smooth 0.8s ease-in-out infinite;
          }
        `}
      </style>
      <CustomOverlayMap
        position={{
          lat: location.latitude,
          lng: location.longitude,
        }}
        zIndex={finalIsHovered || isSelectMarker ? 999 : 13}  // 여기 수정
        key={location.latitude + location.longitude + 'OrdersMarkerStrong'}
      >
        {markerContent}
      </CustomOverlayMap>
    </>
  )
}

export default OrdersMarkerStrongMinify