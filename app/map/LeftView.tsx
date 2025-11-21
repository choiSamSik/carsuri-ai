import MarkerLabel from '@/components/common/label/MarkerLabel';
import clsx from 'clsx';
import {
  ArrowLeftRight,
  Battery,
  BatteryFull,
  BatteryLow,
  BatteryMedium,
  BatteryWarning,
  CarFront,
  ClipboardPaste,
  DoorClosed,
  DoorClosedLocked,
  DoorOpen,
  Lightbulb,
  LightbulbOff,
  LightbulbOffIcon,
  Link2Icon,
  LinkIcon,
  Locate,
  MapPin,
  Phone,
  Power,
  RefreshCw,
  Webcam,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LeftViewBoxUtil } from './EtcComp';
import { ingMap } from '@/util/ingmap/util';
import {
  Battery50Outlined,
  Battery5Bar,
  Battery5BarTwoTone,
  Battery6Bar,
  BatteryCharging50,
} from '@mui/icons-material';
import OrderMarkerActionsButtons from '@/components/common/marker/OrderMarkerActionsButtons';
import dayjs from 'dayjs';
import { Roadview } from 'react-kakao-maps-sdk';
import { format } from '@/util/format';
import modalConfirmStore from '@/store/modal-confirm.store';
import Link from 'next/link';
import { BASE_URL } from '@/const/url';

