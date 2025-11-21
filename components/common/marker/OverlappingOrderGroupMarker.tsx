// OverlappingOrderGroup.tsx
import { CustomOverlayMap } from "react-kakao-maps-sdk";
import OrdersMarkerStrongMinify from "@/components/common/marker/OrdersMarkerStrongMinify";
import { useMemo, useState, useCallback } from "react";

interface OverlappingOrderGroupMarkerProps {
  group: {
    position: { lat: number; lng: number };
    count: number;
    markers: any[];
  };
  index: number;
  hoveredOverlapMarkerId: number | null;
  setHoveredOverlapMarkerId: (id: number | null) => void;
  selectedMarkerId: number | null;
  handleEvt: any;
  handleTransportRequest: (marker: any) => void;
  isFilterDistanceCalc: boolean;
}

const OverlappingOrderGroupMarker = ({
  group,
  index,
  hoveredOverlapMarkerId,
  setHoveredOverlapMarkerId,
  selectedMarkerId,
  handleEvt,
  handleTransportRequest,
  isFilterDistanceCalc
}: OverlappingOrderGroupMarkerProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 });

  const displayOrders = useMemo(() => {
    return [...group.markers].sort((a, b) => b.id - a.id);
  }, [group]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setDragStartPos({ x: e.clientX, y: e.clientY });
    setIsDragging(false);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const deltaX = Math.abs(e.clientX - dragStartPos.x);
    const deltaY = Math.abs(e.clientY - dragStartPos.y);
    
    // 5픽셀 이상 움직이면 드래그로 간주
    if (deltaX > 5 || deltaY > 5) {
      setIsDragging(true);
    }
  }, [dragStartPos]);

  const handleMouseUp = useCallback((marker: any) => {
    // 드래그 중이었다면 클릭 이벤트 무시
    if (isDragging) {
      setIsDragging(false);
      return;
    }
    
    handleEvt.handleSelectedMarkerData(marker);
  }, [isDragging, handleEvt]);

  return (
    <CustomOverlayMap 
      key={`order-overlap-${index}`}
      position={group.position}
      xAnchor={0.5}
      yAnchor={0.5}
      zIndex={15}
    >
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col justify-center items-center">
        <div 
          className="bg-coolgray-90 text-[#fff] rounded-lg px-3 py-2 shadow-lg border-2 border-white"
        >
          <div className="text-body-xs-strong whitespace-nowrap mb-2">
            ⚠️ 마커 {group.count}개가 겹쳐요!
          </div>
          
          <div className="flex flex-col gap-1">
            {displayOrders.map((marker: any, idx: number) => (
              <div
                key={`overlap-marker-${marker.id}-${idx}`}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => {
                  setHoveredOverlapMarkerId(marker.id);
                }}
                onMouseLeave={() => setHoveredOverlapMarkerId(null)}
                onMouseUp={() => handleMouseUp(marker)}
              >
                <OrdersMarkerStrongMinify
                  isMapMarker={false}
                  data={marker}
                  selectState={selectedMarkerId}
                  handleEvt={{
                    ...handleEvt,
                    handleTransportRequest: () => handleTransportRequest(marker)
                  }}
                  isFilterDistanceCalcMode={isFilterDistanceCalc}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </CustomOverlayMap>
  );
};

export default OverlappingOrderGroupMarker;