import { CustomOverlayMap, Polyline } from 'react-kakao-maps-sdk';


const isProduction = () => {
  if (typeof window === 'undefined') return false;
  
  const hostname = window.location.hostname;
  return !hostname.includes('localhost') && 
         !hostname.includes('127.0.0.1') && 
         !hostname.includes('smart-map-dev');
};

const getScaleRatio = (level : number) => {
  // 레벨 1 = 약 1:30,000
  // 레벨 2 = 약 1:50,000  
  // 레벨 3 = 약 1:100,000
  // ...
  const baseScale = 30000;
  return baseScale * Math.pow(2, level - 1);
};


const getStatusInfo = (status: string) => {
  switch (status) {
    case 'ASSIGN':
      return { text: '정비배정', theme: 'primary', bg:'bg-primary-dark', border:'border-blue-70', bgRgb: 'rgba(25,118,210,1)' as const };
    case 'CANCEL':
      return { text: '취소', theme: 'gray' as const };
    case 'COMPLETE':
      return { text: '정비완료', theme: 'green', bg:'bg-green-60', border:'border-green-70', bgRgb: 'rgba(25,128,56,1)' as const };
    case 'FINAL_CONFIRM':
      return { text: '최종확인', theme: 'purple', bg:'bg-purple-60', border:'border-purple-70', bgRgb: 'rgba(138,63,253,1)' as const };
    case 'REGIST':
      return { text: '오더등록', theme: 'strong-red', bg:'bg-red-60', border:'border-red-70', bgRgb: 'rgba(218,30,40,1)' as const };
    case 'START':
      return { text: '정비중', theme: 'orange' as const };
    case 'UNCHECKED':
      return { text: '미점검', theme: 'trans-black' as const };
    case 'WRITED_REPORT':
      return { text: '결과작성', theme: 'cyan', bg:'bg-yellow-50', border:'border-yellow-70', bgRgb:'rgba(0,114,195,1)' as const };
    default:
      return { text: status, theme: 'pink' as const };
  }
};

const getCustomerStatusInfo = (status: string) => {
  if (status?.includes('조치완료')) {
    return 'green' as const;
  }
  
  switch (status) {
    case '처리중':
      return 'orange' as const;
    case '점검대기':
      return 'yellow' as const;
    case '이관완료':
      return 'cyan' as const;
    case '신규접수':
      return 'primary' as const;
    case '조치불필요':
      return 'gray' as const;
    default:
      return 'geekBlue' as const;
  }
};

const getWorkshopTypeInfo = (type: string) => {
  switch (type) {
    case 'SERVICE_CENTER':
      return { text: '서비스센터', theme: 'primary' as const };
    case 'REPAIR_SHOP':
      return { text: '정비소', theme: 'geekBlue' as const };
    case 'DEALER':
      return { text: '딜러샵', theme: 'purple' as const };
    case 'QUICK_SERVICE':
      return { text: '퀵서비스', theme: 'orange' as const };
    case 'FIRST_CLASS_REPAIR_PLAN':
      return { text: '1급정비', theme: 'green' as const };
    case 'RENT_CAR':
      return { text: '렌터카', theme: 'cyan' as const };
    case 'OUTSOURCING':
      return { text: '아웃소싱', theme: 'yellow' as const };
    case 'TIRE_SHOP':
      return { text: '타이어샵', theme: 'gray' as const };
    case 'HANKOOK_TIRE':
      return { text: '한국타이어', theme: 'red' as const };
    case 'HANKOOK_TIRE_OUTSOURCING':
      return { text: '한국타이어(외주)', theme: 'red' as const };
    case 'MECHNIC_GROUP':
      return { text: '순회정비 그룹', theme: 'purple' as const };
    default:
      return { text: type, theme: 'pink' as const };
  }
};


// 마커가 화면 범위 내에 있는지 확인하는 유틸리티 함수 추가
const isMarkerInBounds = (lat: number, lng: number, bounds: any) => {
  if (!bounds) return true;
  
  const sw = bounds.getSouthWest();
  const ne = bounds.getNorthEast();
  
  return (
    lat >= sw.getLat() && 
    lat <= ne.getLat() && 
    lng >= sw.getLng() && 
    lng <= ne.getLng()
  );
};