const LeftView = ({ data, evt }: any) => {
  const [visibleCount, setVisibleCount] = useState(10);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [address, setAddress] = useState<string>('');
  const { showModal, closeModal } = modalConfirmStore();

  const {
    customersCar,
    serviceDetailByCustomer,
    id,
    customer,
    customerOrderNumber,
    orderCategory,
    serviceRequest,
    status,
    location,
  } = data;

  const statusTypeInfo = ingMap.getStatusInfo(status);

  const itemsPerPage = 10;
  const totalItems = data.length;

  const showMoreButton = visibleCount < totalItems;

  const { 
    handleMarkerClickMapMov,
    handleLeftViewClose,
    handleMarkerRoadView,
    handleConvertGeocoder,

    handleEventCarTrunkOpen,
    handleEventCarDoorClose,
    handleEventCarHazardOn,
    handleEventCarHornOn,
    refreshLeftViewData,
    handleTransportRequest,
    handleButtonMouseDown
  } = evt;

  const { getCustomerStatusInfo } = ingMap;

  useEffect(() => {
    if (!location?.latitude || !location?.longitude) return;

    (async () => {
      const result = await handleConvertGeocoder(
        location.latitude, 
        location.longitude
      );
      if (result) {
        setAddress(result);
      }
    })();
  }, [location?.latitude, location?.longitude]);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + itemsPerPage, totalItems));
  };

  const getBatteryInfo = (battery: number) => {
    if (battery >= 128) {
      return {
        icon: <BatteryFull size={16} color={'#129ded'} />,
        textClass: 'text-[#129ded]', // 파란색
      };
    } else if (battery >= 124) {
      return {
        icon: <BatteryMedium size={16} color={'green'} />,
        textClass: 'text-[green]', // 초록색
      };
    } else if (battery >= 120) {
      return {
        icon: <BatteryLow size={16} color={'purple'} />,
        textClass: 'text-[purple]', // 보라색
      };
    } else if (battery >= 115) {
      return {
        icon: <Battery size={16} color={'black'} />,
        textClass: 'text-[black]', // 검은색
      };
    } else {
      return {
        icon: <BatteryWarning size={16} color={'red'} />,
        textClass: 'text-[red]', // 빨간색
      };
    }
  };

  const battery = customersCar?.byCustomer?.behavior?.battery || 0;
  const batteryInfo = getBatteryInfo(battery);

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
    // .filter((item: any) => dayjs(item.endTime).isAfter(dayjs()))
    .sort((a: any, b: any) => {
      const now = dayjs();
      const aTime = dayjs(a.endTime);
      const bTime = dayjs(b.endTime);
      
      const aDiff = aTime.diff(now);
      const bDiff = bTime.diff(now);
      
      return aDiff - bDiff;
    });

  const handleTransportRequestClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    console.log(evt);
    handleTransportRequest(data, {
      leftView : true
    });
  };

  useEffect(() => {
    // data가 바뀔 때마다 스크롤을 맨 위로
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    // visibleCount도 초기화 (선택사항)
    setVisibleCount(10);
  }, [data]);

  return (
    <div className="left-view-scroll-container h-full overflow-y-auto bg-[#fff] relative" ref={scrollRef}>

      <div className="flex justify-between sticky top-0 w-full h-[56px] items-center px-3 bg-[#fff]">
        <div>
          <Link 
            href={BASE_URL.btob.smartControl(id)}
            target='_blank'
            className="inline-flex items-center gap-1 underline text-body-xs-regular text-primary-dark"
          >
            <Link2Icon size={15} />스케줄 관리 바로가기[새창]
          </Link>
        </div>
        <div className={clsx('flex items-center gap-3')}>
          <button 
            className='inline-flex items-center justify-center w-[24px] h-[24px]'
            onClick={handleMarkerRoadView}
          >
            <Webcam size={25} color={'gray'} strokeWidth={1.5} />
          </button>
          <button className='inline-flex items-center justify-center w-[24px] h-[24px]' onClick={() => {
            showModal({
              title: `클립보드 복사`,
              description: '🤔 아직 개발중이에요!',
              // cancelTitle: '취소',
              confirmTitle: '확인',
              isConfirmHistoryBack : false,
              onConfirm: () => {
                closeModal();
              }
            });
          }}>
            <ClipboardPaste  size={25} color={'gray'} strokeWidth={1.5} />
          </button>
          <button className='inline-flex items-center justify-center w-[24px] h-[24px]' onClick={handleLeftViewClose}>
            <X size={30} color={'gray'} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className={clsx('min-h-[calc(100%-56px-50px)]',
        (data.status === 'REGIST' || data.status === 'ASSIGN') && 'pb-[80px]'
      )}>
        <div className={clsx('flex gap-4 items-center px-4 border-l-8 border-solid', `border-[${statusTypeInfo.bgRgb}]`)}>
          <div className={clsx('flex-1 flex h-full items-center')}>
            <div className={clsx("flex items-center p-1 rounded-full", statusTypeInfo.bg)}>
              <CarFront size={25} color="#fff" />
            </div>
          </div>
          <div className='w-full'>
            <p className='text-heading-xs-strong font-extrabold'>{customersCar.carNumber}</p>
            <p className='text-body-sm-medium text-coolgray-50'>{customersCar.name}</p>
          </div>
          <div className="flex items-center gap-2 justify-end w-full">
            <MarkerLabel txt={statusTypeInfo.text} theme={statusTypeInfo.theme} />
            <button
              className="inline-flex items-center p-2"
              onClick={() => handleMarkerClickMapMov(location?.latitude, location?.longitude, id, 4)}
            >
              <MapPin size={25} color={'gray'} strokeWidth={1.3} />
            </button>
          </div>
        </div>

        {/* <div className='w-full h-[300px] mt-3'>
          <Roadview // 로드뷰를 표시할 Container
            position={{
              // 지도의 중심좌표
              lat: location.latitude,
              lng: location.longitude,
              radius: 100,
            }}
            zoom={-4}
            style={{
              // 지도의 크기
              width: "100%",
              height: "100%",
            }}
          />
        </div> */}


        <div>
          <div className=" bg-[#fff] rounded-lg">

            <div className="p-4 pb-5">
              <div>
                {/* <p className="text-body-sm-regular">{serviceDetailByCustomer?.comments?.filter((item:any) => item.createdBy.includes('csk_'))[0]?.contents}</p> */}
                <div className={"border-b border-solid border-coolgray-20 pb-3 mb-3"}>
                  <p className="flex gap-2">
                    <span className='font-bold'>현재위치</span>{address}
                  </p>
                </div>

                <div className='flex gap-2'> 
                  <p className='text-body-md-regular flex gap-2'>
                    <span className='font-bold'>zone</span>{customersCar?.byCustomer?.zone?.currentZoneName}
                  </p>
                  
                </div>
                <p className='text-body-sm-regular flex gap-2 items-end mt-1 mb-1'>
                  <span className='text-body-sm-medium flex items-center'>*<span className='text-primary-dark'>{customersCar.carNumber}</span>와 해당 zone과의 거리</span>{customersCar.byCustomer?.zoneToCarDistance ? format.formatDistance(customersCar.byCustomer?.zoneToCarDistance) : '-'}
                </p>

                <p className="mt-2 text-body-sm-regular mb-3">{serviceRequest?.repairRequest?.class1}</p>
                {/* <p className='flex items-center gap-1 text-body-sm-regular'>{serviceDetailByCustomer?.comments?.filter((item:any) => item.contents.includes('@@'))[0]?.contents.replace('@@', '')}</p> */}
                <div className="flex flex-wrap gap-2">
                  <MarkerLabel txt={`카랑 ${id}`} theme="purple" />
                  <MarkerLabel txt={`${customer.name} ${customerOrderNumber}`} theme="geekBlue" />
                  <MarkerLabel txt={orderCategory.name} theme="primary" />
                  <MarkerLabel
                    txt={serviceDetailByCustomer?.status}
                    theme={getCustomerStatusInfo(serviceDetailByCustomer?.status)}
                  />
                </div>
              </div>
              
              <div className='flex flex-col gap-1 py-3 text-body-sm-regular border-t border-b border-solid border-y-coolgray-20 mt-3'>
                {
                  [
                    {
                      title : 'CS 발생시간',
                      data : serviceDetailByCustomer?.leadTime?.receipt
                    },
                    {
                      title : '작업 기한일',
                      data : serviceDetailByCustomer?.leadTime?.deadline || '-'
                    },
                    {
                      title : '정비 완료일',
                      data : serviceDetailByCustomer?.leadTime?.complete || '-'
                    }
                  ].map((item, index) => (
                    <dl key={index} className='flex'>
                      <dt className='text-body-xs-strong w-[90px]'>{item.title}</dt> 
                      <dd className='text-body-xs-regular'>{item.data}</dd>
                    </dl>
                  ))
                }
              </div>
              
              {sortedReservations.length ? (
                <ol className="mt-5"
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
                            <p className='inline-flex items-center justify-center w-6 h-6 rounded-full border-solid border border-coolgray-40 text-body-xs-strong'>
                              {index + 1}
                            </p>
                            <div>
                              <p className='text-body-sm-regular'>{item.customersMember}</p>
                              {/* <p className='text-coolgray-50 text-body-xs-regular'>{item.startTime}</p> */}
                              <p className='text-coolgray-50 text-body-xs-regular'>{item.endTime}({_timeDiff})</p>
                              <p className='text-body-xs-regular text-coolgray-60'>상태: {item.status}</p>
                            </div>
                          </div>
                          <div className='absolute top-[30px] left-[12px] w-[1px] h-[calc(100%-30px-22px)] min-h-[22px] bg-gray-20'></div>
                        </li>
                      )
                    })
                  }
                </ol>
              ) : (
                <p className='text-center py-4 text-coolgray-50 text-body-sm-regular mt-2'>
                  블락 예약이 없습니다.
                </p>
              )}
              
              <div className="flex flex-col gap-1 pt-3 border-t border-solid border-t-gray-20 mt-3">
                <dl className="flex text-body-sm-regular">
                  <dt className="w-[35px] text-gray-50 text-body-xs-regular font-bold pt-[1px]">
                    CS
                  </dt>
                  <dd className="flex-1 text-gray-60">
                    {
                      serviceDetailByCustomer?.comments?.filter((item: any) =>
                        item.createdBy.includes('csk_'),
                      )[0]?.contents
                    }
                  </dd>
                </dl>
                <dl className="flex text-body-sm-regular">
                  <dt className="w-[35px] text-gray-50 text-body-xs-regular font-bold pt-[1px]">
                    분류
                  </dt>
                  <dd className="flex-1 text-gray-60 flex gap-1 flex-wrap">
                    <span>{serviceDetailByCustomer?.classify?.type}</span>
                    <span>| {serviceDetailByCustomer?.classify?.class1}</span>
                    <span>| {serviceDetailByCustomer?.classify?.class2}</span>
                  </dd>
                </dl>
                <dl className="flex text-body-sm-regular">
                  <dt className="w-[35px] text-gray-50 text-body-xs-regular font-bold pt-[1px]">
                    존
                  </dt>
                  <dd className="flex-1 text-gray-60">
                    {customersCar?.byCustomer?.zone?.currentZoneName}
                  </dd>
                </dl>
              </div>

              <div className="mt-4">
                <div className="flex justify-between items-center bg-gray-15 py-2 px-3 rounded-t-xl">
                  <p className="text-body-sm-medium">차량제어</p>
                  <button className="inline-flex items-center" onClick={refreshLeftViewData}>
                    <RefreshCw size={18} color={'#666'} />
                  </button>
                </div>
                <div className="p-3 border-gray-30 border-dashed border border-t-0 rounded-b-xl">
                  <div className='flex justify-between'>
                    <p className="text-body-sm-strong">
                      {customersCar?.byCustomer?.name} ({customersCar?.byCustomer?.fuel})
                    </p>
                    <p className='text-body-sm-regular'>{format.formatDistance(customersCar?.byCustomer?.mileage)}</p>
                  </div>
                  <div className="flex flex-wrap mt-3 gap-3">
                    {customersCar?.byCustomer?.behavior ? (
                      <>
                        <div className="text-center inline-flex items-center justify-center gap-1">
                          <Power
                            size={16}
                            color={
                              customersCar?.byCustomer?.behavior?.engine === '꺼짐'
                                ? 'gray'
                                : '#129ded'
                            }
                          />
                          <p
                            className={clsx(
                              'text-body-xs-strong text-coolgray-40',
                              customersCar?.byCustomer?.behavior?.engine === '켜짐' &&
                                '!text-[#129ded]',
                            )}
                          >
                            엔진
                          </p>
                        </div>
                        <div className="text-center inline-flex items-center justify-center gap-1">
                          {customersCar?.byCustomer?.behavior?.doorLock === '잠금' && (
                            <DoorClosedLocked size={16} color={'gray'} />
                          )}
                          {customersCar?.byCustomer?.behavior?.doorLock !== '잠금' && (
                            <DoorOpen size={16} color={'#129ded'} />
                          )}
                          <p
                            className={clsx(
                              'text-body-xs-strong text-coolgray-40',
                              customersCar?.byCustomer?.behavior?.doorLock !== '잠금' &&
                                '!text-[#129ded]',
                            )}
                          >
                            도어
                          </p>
                        </div>
                        <div className="text-center inline-flex items-center justify-center gap-1">
                          {customersCar?.byCustomer?.behavior?.light === '켜짐' && (
                            <Lightbulb size={16} color={'#129ded'} />
                          )}
                          {customersCar?.byCustomer?.behavior?.light !== '켜짐' && (
                            <LightbulbOffIcon size={16} color={'gray'} />
                          )}

                          <p
                            className={clsx(
                              'text-body-xs-strong text-coolgray-40',
                              customersCar?.byCustomer?.behavior?.light === '켜짐' &&
                                '!text-[#129ded]',
                            )}
                          >
                            라이트
                          </p>
                        </div>
                        <div className="text-center inline-flex items-center justify-center gap-1">
                          {battery && batteryInfo.icon}
                          <p
                            className={clsx(
                              'text-body-xs-strong text-coolgray-40',
                              battery && batteryInfo.textClass,
                            )}
                          >
                            배터리[{customersCar?.byCustomer?.behavior?.battery}]
                          </p>
                        </div>
                      </>
                    ) : (
                      <p className="text-body-xs-regular text-coolgray-60">차량 정보 없음</p>
                    )}
                  </div>

                  <div className={'flex bg-coolgray-15 rounded-lg mt-3'}>
                    {['문잠금', '문열림', '경고등', '경적'].map((item: string, index: number) => {
                      const actionMap: Record<string, () => void> = {
                        '문잠금': () => handleEventCarDoorClose({
                          carNumber: customersCar.carNumber,
                          orderNumber: id
                        }),
                        '문열림': () => handleEventCarTrunkOpen({
                          carNumber: customersCar.carNumber,
                          orderNumber: id
                        }),
                        '경고등': () => handleEventCarHazardOn({
                          carNumber: customersCar.carNumber,
                          orderNumber: id
                        }),
                        '경적': () => handleEventCarHornOn({
                          carNumber: customersCar.carNumber,
                          orderNumber: id
                        }),
                      };

                      return (
                        <LeftViewBoxUtil 
                          key={index}
                          onClick={() => actionMap[item]?.()}
                        >
                          {item}
                        </LeftViewBoxUtil>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <OrderMarkerActionsButtons data={data} handleEvt={evt} 
        className="!border-gray-15 sticky bottom-0 bg-coolgray-70 w-full"
      />

    </div>
  );
};

export default LeftView;
