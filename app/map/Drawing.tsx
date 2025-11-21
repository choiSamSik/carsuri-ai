// Drawing.tsx
import { DrawingManager } from "react-kakao-maps-sdk"
import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from "react"

interface DrawingProps {
  managerRef: any;
  ordersMarkerData: any[];
  workshopMarkerData: any[];
  setContainState: any;
  onMarkersExtracted?: (result: any) => void;
}

const Drawing = forwardRef(({ 
  managerRef, 
  ordersMarkerData, 
  workshopMarkerData, 
  setContainState, 
  onMarkersExtracted 
}: DrawingProps, ref) => {
  const [drawingManager, setDrawingManager] = useState<any>(null);
  const timeoutRef = useRef<any>(null);

  // Haversine 공식
  const getDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  };

  // 마커 추출 로직을 별도 함수로 분리
  const extractMarkers = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      if (!drawingManager) return;

      const data = drawingManager.getData();
      
      if (!data.circle || data.circle.length === 0) {
        setContainState(null);
        console.log('원 없음');
        drawingManager.select(window.kakao.maps.drawing.OverlayType.CIRCLE)
        return;
      }

      let allFilteredOrders: any[] = [];
      let allFilteredWorkshops: any[] = [];

      // 모든 원 순회
      data.circle.forEach((circle: any, index: number) => {
        const centerLat = circle.center.y;
        const centerLng = circle.center.x;
        const radius = circle.radius;

        console.log(`원 ${index + 1}: 중심(${centerLat}, ${centerLng}), 반경 ${radius}m`);

        // 각 원에서 필터링
        const filteredOrders = ordersMarkerData.filter((marker: any) => {
          const distance = getDistance(
            centerLat, 
            centerLng,
            marker.location.latitude,
            marker.location.longitude
          );
          return distance <= radius;
        });

        const filteredWorkshops = workshopMarkerData?.filter((marker: any) => {
          const distance = getDistance(
            centerLat,
            centerLng,
            marker.coordinate.latitude,
            marker.coordinate.longitude
          );
          return distance <= radius;
        }) || [];

        allFilteredOrders.push(...filteredOrders);
        allFilteredWorkshops.push(...filteredWorkshops);
      });

      // 중복 제거
      const uniqueOrders = Array.from(new Map(
        allFilteredOrders.map(item => [item.id, item])
      ).values());

      const uniqueWorkshops = Array.from(new Map(
        allFilteredWorkshops.map(item => [item.id, item])
      ).values());

      const result = {
        orders: uniqueOrders,
        workshops: uniqueWorkshops,
        totalCount: uniqueOrders.length + uniqueWorkshops.length
      };

      console.log(`전체 추출: 오더 ${result.orders.length}개, 워크샵 ${result.workshops.length}개 (${data.circle.length}개 원)`);
      setContainState(result);

      if (onMarkersExtracted) {
        onMarkersExtracted(result);
      }
    }, 100);
  };

  // 부모 컴포넌트에서 호출할 수 있도록 메서드 노출
  useImperativeHandle(ref, () => ({
    reExtractMarkers: extractMarkers
  }));

  useEffect(() => {
    if (!drawingManager) return;

    const handleDrawEnd = () => {
      console.log('원 그리기 완료!');
      const data = drawingManager.getData();
      data.circle?.forEach((circle: any) => {
        console.log(circle)
        if (circle.setZIndex) {
          circle.setZIndex(999);
        }
      });
      extractMarkers();
    };

    const handleStateChanged = () => {
      console.log('원 상태 변경됨!');
      extractMarkers();
    };

    kakao.maps.event.addListener(drawingManager, 'drawend', handleDrawEnd);
    kakao.maps.event.addListener(drawingManager, 'state_changed', handleStateChanged);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      kakao.maps.event.removeListener(drawingManager, 'drawend', handleDrawEnd);
      kakao.maps.event.removeListener(drawingManager, 'state_changed', handleStateChanged);
    };
  }, [drawingManager, ordersMarkerData, workshopMarkerData, onMarkersExtracted]);

  return (
    <DrawingManager
      ref={managerRef}
      drawingMode={["circle", "polygon", "rectangle"]}
      guideTooltip={["draw"]}
      circleOptions={{
        draggable: true,
        removable: true,
        editable: true,
        strokeColor: "#39f",
        fillColor: "#39f",
        fillOpacity: 0.3,
      }}
      polygonOptions={{
        draggable: true,
        removable: true,
        editable: true,
        strokeColor: "#39f",
        fillColor: "#39f",
        fillOpacity: 0.3,
      }}
      rectangleOptions={{
        draggable: true,
        removable: true,
        editable: true,
        strokeColor: "#39f",
        fillColor: "#39f",
        fillOpacity: 0.3,
      }}
      onCreate={(manager) => {
        setDrawingManager(manager);
      }}
    />    
  )
});

Drawing.displayName = 'Drawing';

export default Drawing;