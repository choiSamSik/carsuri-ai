import { CustomOverlayMap } from "react-kakao-maps-sdk"
import { MarkerLabel } from "../label"
import { Check, LockKeyhole, Send } from "lucide-react"
import DotMarker from "./DotMarker"

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/ko';
import { useState, useCallback, useEffect, useRef } from "react";
import OrderMarkerActionsButtons from "./OrderMarkerActionsButtons"
import MarkerTail from "./MarkerTail"
import { ingMap } from "@/util/ingmap/util"

dayjs.extend(relativeTime);
dayjs.locale('ko');

const OrdersMarker = ({data, handleEvt, mapRef}: any) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isMouseDown, setIsMouseDown] = useState(false);

  const {
    id,
    customerOrderNumber,
    customer,
    location, 
    customersCar,
    serviceDetailByCustomer,
    orderCategory
  } = data;

  const originalPosition = { lat: location.latitude, lng: location.longitude };
  const {getCustomerStatusInfo} = ingMap;

  // 드래그 시작
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsMouseDown(true);
    setDragStartPos({ x: e.clientX, y: e.clientY });
    setIsDragging(false);
  };

  // 드래그 중
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isMouseDown) return;
    
    e.preventDefault();
    const deltaX = e.clientX - dragStartPos.x;
    const deltaY = e.clientY - dragStartPos.y;
    
    // 5픽셀 이상 움직이면 드래그 시작
    if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
      setIsDragging(true);
      setDragOffset({ x: deltaX, y: deltaY });
    }
  }, [isMouseDown, dragStartPos]);

  // 드래그 종료
  const handleMouseUp = useCallback(() => {
    setIsMouseDown(false);
    setIsDragging(false);
    // dragOffset 유지해서 화살표 계속 표시
  }, []);

  // 전역 마우스 이벤트 등록
  useEffect(() => {
    if (isMouseDown) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isMouseDown, handleMouseMove, handleMouseUp]);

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

  return (
    <>
      {/* 화살표 - 드래그했을 때만 표시하고 계속 유지 */}
      {(dragOffset.x !== 0 || dragOffset.y !== 0) && (
        <CustomOverlayMap
          position={originalPosition}
          zIndex={10}
        >
          <svg
            width="2"
            height="2" 
            style={{
              position: 'absolute',
              top: '0px',
              left: '0px',
              pointerEvents: 'none',
              overflow: 'visible'
            }}
          >
            <defs>
              <marker id={`arrowhead-${id}`} markerWidth="8" markerHeight="6" 
                refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
              </marker>
            </defs>
            <line
              x1="0"
              y1="0"
              x2={dragOffset.x}
              y2={dragOffset.y}
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="8,4"
              markerEnd={`url(#arrowhead-${id})`}
            />
          </svg>
        </CustomOverlayMap>
      )}

      <CustomOverlayMap
        position={originalPosition}
        zIndex={isDragging ? 999 : 12}
        key={location.latitude + location.longitude + 'OrdersMarker'}
      >
        <div 
          className={`w-[348px] p-2 bg-[#fff] shadow-custom absolute select-none cursor-${isDragging ? 'grabbing' : 'grab'}`}
          style={{
            "transform": `translate(calc(-50% + 3px + ${dragOffset.x}px), calc(-100% - 16px + ${dragOffset.y}px))`,
            opacity: isDragging ? 0.8 : 1,
            transition: isDragging ? 'none' : 'all 0.2s ease'
          }}
          onMouseDown={handleMouseDown}
        >
          <div className={`border border-solid rounded-md ${isDragging ? 'border-red-400' : (dragOffset.x !== 0 || dragOffset.y !== 0) ? 'border-orange-400' : 'border-gray-20'}`}>
            <div className='flex justify-between items-center h-10 px-4 border-b border-solid border-gray-20'>
              <p className='text-body-md-medium'>{customersCar.byCustomer?.zone?.currentZoneName}</p>
              <div className="flex items-center">
                <MarkerLabel
                  txt={serviceDetailByCustomer?.status}
                  theme={getCustomerStatusInfo(serviceDetailByCustomer?.status)}
                />
              </div>
            </div>
            
            <div className='flex flex-col gap-3 p-4'>
              <div>
                <div>
                  <div className='flex justify-between'>
                    <p className="text-heading-xs-strong">{customersCar.carNumber}</p>
                    <p className="text-body-md-strong">{`${customersCar.byCustomer?.mileage.toLocaleString()}km`}</p>
                  </div>
                  <div className='flex justify-between text-body-sm-regular'>
                    <p>{customersCar.name}</p>
                    <p>Zone</p>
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
              
              <div>
                <ol className="max-h-64 overflow-y-auto"
                  onWheel={(e) => {
                    e.stopPropagation();
                  }}
                >
                  {
                    sortedReservations.map((item: any, index: number) => {
                      const _timeDiff = timeDiff(item.endTime);
                      
                      return (
                        <li className='relative min-h-[58px]' key={index + "servd"}>
                          <div className='flex gap-4'>
                            <p className='inline-flex items-center justify-center w-6 h-6 rounded-full border border-solid border-primary-main bg-primary-main text-[#fff] text-body-xs-regular'>
                              {index + 1}
                            </p>
                            <div>
                              <p className='text-body-sm-regular'>{item.customersMember}</p>
                              <p className='text-coolgray-50 text-body-xs-regular'>{item.endTime}({_timeDiff})</p>
                              <p className='text-body-xs-regular text-coolgray-60'>상태: {item.status}</p>
                            </div>
                          </div>
                          <div className='absolute top-[30px] left-[12px] w-[1px] h-[calc(100%-30px-22px)] min-h-[22px] bg-gray-20'></div>
                        </li>
                      )
                    })
                  }
                  
                  {sortedReservations.length === 0 && (
                    <li className='text-center py-4 text-coolgray-50 text-body-sm-regular'>
                      블락 예약이 없습니다.
                    </li>
                  )}
                </ol>
              </div>
              
              <p className='text-primary-main text-body-sm-regular break-all text-wrap'>
                CS : {serviceDetailByCustomer?.comments?.filter((item:any) => item.createdBy.includes('csk_'))[0]?.contents}
              </p>
            </div>
            
            {/*  */}
          </div>
          <MarkerTail 
            borderColor={isDragging ? "rgba(239, 68, 68, 1)" : (dragOffset.x !== 0 || dragOffset.y !== 0) ? "rgba(251, 146, 60, 1)" : "rgba(224,224,224,1)"}
            backgroundColor="#ffffff"
            size={11}
            shadowColor="rgba(0, 0, 0, 0.1)"
            shadowBlur={0}
            shadowOffsetX={3}
            shadowOffsetY={3}
          />
        </div>
      </CustomOverlayMap>
    </>
  )
}

export default OrdersMarker