// 더 정교한 버전: 줌 레벨에 따른 동적 배치
const calculateSpiderfiedMarkersWithLines = (markers: any[], tolerance: number = 0.0001) => {
  if (!markers || markers.length === 0) return { markers: [], lines: [] };

  const groups: any[][] = [];
  const processed = new Set();

  // 그룹핑
  markers.forEach((marker, index) => {
    if (processed.has(index)) return;

    const group = [marker];
    processed.add(index);

    markers.forEach((otherMarker, otherIndex) => {
      if (processed.has(otherIndex)) return;

      const latDiff = Math.abs(marker.coordinate.latitude - otherMarker.coordinate.latitude);
      const lngDiff = Math.abs(marker.coordinate.longitude - otherMarker.coordinate.longitude);

      if (latDiff < tolerance && lngDiff < tolerance) {
        group.push(otherMarker);
        processed.add(otherIndex);
      }
    });

    groups.push(group);
  });

  const resultMarkers: any[] = [];
  const resultLines: any[] = [];

  groups.forEach((group, groupIndex) => {
    if (group.length === 1) {
      // 겹치지 않는 마커는 그대로
      resultMarkers.push(group[0]);
    } else {
      // 원래 중심점 계산
      const centerLat = group.reduce((sum, marker) => sum + marker.coordinate.latitude, 0) / group.length;
      const centerLng = group.reduce((sum, marker) => sum + marker.coordinate.longitude, 0) / group.length;
      
      // 더 넓은 반지름 설정 (기존보다 2-3배 크게)
      const radius = Math.max(0.0008, 0.0005 * Math.sqrt(group.length));
      
      group.forEach((marker, index) => {
        if (index === 0) {
          // 첫 번째 마커는 중앙에 배치 (중심점 표시용)
          resultMarkers.push({
            ...marker,
            coordinate: { latitude: centerLat, longitude: centerLng },
            isGroupCenter: true,
            groupSize: group.length,
            originalData: marker
          });
        } else {
          // 나머지 마커들을 원형으로 더 넓게 배치
          const angle = (360 / (group.length - 1)) * (index - 1) * (Math.PI / 180);
          const newLat = centerLat + Math.cos(angle) * radius;
          const newLng = centerLng + Math.sin(angle) * radius;
          
          resultMarkers.push({
            ...marker,
            coordinate: {
              latitude: newLat,
              longitude: newLng
            },
            isGroupMember: true,
            originalCoordinate: { latitude: centerLat, longitude: centerLng },
            originalData: marker
          });

          // 중심점에서 펼쳐진 마커까지 연결선 생성
          resultLines.push({
            id: `line-${groupIndex}-${index}`,
            path: [
              { lat: centerLat, lng: centerLng },
              { lat: newLat, lng: newLng }
            ],
            strokeWeight: 2,
            strokeColor: '#666666',
            strokeOpacity: 0.6,
            strokeStyle: 'dashed'
          });
        }
      });
    }
  });

  return { markers: resultMarkers, lines: resultLines };
};



/**
 * 지도에 그려진 도형(원, 다각형, 사각형) 내부의 마커를 추출하는 유틸리티
 */

interface ExtractResult {
  orders: any[];
  workshops: any[];
  totalCount: number;
}

/**
 * 두 점 사이의 거리를 미터 단위로 계산 (Haversine Formula)
 */
const getDistance = (pos1: any, pos2: any): number => {
  const lat1 = pos1.lat
  const lng1 = pos1.lng
  const lat2 = pos2.lat
  const lng2 = pos2.lng

  const R = 6371000; // 지구 반경 (미터)
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng/2) * Math.sin(dLng/2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  
  return R * c;
};

/**
 * 점이 다각형 내부에 있는지 확인 (Ray Casting Algorithm)
 */
