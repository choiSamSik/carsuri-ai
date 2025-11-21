import React from 'react';
import Draggable from 'react-draggable';
import { Move, X } from 'lucide-react';
import WorkshopMarkerContent from '@/components/common/marker/detail/WorkshopMarkerContent';
import OrdersMarkerContent from '@/components/common/marker/detail/OrdersMarkerContent';

interface MarkerListPanelProps {
  // 오더 관련
  selectOrders?: any[];
  selectedMarkerId?: any;
  selectedMarkerData?: any;
  transportRequestMode?: boolean;
  
  // 정비소 관련
  selectWorkshops?: any[];
  selectedWorkShopMarkerData?: any;
  selectedOrderData?: any;
  
  // 이벤트 핸들러
  handleEvt?: any;
  handleTransportRequest?: (item: any) => void;
  
  // UI 제어
  onClose?: () => void;
}

const WindowSelectMarker: React.FC<MarkerListPanelProps> = ({
  selectOrders = [],
  selectedMarkerId,
  selectedMarkerData,
  transportRequestMode = false,
  selectWorkshops = [],
  selectedWorkShopMarkerData,
  selectedOrderData,
  handleEvt,
  handleTransportRequest,
  onClose,
}) => {
  const hasOrders = !transportRequestMode && selectOrders.length > 0;
  const hasWorkshops = selectWorkshops.length > 0;
  console.log('선택된 지역 갱신')
  // 아무 데이터도 없으면 렌더링하지 않음
  if (!hasOrders && !hasWorkshops) {
    return null;
  }

  return (
    <Draggable defaultPosition={{ x: 0, y: 0 }}>
      <div className='absolute right-[105px] top-[150px] z-[100] border-4 border-solid border-gray-50 shadow-custom w-[400px] rounded-lg bg-[#fff]'>
        {/* 헤더 */}
        <div className="h-[60px] flex items-center border-b border-solid border-b-gray-20 justify-between">
          <div className="flex items-center px-4">
            <p className="text-heading-xs-strong">선택된 지역안에 마커 수</p>
          </div>
          <div className="px-4 flex items-center gap-3">
            <div>
              <Move size={20} />
            </div>
            <button onClick={onClose}>
              <X />
            </button>
          </div>
        </div>

        {/* 콘텐츠 */}
        <div className='bg-[#fff]'>
          {/* 오더 목록 */}
          {hasOrders && (
            <div>
              <div className='flex px-3 py-2 border-b border-solid border-b-gray-30 bg-gray-15'>
                <p className='text-body-md-strong font-extrabold'>
                  📁 오더 {selectOrders.length}개
                </p>
              </div>

              <div className="flex flex-col gap-2 max-h-[450px] overflow-y-auto p-2 bg-coolgray-30">
                {selectOrders.map((item) => (
                  <div 
                    className='[&+&]:border-t [&+&]:border-solid [&+&]:border-t-gray-30' 
                    key={`ordersContent-${item.id}`}
                  >
                    <OrdersMarkerContent
                      data={item}
                      selectState={selectedMarkerId}
                      active={selectedMarkerData?.id === item.id}
                      handleEvt={{
                        ...handleEvt,
                        handleTransportRequest: () => handleTransportRequest?.(item)
                      }}
                      isBtns={false}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 정비소 목록 */}
          {hasWorkshops && (
            <div>
              <div className='flex px-3 py-2 border-b border-solid border-b-gray-30 bg-gray-15'>
                <p className='text-body-md-strong font-extrabold'>
                  📁 정비소 {selectWorkshops.length}개
                </p>
              </div>

              <div className="flex flex-col gap-2 max-h-[450px] overflow-y-auto p-2 bg-coolgray-30">
                {selectWorkshops.map((item) => (
                  <div 
                    className='[&+&]:border-t [&+&]:border-solid [&+&]:border-t-gray-30' 
                    key={`workshopContent-${item.id}`}
                  >
                    <WorkshopMarkerContent 
                      data={item}
                      isSelectable={transportRequestMode}
                      handleEvt={handleEvt}
                      selectState={selectedWorkShopMarkerData?.id === item.id}
                      orderSelectMarkerData={selectedOrderData}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Draggable>
  );
};

export default WindowSelectMarker;