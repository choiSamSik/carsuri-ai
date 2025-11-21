// hooks/useMapHandlers.ts
import { useCallback, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { APIS } from '@/app/api';
import { format } from '@/util';
import { ingMap } from '@/util/ingmap/util';
import modalConfirmStore from '@/store/modal-confirm.store';
import dayjs from 'dayjs';

interface UseMapHandlersProps {
  mapRef: React.MutableRefObject<kakao.maps.Map | null>;
  managerRef: React.MutableRefObject<any>;
  distanceCalcRef: React.MutableRefObject<any>;
  searchPanelRef: React.MutableRefObject<any>;
  geocoder: React.MutableRefObject<any>;
  
  // State setters
  setState: (state: any) => void;
  setSelectedMarkerData: (data: any) => void;
  setSelectedWorkShopMarkerData: (data: any) => void;
  setSelectedMarkerId: (id: number | null) => void;
  setTransportRequestMode: (mode: boolean) => void;
  setSelectedOrderId: (id: number | null) => void;
  setSelectedOrderData: (data: any) => void;
  setWindowFilterOpen: (open: boolean) => void;
  setSearchMarkerPosition: (pos: any) => void;
  setIsSearchMove: (move: boolean) => void;
  setOrdersMarkerData: (data: any) => void;
  setIsZooming: (zooming: boolean) => void;
  setPendingWorkshopId: (id: number | null) => void;
  setVisibleWorkshops: (workshops: any[]) => void;
  setIsFilterDistanceCalc: (calc: boolean) => void;
  setButtonSelectMarkerOpen: (open: boolean) => void;
  setIsFilterDrawingSelect: (select: boolean) => void;
  setFilterDrawingSelectsData: (data: any) => void;
  
  // State values
  searchMarkerPosition: any;
  isSearchMove: boolean;
  selectedMarkerData: any;
  ordersMarkerData: any[];
  workshopMarkerData: any;
  filterTacData: any;
  transportRequestMode: boolean;
  selectedOrderId: number | null;
  
  // Functions
  refreshAllMarkers: (lat: number, lng: number, includeOrders?: boolean, filterData?: any) => Promise<void>;
  getDistanceByLevel: (level: number) => number;
  getRepairTypes: (filterData?: any) => string[];
  refreshLeftViewData: () => Promise<void>;
  getVisibleWorkshopsExcludingLeftPanel: () => any[];
  getCurrentZoomLevel: () => number;
}

export const useMapHandlers = ({
  mapRef,
  managerRef,
  distanceCalcRef,
  searchPanelRef,
  geocoder,
  setState,
  setSelectedMarkerData,
  setSelectedWorkShopMarkerData,
  setSelectedMarkerId,
  setTransportRequestMode,
  setSelectedOrderId,
  setSelectedOrderData,
  setWindowFilterOpen,
  setSearchMarkerPosition,
  setIsSearchMove,
  setOrdersMarkerData,
  setIsZooming,
  setPendingWorkshopId,
  setVisibleWorkshops,
  setIsFilterDistanceCalc,
  setButtonSelectMarkerOpen,
  setIsFilterDrawingSelect,
  setFilterDrawingSelectsData,
  searchMarkerPosition,
  isSearchMove,
  selectedMarkerData,
  ordersMarkerData,
  workshopMarkerData,
  filterTacData,
  transportRequestMode,
  selectedOrderId,
  refreshAllMarkers,
  getDistanceByLevel,
  getRepairTypes,
  refreshLeftViewData,
  getVisibleWorkshopsExcludingLeftPanel,
  getCurrentZoomLevel,
}: UseMapHandlersProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showModal, closeModal } = modalConfirmStore();
  const targetPositionRef = useRef<{lat: number, lng: number} | null>(null);

  // ============================================
  // 지도 관련 핸들러
  // ============================================
  
  const moveMap = useCallback((lat: number, lng: number, smooth: boolean = true, zoomLevel?: number) => {
    if (mapRef.current) {
      if(zoomLevel && mapRef.current.getLevel() !== zoomLevel){
        setIsZooming(true);
        targetPositionRef.current = { lat, lng };
      }
      
      if(zoomLevel){
        mapRef.current.setLevel(zoomLevel);
      }
      
      setTimeout(() => {
        setState({
          center: { lat, lng },
          isPanto: smooth
        });
        
        setTimeout(() => {
          if (mapRef.current) {
            const moveLatLng = new window.kakao.maps.LatLng(lat, lng);
            mapRef.current.setCenter(moveLatLng);
          }
        }, smooth ? 300 : 50);
      }, 100);
    } else {
      setState({
        center: { lat, lng },
        isPanto: smooth
      });
    }
  }, [mapRef, setState, setIsZooming]);

  const handleMapIdle = useCallback((map: any) => {
    const center = map.getCenter();
    const targetLat = targetPositionRef.current?.lat || center.getLat();
    const targetLng = targetPositionRef.current?.lng || center.getLng();
    
    if (targetPositionRef.current) {
      targetPositionRef.current = null;
    }
    
    if (isSearchMove) {
      setIsSearchMove(false);
    } else {
      if (searchMarkerPosition) {
        setSearchMarkerPosition(null);
        if (searchPanelRef.current) {
          searchPanelRef.current.clearSearch();
        }
      }
    }
  }, [isSearchMove, searchMarkerPosition, setIsSearchMove, setSearchMarkerPosition, searchPanelRef]);

  const handleDragStart = useCallback(() => {
    if (searchMarkerPosition && !isSearchMove) {
      setSearchMarkerPosition(null);
      if (searchPanelRef.current) {
        searchPanelRef.current.clearSearch();
      }
    }
  }, [searchMarkerPosition, isSearchMove, setSearchMarkerPosition, searchPanelRef]);

  const getAddressPromise = useCallback((lat: number, lng: number): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (!geocoder.current) {
        reject('Geocoder not initialized');
        return;
      }

      geocoder.current.coord2Address(lng, lat, (result: any, status: any) => {
        if (status === window.kakao.maps.services.Status.OK) {
          resolve(result[0].address.address_name);
        } else {
          reject('Address not found');
        }
      });
    });
  }, [geocoder]);

  const handleConvertGeocoder = useCallback(async (lat: number, lng: number) => {
    try {
      const address = await getAddressPromise(lat, lng);
      return address;
    } catch (error) {
      console.error(error);
      return null;
    }
  }, [getAddressPromise]);

  // ============================================
  // 마커 관련 핸들러
  // ============================================

  const handleSelectedMarkerData = useCallback((markerData: any) => {
    setSelectedMarkerData(markerData);
    
    if (markerData?.customersCar?.carNumber) {
      router.push(`/map?carNumber=${markerData.customersCar.carNumber}`, { scroll: false });
    }
  }, [setSelectedMarkerData, router]);

  const handleMarkerClickMapMov = useCallback((lat: number, lng: number, markerId?: number, zoomLevel?: number) => {
    moveMap(lat, lng, true, getCurrentZoomLevel() >= zoomLevel! ? zoomLevel : getCurrentZoomLevel());
    setSelectedMarkerId(markerId || null);
    
    if (transportRequestMode) {
      setTimeout(() => {
        const workshops = getVisibleWorkshopsExcludingLeftPanel();
        setVisibleWorkshops(workshops);
      }, 500);
    }
  }, [moveMap, setSelectedMarkerId, transportRequestMode, getVisibleWorkshopsExcludingLeftPanel, setVisibleWorkshops, getCurrentZoomLevel]);

  const handleMinifyMarkerClick = useCallback((lat: number, lng: number, zoomLevel?: number) => {
    moveMap(lat, lng, true, zoomLevel);
  }, [moveMap]);

  const handleLeftViewClose = useCallback(() => {
    setSelectedMarkerData(null);
    
    if (searchParams.get('carNumber')) {
      router.push('/map', { scroll: false });
    }
  }, [setSelectedMarkerData, searchParams, router]);

  const handleMarkerRoadView = useCallback(() => {
    // openModalRoadView.handleToggle() 호출 필요
  }, []);

  const handleWorkShopBaseSelect = useCallback((markerData: any) => {
    setSelectedWorkShopMarkerData(markerData);
  }, [setSelectedWorkShopMarkerData]);

  // ============================================
  // 검색 관련 핸들러
  // ============================================

  const handleSearch = useCallback(async (lat: number, lng: number) => {
    setSearchMarkerPosition({ lat, lng });
    setIsSearchMove(true);
    moveMap(lat, lng, true, 5);
    
    setTimeout(() => {
      refreshAllMarkers(lat, lng, true);
    }, 500);
  }, [setSearchMarkerPosition, setIsSearchMove, moveMap, refreshAllMarkers]);

  const handleCarSearch = useCallback(async (carNumber: string, fromURL: boolean = false) => {
    try {
      const res = await APIS.control.v1.orders.getOrders({
        longitude: 1,
        latitude: 1,
        distance: 1,
        carNumber: carNumber
      });

      if(res.data[0]){
        await handleSearch(res.data[0].location.latitude, res.data[0].location.longitude);
        setSelectedMarkerData(res.data[0]);
        
        if (!fromURL) {
          router.push(`/map?carNumber=${carNumber}`, { scroll: false });
        }
      } else {
        if (fromURL) {
          alert('해당 차량을 찾을 수 없습니다.');
          router.replace('/map', { scroll: false });
        } else {
          alert('검색 결과를 찾을 수 없습니다.');
        }
      }
    } catch (error) {
      alert('검색 결과를 찾을 수 없습니다.');
    }
  }, [handleSearch, setSelectedMarkerData, router]);

  // ============================================
  // 탁송/배정 관련 핸들러
  // ============================================

  const handleTransportRequest = useCallback((orderData: any) => {
    setTransportRequestMode(true);
    setSelectedOrderData(orderData);
    setSelectedOrderId(orderData.id);
    setWindowFilterOpen(false);
    setSelectedMarkerData(null);
    setSelectedWorkShopMarkerData(null);
    
    if (searchParams.get('carNumber')) {
      router.push('/map', { scroll: false });
    }
    
    setTimeout(() => {
      const workshops = getVisibleWorkshopsExcludingLeftPanel();
      setVisibleWorkshops(workshops);
    }, 100);
  }, [
    setTransportRequestMode,
    setSelectedOrderData,
    setSelectedOrderId,
    setWindowFilterOpen,
    setSelectedMarkerData,
    setSelectedWorkShopMarkerData,
    searchParams,
    router,
    getVisibleWorkshopsExcludingLeftPanel,
    setVisibleWorkshops
  ]);

  const handleWorkshopSelect = useCallback(async (workshopData: any, selectedOrderData: any) => {
    setPendingWorkshopId(workshopData.id);

    const dotDistance = ingMap.getDistance(
      {lat: selectedOrderData?.location.latitude, lng: selectedOrderData?.location.longitude},
      {lat: workshopData.coordinate.latitude, lng: workshopData.coordinate.longitude}
    );

    const distanceCal = format.formatDistance(dotDistance);

    showModal({
      title: (
        <div>
          <p>
            <span className='text-primary-dark font-extrabold'>{selectedOrderData?.customersCar?.carNumber}</span>를 <span className='text-[rgba(0,92,59,1)] font-extrabold'>{workshopData.name}</span>에 배정
          </p>
        </div>
      ),
      description: (
        <div>
          <p>
            <span className="text-[rgba(0,92,59,1)] font-extrabold">{workshopData.name}</span>은(는) <span className='text-primary-dark font-extrabold'>{selectedOrderData?.customersCar?.carNumber}</span>로부터 <span className='text-error font-extrabold'>{distanceCal}</span> 거리에 있어요!
          </p>
        </div>
      ),
      cancelTitle: '아니오',
      confirmTitle: '배정실행',
      isConfirmHistoryBack: false,
      onCancel: () => {
        setPendingWorkshopId(null);
      },
      onConfirm: async () => {
        setPendingWorkshopId(null);
        try {
          if(ingMap.isProduction()){
            await APIS.control.v1.orders.putAssignToWorkshop({
              orderId: Number(selectedOrderId),
              workshopId: workshopData.id
            });
          }

          setTransportRequestMode(false);
          setSelectedOrderId(null);

          const selectedOrder = ordersMarkerData.find((order: any) => order.id === selectedOrderId);
          if (selectedOrder) {
            setState({
              center: { 
                lat: selectedOrder.location.latitude, 
                lng: selectedOrder.location.longitude 
              },
              isPanto: true
            });

            setTimeout(() => {
              if (mapRef.current) {
                const currentLevel = mapRef.current.getLevel();
                if (currentLevel > 5) {
                  mapRef.current.setLevel(5);
                }
              }
            }, 1000);

            setTimeout(async () => {
              await refreshAllMarkers(
                selectedOrder.location.latitude, 
                selectedOrder.location.longitude, 
                true
              );
            }, 2000);
            
            alert('배정완료');
          }

        } catch (error) {
          console.error('배정실패:', error);
          alert('배정에 실패했습니다. 다시 시도해주세요.');
          
          setTransportRequestMode(false);
          setSelectedOrderId(null);
        }
      },
    });
  }, [
    setPendingWorkshopId,
    showModal,
    selectedOrderId,
    setTransportRequestMode,
    setSelectedOrderId,
    ordersMarkerData,
    setState,
    mapRef,
    refreshAllMarkers
  ]);

  const handleCancelTransportRequest = useCallback(() => {
    setTransportRequestMode(false);
    setSelectedOrderId(null);
  }, [setTransportRequestMode, setSelectedOrderId]);

  const handleWorkshopSelectFromList = useCallback((workshop: any) => {
    setSelectedWorkShopMarkerData(workshop);
    
    if (workshop.coordinate) {
      moveMap(
        workshop.coordinate.latitude,
        workshop.coordinate.longitude,
        true,
        5
      );
    }
  }, [setSelectedWorkShopMarkerData, moveMap]);

  // ============================================
  // 차량 제어 관련 핸들러
  // ============================================

  const handleEventCarTrunkOpen = useCallback(({carNumber, orderNumber}: any) => {
    showModal({
      title: `${carNumber} 차량제어 - 문열림`,
      description: '🤔 문열림 처리할까요?',
      cancelTitle: '취소',
      confirmTitle: '확인',
      isConfirmHistoryBack: false,
      onConfirm: async () => {
        try {
          if(ingMap.isProduction()){
            await APIS.control.v1.orders.patchOrdersNumberCarDoorOpen(orderNumber);
          }
          showModal({
            title: `문열림완료`,
            confirmTitle: '확인',
            isConfirmHistoryBack: false,
            onConfirm: () => {
              refreshLeftViewData();
              closeModal();
            }
          });
        } catch (error) {
          console.log(error);
        }
      }
    });
  }, [showModal, closeModal, refreshLeftViewData]);

  const handleEventCarDoorClose = useCallback(({carNumber, orderNumber}: any) => {
    showModal({
      title: `${carNumber} 차량제어 - 문잠금`,
      description: '🤔 문잠금 처리할까요?',
      cancelTitle: '취소',
      confirmTitle: '확인',
      isConfirmHistoryBack: false,
      onConfirm: async () => {
        try {
          if(ingMap.isProduction()){
            await APIS.control.v1.orders.patchOrdersNumberCarDoorClose(orderNumber);
          }
          showModal({
            title: `문잠금완료`,
            confirmTitle: '확인',
            isConfirmHistoryBack: false,
            onConfirm: () => {
              refreshLeftViewData();
              closeModal();
            }
          });
        } catch (error) {
          console.log(error);
        }
      }
    });
  }, [showModal, closeModal, refreshLeftViewData]);

  const handleEventCarHazardOn = useCallback(({carNumber, orderNumber}: any) => {
    showModal({
      title: `${carNumber} 차량제어 - 경고등`,
      description: '🤔 경고등 ON 할까요?',
      cancelTitle: '취소',
      confirmTitle: '확인',
      isConfirmHistoryBack: false,
      onConfirm: async () => {
        try {
          if(ingMap.isProduction()){
            await APIS.control.v1.orders.patchOrdersNumberCarHazardOn(orderNumber);
          }
          showModal({
            title: `경고등 ON 완료`,
            confirmTitle: '확인',
            isConfirmHistoryBack: false,
            onConfirm: () => {
              refreshLeftViewData();
              closeModal();
            }
          });
        } catch (error) {
          console.log(error);
        }
      }
    });
  }, [showModal, closeModal, refreshLeftViewData]);

  const handleEventCarHornOn = useCallback(({carNumber, orderNumber}: any) => {
    showModal({
      title: `${carNumber} 차량제어 - 경적`,
      description: '🤔 경적을 울릴까요?',
      cancelTitle: '취소',
      confirmTitle: '확인',
      isConfirmHistoryBack: false,
      onConfirm: async () => {
        try {
          if(ingMap.isProduction()){
            await APIS.control.v1.orders.patchOrdersNumberCarHornOn(orderNumber);
          }
          showModal({
            title: `경적 울림 완료`,
            confirmTitle: '확인',
            isConfirmHistoryBack: false,
            onConfirm: () => {
              refreshLeftViewData();
              closeModal();
            }
          });
        } catch (error) {
          console.log(error);
        }
      }
    });
  }, [showModal, closeModal, refreshLeftViewData]);

  // ============================================
  // 외부 링크 관련 핸들러
  // ============================================

  const handleEventOutLinkBlockRequest = useCallback((carNumber: number) => {
    if(ingMap.isProduction()){
      const url = `https://partnerop.socar.kr/partner/reservation_index?s_keyword_type=car_num&s_keyword=${carNumber}&s_start_end_at=2025-07-20&s_end_start_at=2025-08-19`;      
      window.open(url, '_blank');
    } else {
      alert(carNumber + '블락!');
    }
  }, []);

  const handleEventOutLinkHandlerApply = useCallback(() => {
    if(ingMap.isProduction()){
      const url = `https://docs.google.com/spreadsheets/d/1YKPcCseKPCmZWRH9jx6-Nh-L8orRqMynJexz75lrAhQ/edit?gid=0#gid=0`;      
      window.open(url, '_blank');
    } else {
      alert('핸들러신청');
    }
  }, []);

  const handleEventOutLinkDisabilityCard = useCallback((customerOrderNumber: any) => {
    if(ingMap.isProduction()){
      const url = `https://partnerop.socar.kr/car_lesion/detail_lesion?id=${customerOrderNumber}`;      
      window.open(url, '_blank');
    } else {
      alert(`${customerOrderNumber} 비정기 - 장애카드 보기`);
    }
  }, []);

  const handleEventOutLinkMaintenanceHistory = useCallback((carNumber: number) => {
    if(ingMap.isProduction()){
      const url = `https://partnerop.socar.kr/partner/record_index?s_keyword_type=car_num&s_keyword=${carNumber}`;      
      window.open(url, '_blank');
    } else {
      alert(`${carNumber} 정비이력 보기`);
    }
  }, []);

  // ============================================
  // 복사 관련 핸들러
  // ============================================

  const handleEventCopyMaintenanceRequest = useCallback(async (orderNumber: number) => {
    try {
      const res = await APIS.control.v1.orders.getOrderNumberMessagePartnersRepair(orderNumber);
      
      if (res?.data?.message) {
        await navigator.clipboard.writeText(res.data.message);
        alert('정비요청이 복사되었습니다.');
      }
    } catch (error) {
      console.error('복사 실패:', error);
      alert('복사에 실패했습니다.');
    }
  }, []);

  const handleEventCopyMaintenanceAndDeliveryRequest = useCallback(async (orderNumber: number) => {
    try {
      const res = await APIS.control.v1.orders.getOrderNumberMessagePartnersRepairAndDelivery(orderNumber);
      
      if (res?.data?.message) {
        await navigator.clipboard.writeText(res.data.message);
        alert('정비(탁송)요청이 복사되었습니다.');
      }
    } catch (error) {
      console.error('복사 실패:', error);
      alert('복사에 실패했습니다.');
    }
  }, []);

  const handleEventCopyCarNumber = useCallback(async (carNumber: string) => {
    try {
      await navigator.clipboard.writeText(carNumber);
      alert('차량번호가 복사되었습니다.');
    } catch (error) {
      console.error('복사 실패:', error);
      alert('복사에 실패했습니다.');
    }
  }, []);

  // ============================================
  // 필터/유틸리티 관련 핸들러
  // ============================================

  const toggleRightUtilFiltersOff = useCallback((keysToToggle: string[]) => {
    keysToToggle.forEach(key => {
      switch(key) {
        case '오른쪽메뉴-필터':
          setWindowFilterOpen(false);
          break;
        case '오른쪽메뉴-거리':
          setIsFilterDistanceCalc(false);
          if (distanceCalcRef.current) {
            distanceCalcRef.current.resetDistance();
          }
          break;
        case '오른쪽메뉴-선택':
          const manager = managerRef.current;
          if (manager) {
            manager.cancel();
            const overlays = manager.getOverlays();
            
            if (overlays.circle) {
              overlays.circle.forEach((circle: any) => manager.remove(circle));
            }
            if (overlays.polygon) {
              overlays.polygon.forEach((polygon: any) => manager.remove(polygon));
            }
            if (overlays.rectangle) {
              overlays.rectangle.forEach((rectangle: any) => manager.remove(rectangle));
            }
          }
          setButtonSelectMarkerOpen(false);
          setIsFilterDrawingSelect(false);
          setFilterDrawingSelectsData(null);
          break;
      }
    });
  }, [
    setWindowFilterOpen,
    setIsFilterDistanceCalc,
    distanceCalcRef,
    managerRef,
    setButtonSelectMarkerOpen,
    setIsFilterDrawingSelect,
    setFilterDrawingSelectsData
  ]);

  // ============================================
  // 통합 핸들러 객체 반환
  // ============================================

  return {
    // 지도 관련
    moveMap,
    handleMapIdle,
    handleDragStart,
    handleConvertGeocoder,
    
    // 마커 관련
    handleSelectedMarkerData,
    handleMarkerClickMapMov,
    handleMinifyMarkerClick,
    handleLeftViewClose,
    handleMarkerRoadView,
    handleWorkShopBaseSelect,
    
    // 검색 관련
    handleSearch,
    handleCarSearch,
    
    // 탁송/배정 관련
    handleTransportRequest,
    handleWorkshopSelect,
    handleCancelTransportRequest,
    handleWorkshopSelectFromList,
    
    // 차량 제어 관련
    handleEventCarTrunkOpen,
    handleEventCarDoorClose,
    handleEventCarHazardOn,
    handleEventCarHornOn,
    
    // 외부 링크 관련
    handleEventOutLinkBlockRequest,
    handleEventOutLinkHandlerApply,
    handleEventOutLinkDisabilityCard,
    handleEventOutLinkMaintenanceHistory,
    
    // 복사 관련
    handleEventCopyMaintenanceRequest,
    handleEventCopyMaintenanceAndDeliveryRequest,
    handleEventCopyCarNumber,
    
    // 유틸리티
    toggleRightUtilFiltersOff,
    refreshLeftViewData,
  };
};