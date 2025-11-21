import { X, MapPin, Navigation, Locate, LocateFixed, FlagOff, Wrench, SlidersHorizontal, CarFront } from 'lucide-react';
import { useMemo, useState, forwardRef } from 'react';
import WorkshopMarkerContent from '@/components/common/marker/detail/WorkshopMarkerContent';
import OrdersMarkerContent from '@/components/common/marker/detail/OrdersMarkerContent';
import clsx from 'clsx';
import OrdersMarkerMinify from '@/components/common/marker/OrdersMarkerMinify';
import SearchPanel from './SearchPanel';
import WorkshopMarker from '@/components/common/marker/WorkshopMarker';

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
  orders: any[];
  workshops: Workshop[];
  selectedOrderData?: any;
  hoveredWorkshopId?: number;
  hoveredOrderId?: number;
  onWorkshopSelect: (workshop: Workshop) => void;
  onOrderSelect?: (order: any) => void;
  onClose: () => void;
  handleEvt?: any;
  onOpenFilter?: () => void;
  onWorkshopHover?: (workshopId: number | null) => void;
  onOrderHover?: (orderId: number | null) => void;
  transportRequestMode?: boolean;
  onSearch?: (lat: number, lng: number) => void;
  onCarSearch?: (carNumber: string, fromURL?: boolean) => void;
  searchPanelRef?: any;
  activeTab?: 'orders' | 'workshops'; 
  onTabChange?: (tab: 'orders' | 'workshops') => void; 
}

