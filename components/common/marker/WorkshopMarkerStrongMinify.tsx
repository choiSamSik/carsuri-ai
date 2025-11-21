import { CustomOverlayMap } from "react-kakao-maps-sdk"
import { MarkerLabel } from "../label"
import clsx from "clsx"
import { useEffect, useState } from "react"
import DotMarker from "./DotMarker"
import { Wrench } from "lucide-react"
import MarkerTail from "./MarkerTail"
import { ingMap } from "@/util/ingmap/util"

const WorkshopMarkerStrongMinify = ({
  data,
  isSelectable = false,
  handleEvt,
  onSelect,
  isFilterDistanceCalcMode,
  isHovered: externalIsHovered = false,
}: any) => {
  const [isHovered, setIsHovered] = useState(false); // hover 상태 추가
  const { coordinate, name, operation, workshopType, phoneNumber, address, id } = data;
  const {handleMinifyMarkerClick} = handleEvt;
  const isHoveredState = externalIsHovered || isHovered;
  // operation에 따른 운영 상태
  const getOperationInfo = (isOperation: boolean) => {
    return {
      text: isOperation ? '운영중' : '미운영',
      theme: isOperation ? 'green' as const : 'red' as const
    };
  };

  const workshopTypeInfo = ingMap.getWorkshopTypeInfo(workshopType);
  const operationInfo = getOperationInfo(operation);

  const [isDragging, setIsDragging] = useState(false);
  const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 });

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

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // 이벤트 버블링 방지
    
    // 드래그 중이었다면 클릭 이벤트 무시
    if (isDragging) {
      return;
    } else {
      !isFilterDistanceCalcMode && handleMinifyMarkerClick(coordinate?.latitude, coordinate?.longitude, 4, 'workshops');
    }
    
    if (isSelectable && onSelect) {
      onSelect();
    }
  };

  return (
    <>
      <CustomOverlayMap
        position={{
          lat: coordinate?.latitude,
          lng: coordinate?.longitude
        }}
        zIndex={isHoveredState ? 1004 : 12} // hover 시 최상위로
        key={coordinate.latitude + coordinate.longitude + 'WorkShopMarker'}
      >
        <div 
          className={clsx(
            "border border-solid border-gray-20 rounded-lg shadow-custom absolute transition-all duration-200 bg-[#fff] select-none pointer-events-auto cursor-zoom-in",
            isSelectable && "cursor-pointer hover:shadow-lg hover:border-blue-400 hover:scale-105 hover:border-blue-60",
            isFilterDistanceCalcMode && 'opacity-80 !cursor-default',
            isHoveredState && `shadow-custom-2 shadow-coolgray-100`,
          )}
          style={{
            "transform": "translate(calc(-50%), calc(-100% - 10px)"
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}   // hover 시작
          onMouseLeave={() => setIsHovered(false)}  // hover 종료
          onClick={handleClick}
        >
          {isSelectable && (
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
          )}
          
          <div className="p-2">
            <div className={clsx(
              
            )}>
              <div className="flex justify-between items-center gap-4 text-[rgba(0,92,59,1)]">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-[20px] h-[20px] bg-[rgba(0,92,59,1)] rounded-full">
                    <Wrench size={16} color="#fff" />
                  </div>
                  <p className={clsx(
                    'font-extrabold text-body-sm-regular',
                    isSelectable && "text-blue-600"
                  )}>
                    {name}
                  </p>
                </div>
              </div>
                                            {/* <MarkerLabel 
                  txt={operationInfo.text}
                  theme={operationInfo.theme}
                />
                <MarkerLabel 
                  txt={workshopTypeInfo.text}
                  theme={workshopTypeInfo.theme}
                /> */}

              {/* 탁송신청 모드일 때 선택 안내 */}
              {isSelectable && (
                <div className="mt-2 text-xs text-blue-600 font-medium">
                  클릭하여 선택
                </div>
              )}
            </div>
          </div>

          <MarkerTail 
            borderColor={`rgba(224,224,224,1)`}
            backgroundColor="#ffffff"
            size={10}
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

export default WorkshopMarkerStrongMinify