import { X, MapPin, Navigation, Locate, LocateFixed, FlagOff, Wrench, SlidersHorizontal } from 'lucide-react';
import { useMemo } from 'react';
import WorkshopMarkerContent from '@/components/common/marker/detail/WorkshopMarkerContent';
import clsx from 'clsx';

interface Workshop {
  id: number;
  name: string;
  workshopType: string;
  address: {
    jibun: string;
    road: string;
    upmeandong?: string;
  };
  coordinate: {
    latitude: number;
    longitude: number;
  };
  phoneNumber?: string;
  operation: boolean;
  distance?: number;
}

interface LeftMarkerListProps {
  workshops: Workshop[];
  selectedOrderData: any;
  hoveredWorkshopId: number;
  onWorkshopSelect: (workshop: Workshop) => void;
  onClose: () => void;
  handleEvt?: any;
  onOpenFilter?: () => void;
  onWorkshopHover?: (workshopId: number | null) => void;
}

const LeftMarkerList = ({ 
  workshops, 
  selectedOrderData,
  hoveredWorkshopId,
  onWorkshopSelect,
  onClose,
  handleEvt,
  onOpenFilter,
  onWorkshopHover
}: LeftMarkerListProps) => {
  const {handleMarkerClickMapMov} = handleEvt;
  console.log(hoveredWorkshopId);
  // 선택된 오더 위치 기준으로 거리 계산 및 정렬
  const sortedWorkshops = useMemo(() => {
    if (!selectedOrderData?.location) return workshops;

    const orderLat = selectedOrderData.location.latitude;
    const orderLng = selectedOrderData.location.longitude;

    // 거리 계산 함수 (Haversine formula)
    const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
      const R = 6371; // 지구 반지름 (km)
      const dLat = (lat2 - lat1) * Math.PI / 180;
      const dLng = (lng2 - lng1) * Math.PI / 180;
      const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLng/2) * Math.sin(dLng/2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
      return R * c; // km
    };

    // 거리 계산 후 정렬
    const workshopsWithDistance = workshops.map(workshop => ({
      ...workshop,
      distance: calculateDistance(
        orderLat,
        orderLng,
        workshop.coordinate.latitude,
        workshop.coordinate.longitude
      )
    }));

    return workshopsWithDistance.sort((a, b) => a.distance - b.distance);
  }, [workshops, selectedOrderData]);

  return (
    <div className="flex flex-col left-view-scroll-container h-full overflow-y-auto bg-[#ddd] relative">
      {/* Header */}
      <div className="sticky top-0 flex items-center justify-between border-b border-gray-20 bg-[#fff] z-10">
        <div className='w-full'>
          <h2 className="p-4 text-heading-sm-strong">화면에 보이는 정비소 목록</h2>
          <div className='flex items-center justify-between w-full bg-[#444] pl-4 pr-2'>
            <p className="text-body-sm-strong py-2 text-[#fff]">
              <span className='text-yellow-30 font-extrabold'>{selectedOrderData.customersCar?.carNumber}</span>를 배정할 정비소 선택
            </p>
            <div className='flex items-center'>
              <button
                className="inline-flex items-center px-2 bg-[#eee] h-[20px] text-body-xs-strong rounded-lg gap-0.5"
                onClick={() => handleMarkerClickMapMov(selectedOrderData.location?.latitude, selectedOrderData.location?.longitude, selectedOrderData.id, 4)}
              >
                <LocateFixed size={12} color={'#444'} strokeWidth={2} />
                위치로가기
              </button>
            </div>
          </div>
        </div>
        {/* <button 
          onClick={onClose}
          className="p-2 hover:bg-gray-10 rounded-lg transition-colors"
        >
          <X size={20} />
        </button> */}
      </div>

      {/* 선택된 차량 정보 */}
      {/* {selectedOrderData && (
        <div className="p-4 bg-blue-50 border-b border-blue-100">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <p className="text-body-sm-strong">배정 대상 차량</p>
          </div>
          <p className="text-body-sm-regular text-gray-70">
            {selectedOrderData.customersCar?.carNumber} | {selectedOrderData.customersCar?.name}
          </p>
          <p className="text-body-xs-regular text-gray-60 mt-1">
            {selectedOrderData.serviceDetailByCustomer?.localName}
          </p>
        </div>
      )} */}

      {/* Workshop List */}
      <div className={clsx("flex-1 p-3 ", sortedWorkshops.length === 0 && '')}>
        {sortedWorkshops.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-coolgray-40">
            <FlagOff size={70} strokeWidth={1} />
            <p className="mt-6 text-body-lg-strong">화면에 보이는 정비소가 없습니다</p>
            <p className="mt-1 text-body-sm-strong">* 지도를 이동하거나 확대해보세요</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <p className="pl-1 text-body-sm-regular">화면에 보이는 정비소 <span className="font-extrabold text-primary-dark">{sortedWorkshops?.length}</span>개<span className='text-body-xs-light'>(거리 가까운순)</span></p>
              <div>
                {/* <button 
                  className='flex gap-1 items-center bg-primary-dark text-body-xs-medium p-1 h-[20px] text-[#fff] rounded-lg'
                  onClick={onOpenFilter}
                >
                  <SlidersHorizontal size={10} strokeWidth={3} />
                  필터
                </button> */}
              </div>
            </div>
            {sortedWorkshops.map((workshop, index) => (
              <div 
                key={workshop.id} 
                className="relative"
                onMouseEnter={() => onWorkshopHover?.(workshop.id)}
                onMouseLeave={() => onWorkshopHover?.(null)}
              >
                {/* WorkshopMarkerContent 컴포넌트 사용 */}
                
                  <WorkshopMarkerContent
                    data={workshop}
                    isSelectable={true}
                    selectState={false || workshop.id === hoveredWorkshopId} 
                    onSelect={onWorkshopSelect}
                    handleEvt={handleEvt}
                    orderSelectMarkerData={selectedOrderData}
                    type={"leftListType"}
                  />
                
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LeftMarkerList;