const LeftMarkerList = forwardRef<any, LeftMarkerListProps>(({ 
  orders = [],
  workshops = [], 
  selectedOrderData,
  hoveredWorkshopId,
  hoveredOrderId,
  onWorkshopSelect,
  onOrderSelect,
  onClose,
  handleEvt,
  onOpenFilter,
  onWorkshopHover,
  onOrderHover,
  transportRequestMode = false,
  onSearch,
  onCarSearch,
  searchPanelRef,
  activeTab: externalActiveTab = 'orders', 
  onTabChange 
}, ref) => {
  const { handleMarkerClickMapMov, handleTransportRequest } = handleEvt || {};
  const activeTab = externalActiveTab;
  
  const displayOrders = useMemo(() => {
    if (transportRequestMode) return [];
    return [...orders].sort((a, b) => b.id - a.id);
  }, [orders, transportRequestMode]);

  const displayWorkshops = useMemo(() => {
    return [...workshops].sort((a, b) => b.id - a.id);
  }, [workshops]);
  
  return (
    <div className="flex flex-col h-[calc(100%-68px)] bg-[#ddd] relative">
      {/* Header - 고정 */}
      <div className="flex-shrink-0 flex flex-col border-b border-gray-20 bg-[#fff] z-10">
        <div className='w-full'>
          {/* SearchPanel - 일반 모드일 때만 표시 */}
          {!transportRequestMode && (
            <div className="p-3 pb-2">
              <SearchPanel 
                ref={searchPanelRef}
                onSearch={onSearch}
                onCarSearch={onCarSearch}
              />
            </div>
          )}

          {/* 배정 모드일 때 표시 */}
          {transportRequestMode && selectedOrderData && (
            <div className='flex items-center justify-between w-full bg-[#444] pl-4 pr-2 py-2'>
              <p className="text-body-sm-strong text-[#fff]">
                <span className='text-yellow-30 font-extrabold'>{selectedOrderData.customersCar?.carNumber}</span>를 배정할 정비소 선택
              </p>
              <div className='flex items-center'>
                <button
                  className="inline-flex items-center px-2 bg-[#eee] h-[20px] text-body-xs-strong rounded-lg gap-0.5"
                  onClick={() => handleMarkerClickMapMov?.(selectedOrderData.location?.latitude, selectedOrderData.location?.longitude, selectedOrderData.id, 4)}
                >
                  <LocateFixed size={12} color={'#444'} strokeWidth={2} />
                  위치로가기
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Content - 스크롤 영역 */}


      {/* 탭 버튼 - 배정 모드가 아닐 때만 표시 */}
      {!transportRequestMode && (
        <div className="flex px-4 pt-4 pb-3 gap-2">
          <button
            className={clsx(
              'flex flex-1 py-2 rounded-lg text-body-sm-strong transition-colors items-center justify-center',
              activeTab === 'orders' 
                ? 'bg-primary-dark text-[#fff] font-extrabold' 
                : 'bg-[#fff] text-gray-60'
            )}
            onClick={() => onTabChange?.('orders')} 
          >
            <CarFront size={16} className="inline mr-1" />
            오더 {displayOrders.length}
          </button>
          <button
            className={clsx(
              'flex flex-1 py-2 rounded-lg text-body-sm-strong transition-colors items-center justify-center',
              activeTab === 'workshops' 
                ? 'bg-green-60 text-[#fff] font-extrabold' 
                : 'bg-[#fff] text-gray-60'
            )}
            onClick={() => onTabChange?.('workshops')} 
          >
            <Wrench size={16} className="inline mr-1" />
            정비소 {displayWorkshops.length}
          </button>
        </div>
      )}



      <div 
        className={clsx(
          "flex-1 overflow-y-auto bg-[#ddd] p-3",
          "thin-scrollbar"
        )}
        style={{
          scrollBehavior: 'smooth',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {/* 일반 모드: 오더만 표시 */}
        {!transportRequestMode && activeTab === 'orders' && (
          <>
            {displayOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-coolgray-40">
                <CarFront size={70} strokeWidth={1} />
                <p className="mt-6 text-body-lg-strong">화면에 보이는 오더가 없습니다</p>
                <p className="mt-1 text-body-sm-strong">* 지도를 이동하거나 확대해보세요</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <p className="pl-1 text-body-sm-regular">
                    오더 <span className="font-extrabold text-primary-dark">{displayOrders.length}</span>개
                  </p>
                </div>
                {displayOrders.map((order: any) => (
                  <div 
                    key={order.id}
                    onMouseEnter={() => onOrderHover?.(order.id)}
                    onMouseLeave={() => onOrderHover?.(null)}
                    className={clsx(
                      'cursor-pointer transition-all',
                    )}
                  >
                    <OrdersMarkerMinify
                      data={order}
                      isMapMarker={false}
                      active={hoveredOrderId === order.id}
                      handleEvt={{
                        ...handleEvt,
                        handleTransportRequest: () => handleTransportRequest?.(order)
                      }}
                      isBtns={false}
                    />
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* 배정 모드: 정비소만 표시 */}
        {!transportRequestMode && activeTab === 'workshops' && (
          <>
            {displayWorkshops.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-coolgray-40">
                <FlagOff size={70} strokeWidth={1} />
                <p className="mt-6 text-body-lg-strong">화면에 보이는 정비소가 없습니다</p>
                <p className="mt-1 text-body-sm-strong">* 지도를 이동하거나 확대해보세요</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <p className="pl-1 text-body-sm-regular">
                    정비소 <span className="font-extrabold text-green-60">{displayWorkshops.length}</span>개
                  </p>
                </div>
                {displayWorkshops.map((workshop: any) => (
                  <div 
                    key={workshop.id} 
                    className="relative"
                    onMouseEnter={() => onWorkshopHover?.(workshop.id)}
                    onMouseLeave={() => onWorkshopHover?.(null)}
                  >
                    <WorkshopMarker
                      data={workshop}
                      isSelectable={transportRequestMode}
                      selectState={workshop.id === hoveredWorkshopId} 
                      onSelect={onWorkshopSelect}
                      handleEvt={handleEvt}
                      orderSelectMarkerData={selectedOrderData}
                      type={"leftListType"}
                      isMapMarker={false}
                    />
                    
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
});

LeftMarkerList.displayName = 'LeftMarkerList';

export default LeftMarkerList;