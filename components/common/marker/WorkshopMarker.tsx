import { CustomOverlayMap, Roadview } from "react-kakao-maps-sdk"
import { MarkerLabel } from "../label"
import clsx from "clsx"
import { useEffect, useState } from "react"
import DotMarker from "./DotMarker"
import { Wrench } from "lucide-react"
import MarkerTail from "./MarkerTail"
import { ingMap } from "@/util/ingmap/util"
import { format } from "@/util"

const WorkshopMarker = ({
  data,
  isSelectable = false,
  selectState,
  onSelect,
  handleEvt,
  orderSelectMarkerData,
  isFilterDistanceCalcMode,
  isSimplified = false,
  onHoverChange,
  isHovered: externalIsHovered = false,
  isMapMarker = true, 
}: any) => {
  const [internalIsHovered, setInternalIsHovered] = useState(false);
  const { coordinate, name, operation, workshopType, phoneNumber, address, id } = data;
  
  const isHoveredState = externalIsHovered || internalIsHovered;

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

  const dotDistance = ingMap.getDistance(
    {lat : orderSelectMarkerData?.location.latitude, lng : orderSelectMarkerData?.location.longitude},
    {lat : coordinate.latitude, lng : coordinate.longitude}
  )

  const distanceCal = format.formatDistance(dotDistance);

  const formatAddress = (address: string) => {
    return address
      .replace(/^[^\s]+\s/, '')
      .replace(/\s*\([^)]*\)$/g, '');
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setDragStartPos({ x: e.clientX, y: e.clientY });
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const deltaX = Math.abs(e.clientX - dragStartPos.x);
    const deltaY = Math.abs(e.clientY - dragStartPos.y);
    
    if (deltaX > 5 || deltaY > 5) {
      setIsDragging(true);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (isDragging) {
      return;
    }
    
    if (isSelectable && onSelect) {
      onSelect(data);
    } else {
      if(handleEvt){
        !isFilterDistanceCalcMode && handleEvt.handleWorkShopBaseSelect(data);
      }
    }

    if(!isMapMarker){
      handleEvt.handleWorkShopBaseSelect(data);
      handleEvt.handleMarkerClickMapMov(coordinate?.latitude, coordinate?.longitude, id, 4);
    }
  };

  // 마커 컨텐츠를 별도 변수로 분리
  const markerContent = (
    <div 
      className={clsx(
        "border border-solid border-gray-20 rounded-lg shadow-custom transition-all duration-100 bg-[#fff] select-none pointer-events-auto",
        isSelectable && "cursor-pointer hover:border-blue-400 hover:scale-105 hover:border-green-80 hover:shadow-xl hover:shadow-opacity-black-20 hover:border-[3px]",
        selectState && "border-[rgba(0,92,59,1)]",
        isSelectable && isHoveredState && "!border-[rgba(0,92,59,1)] !border-[3px] scale-105 shadow-xl",
        isFilterDistanceCalcMode && 'opacity-80 !cursor-default',
        isMapMarker && 'absolute', // 지도 마커일 때만 absolute
        !isMapMarker && 'relative cursor-pointer', // 리스트일 때는 relative
        !isMapMarker && isHoveredState && `border-coolgray-90`,
        (isMapMarker && isHoveredState) && `border-[3px] shadow-gray-90 shadow-custom-2 border-green-40`,        
        
      )}
      style={isMapMarker ? {
        "transform": "translate(calc(-50%), calc(-100% - 10px)"
      } : undefined} // 지도 마커일 때만 transform
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        setInternalIsHovered(true);
        onHoverChange?.(true); 
      }}
      onMouseLeave={() => {
        setInternalIsHovered(false);
        onHoverChange?.(false); 
      }}
      onClick={handleClick}
    >
      {isSelectable && (
        <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
      )}

      <div className="absolute top-[-10px] left-[10px] flex gap-1">
        {isMapMarker && address.upmeandong && 
          <p className="rounded-lg text-body-xs-regular text-[11px] px-[4px] bg-[rgba(0,92,59,1)] text-[#fff]">
            {
              isSimplified && isHoveredState && formatAddress(address.road)
            }
            {!(isSimplified && isHoveredState) && address.upmeandong}
          </p>
        }
        {
          isSimplified && (
            <p className="rounded-lg text-body-xs-regular text-[11px] px-[6px] bg-[#444] text-[#fff]">{distanceCal}</p>
          )
        }
      </div>
      
      <div className={clsx("p-3 pt-3", address.upmeandong && 'pt-[14px]')}>
        <div>
          <div className="flex justify-between items-center gap-4 mb-2 text-[rgba(0,92,59,1)]">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-[24px] h-[24px] bg-[rgba(0,92,59,1)] rounded-full">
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
          
          {((!isSimplified) || (isSimplified && selectState)) && (
            <div className="border border-solid border-gray-20 p-2 mb-3">
              {phoneNumber && (
                <div className="text-body-sm-regular">
                  {format.allTypePhoneNum(phoneNumber)}
                </div>
              )}
              {address && (
                <div className="text-body-sm-regular">
                  <p>{address.road}</p>
                </div>
              )}
            </div>
          )}
        
          <div className="flex gap-2">
            <MarkerLabel 
              txt={operationInfo.text}
              theme={operationInfo.theme}
            />
            <MarkerLabel 
              txt={workshopTypeInfo.text}
              theme={workshopTypeInfo.theme}
            />
          </div>

          {!isSimplified && isSelectable && (
            <div className="mt-2 text-xs text-blue-600 font-medium">
              <p className="text-body-sm-medium">
                <span className="text-primary-dark font-extrabold">{orderSelectMarkerData?.customersCar?.carNumber}</span>에서 부터의 거리 - 
                <span className="text-error font-extrabold">{distanceCal}</span>
              </p>
            </div>
          )}
        </div>
      </div>

      {isMapMarker && ( // 지도 마커일 때만 tail 표시
        <MarkerTail 
          borderColor={isSelectable && isHoveredState ? 'rgba(0,92,59,1)' : "rgba(224,224,224,1)"}
          backgroundColor="#ffffff"
          size={12}
          shadowColor="rgba(0, 0, 0, 0.1)"
          shadowBlur={0}
          shadowOffsetX={3}
          shadowOffsetY={3}
          borderWidth={isSelectable && isHoveredState ? 3 : 0}
        />
      )}
    </div>
  );

  // 지도 마커가 아니면 그냥 컨텐츠만 반환
  if (!isMapMarker) {
    return markerContent;
  }

  // 지도 마커면 CustomOverlayMap으로 감싸서 반환
  return (
    <CustomOverlayMap
      position={{
        lat: coordinate?.latitude,
        lng: coordinate?.longitude
      }}
      zIndex={
        (selectState && isHoveredState ? 1002 : 
          !selectState && isHoveredState ? 1003 : 11
        )
      }
      key={coordinate.latitude + coordinate.longitude + 'WorkShopMarker'}
    >
      {markerContent}
    </CustomOverlayMap>
  );
}

export default WorkshopMarker;