const isPointInPolygon = (point: any, path: any[]): boolean => {
  const x = point.getLng();
  const y = point.getLat();
  let inside = false;

  for (let i = 0, j = path.length - 1; i < path.length; j = i++) {
    const xi = path[i].getLng();
    const yi = path[i].getLat();
    const xj = path[j].getLng();
    const yj = path[j].getLat();

    const intersect = ((yi > y) !== (yj > y)) &&
                      (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
    
    if (intersect) inside = !inside;
  }

  return inside;
};

/**
 * 원 안에 포함된 마커들을 필터링
 */
export const getMarkersInCircle = (
  circle: any,
  ordersMarkerData: any[],
  workshopMarkerData: any[]
): ExtractResult => {
  const center = circle.getPosition();
  const radius = circle.getRadius();

  const filteredOrders = ordersMarkerData.filter((marker: any) => {
    const markerPosition = new window.kakao.maps.LatLng(
      marker.location.latitude,
      marker.location.longitude
    );
    
    const distance = getDistance(center, markerPosition);
    return distance <= radius;
  });

  const filteredWorkshops = workshopMarkerData?.filter((marker: any) => {
    const markerPosition = new window.kakao.maps.LatLng(
      marker.coordinate.latitude,
      marker.coordinate.longitude
    );
    
    const distance = getDistance(center, markerPosition);
    return distance <= radius;
  }) || [];

  return {
    orders: filteredOrders,
    workshops: filteredWorkshops,
    totalCount: filteredOrders.length + filteredWorkshops.length
  };
};

/**
 * 다각형 안에 포함된 마커들을 필터링
 */
export const getMarkersInPolygon = (
  polygon: any,
  ordersMarkerData: any[],
  workshopMarkerData: any[]
): ExtractResult => {
  const path = polygon.getPath();

  const filteredOrders = ordersMarkerData.filter((marker: any) => {
    const markerPosition = new window.kakao.maps.LatLng(
      marker.location.latitude,
      marker.location.longitude
    );
    
    return isPointInPolygon(markerPosition, path);
  });

  const filteredWorkshops = workshopMarkerData?.filter((marker: any) => {
    const markerPosition = new window.kakao.maps.LatLng(
      marker.coordinate.latitude,
      marker.coordinate.longitude
    );
    
    return isPointInPolygon(markerPosition, path);
  }) || [];

  return {
    orders: filteredOrders,
    workshops: filteredWorkshops,
    totalCount: filteredOrders.length + filteredWorkshops.length
  };
};

/**
 * 사각형 안에 포함된 마커들을 필터링
 */
export const getMarkersInRectangle = (
  rectangle: any,
  ordersMarkerData: any[],
  workshopMarkerData: any[]
): ExtractResult => {
  const bounds = rectangle.getBounds();

  const filteredOrders = ordersMarkerData.filter((marker: any) => {
    return bounds.contain(new window.kakao.maps.LatLng(
      marker.location.latitude,
      marker.location.longitude
    ));
  });

  const filteredWorkshops = workshopMarkerData?.filter((marker: any) => {
    return bounds.contain(new window.kakao.maps.LatLng(
      marker.coordinate.latitude,
      marker.coordinate.longitude
    ));
  }) || [];

  return {
    orders: filteredOrders,
    workshops: filteredWorkshops,
    totalCount: filteredOrders.length + filteredWorkshops.length
  };
};

/**
 * 타원 안에 포함된 마커들을 필터링
 */
export const getMarkersInEllipse = (
  ellipse: any,
  ordersMarkerData: any[],
  workshopMarkerData: any[]
): ExtractResult => {
  const bounds = ellipse.getBounds();

  const filteredOrders = ordersMarkerData.filter((marker: any) => {
    return bounds.contain(new window.kakao.maps.LatLng(
      marker.location.latitude,
      marker.location.longitude
    ));
  });

  const filteredWorkshops = workshopMarkerData?.filter((marker: any) => {
    return bounds.contain(new window.kakao.maps.LatLng(
      marker.coordinate.latitude,
      marker.coordinate.longitude
    ));
  }) || [];

  return {
    orders: filteredOrders,
    workshops: filteredWorkshops,
    totalCount: filteredOrders.length + filteredWorkshops.length
  };
};

/**
 * DrawingManager에서 그려진 모든 도형의 마커들을 추출
 */
export const extractAllMarkers = (
  drawingManager: any,
  ordersMarkerData: any[],
  workshopMarkerData: any[]
): ExtractResult => {
  if (!drawingManager) {
    console.error('DrawingManager가 없습니다.');
    return { orders: [], workshops: [], totalCount: 0 };
  }

  const data = drawingManager.getData();
  console.log('그려진 데이터:', data);

  let allOrders: any[] = [];
  let allWorkshops: any[] = [];

  // 원 처리
  if (data.circle && data.circle.length > 0) {
    data.circle.forEach((circle: any) => {
      const result = getMarkersInCircle(circle, ordersMarkerData, workshopMarkerData);
      allOrders.push(...result.orders);
      allWorkshops.push(...result.workshops);
    });
  }

  // 다각형 처리
  if (data.polygon && data.polygon.length > 0) {
    data.polygon.forEach((polygon: any) => {
      const result = getMarkersInPolygon(polygon, ordersMarkerData, workshopMarkerData);
      allOrders.push(...result.orders);
      allWorkshops.push(...result.workshops);
    });
  }

  // 사각형 처리
  if (data.rectangle && data.rectangle.length > 0) {
    data.rectangle.forEach((rectangle: any) => {
      const result = getMarkersInRectangle(rectangle, ordersMarkerData, workshopMarkerData);
      allOrders.push(...result.orders);
      allWorkshops.push(...result.workshops);
    });
  }

  // 타원 처리
  if (data.ellipse && data.ellipse.length > 0) {
    data.ellipse.forEach((ellipse: any) => {
      const result = getMarkersInEllipse(ellipse, ordersMarkerData, workshopMarkerData);
      allOrders.push(...result.orders);
      allWorkshops.push(...result.workshops);
    });
  }

  // 중복 제거
  const uniqueOrders = Array.from(new Map(
    allOrders.map(item => [item.id, item])
  ).values());

  const uniqueWorkshops = Array.from(new Map(
    allWorkshops.map(item => [item.id, item])
  ).values());

  const result = {
    orders: uniqueOrders,
    workshops: uniqueWorkshops,
    totalCount: uniqueOrders.length + uniqueWorkshops.length
  };

  console.log('필터링된 마커:', result);
  console.log(`총 ${result.totalCount}개 마커 발견 (오더: ${result.orders.length}, 워크샵: ${result.workshops.length})`);

  return result;
};

/**
 * 결과를 CSV 형식으로 변환
 */
export const exportToCSV = (result: ExtractResult): string => {
  let csv = 'Type,ID,Name,Latitude,Longitude\n';

  result.orders.forEach((order: any) => {
    csv += `Order,${order.id},${order.customersCar?.carNumber || 'N/A'},${order.location.latitude},${order.location.longitude}\n`;
  });

  result.workshops.forEach((workshop: any) => {
    csv += `Workshop,${workshop.id},${workshop.name},${workshop.coordinate.latitude},${workshop.coordinate.longitude}\n`;
  });

  return csv;
};

/**
 * CSV 다운로드
 */
export const downloadCSV = (result: ExtractResult, filename: string = 'markers.csv'): void => {
  const csv = exportToCSV(result);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * 지도의 현재 화면에 보이는 마커만 필터링
 */
const getVisibleMarkersInMap = (map: any, markers: any[], coordKey: 'location' | 'coordinate' = 'location') => {
  if (!map || !markers) return [];
  
  const bounds = map.getBounds();
  
  return markers.filter((marker: any) => {
    const coord = marker[coordKey];
    if (!coord) return false;
    
    const position = new window.kakao.maps.LatLng(
      coord.latitude,
      coord.longitude
    );
    
    return bounds.contain(position);
  });
};


const convertCoordToAddress = (
  geocoder: kakao.maps.services.Geocoder,
  lat: number,
  lng: number
): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (!geocoder) {
      reject('Geocoder not initialized');
      return;
    }

    geocoder.coord2Address(lng, lat, (result: any, status: any) => {
      if (status === window.kakao.maps.services.Status.OK) {
        resolve(result[0].address.address_name);
      } else {
        reject('Address not found');
      }
    });
  });
};

export const ingMap = {
  getScaleRatio,
  getStatusInfo,
  getCustomerStatusInfo,
  getWorkshopTypeInfo,
  isMarkerInBounds,
  calculateSpiderfiedMarkersWithLines,
  getMarkersInCircle,
  getDistance,
  getVisibleMarkersInMap,
  convertCoordToAddress,
  isProduction
}