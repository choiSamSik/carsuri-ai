import * as React from 'react';
import { Ellipsis } from 'lucide-react';
import clsx from 'clsx';

// const columns: Column[] = [
//   { id: 'name', label: '기준일', minWidth: 170 },
//   { id: 'code', label: '요일', minWidth: 100 },
//   {
//     id: 'order',
//     label: '오더등록',
//     minWidth: 170,
//     align: 'right',
//     format: (value: number) => value.toLocaleString('en-US'),
//   },
//   {
//     id: 'mi',
//     label: '미점검건수',
//     minWidth: 170,
//     align: 'right',
//     format: (value: number) => value.toLocaleString('en-US'),
//   },
//   {
//     id: 'density',
//     label: '작업중',
//     minWidth: 170,
//     align: 'right',
//     format: (value: number) => value.toFixed(2),
//   },
//   {
//     id: 'density1',
//     label: '미적시건수',
//     minWidth: 170,
//     align: 'right',
//     format: (value: number) => value.toFixed(2),
//   },
//   {
//     id: 'density5',
//     label: '총건수',
//     minWidth: 170,
//     align: 'right',
//     format: (value: number) => value.toFixed(2),
//   },
//   {
//     id: 'density4',
//     label: '적시율',
//     minWidth: 170,
//     align: 'right',
//     format: (value: number) => value.toFixed(2),
//   },
//   {
//     id: 'density3',
//     label: '전체수행율',
//     minWidth: 170,
//     align: 'right',
//     format: (value: number) => value.toFixed(2),
//   },
// ];

const options = [
  '핸들러 신청',
  '정비이력',
  '차량번호 복사',
  '정비요청 복사',
  '정비(탁송)요청 복사',
  '장애카드 보기'
];

const ITEM_HEIGHT = 40;

const ButtonMarkerUtilMore = ({ data, handleEvt, menuPosLeft, menuPosRight }: any) => {
  const { handleCarDoorClose } = handleEvt;

  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleClick = () => {
    setOpen(!open);
  };

  const handleClose = (option: string) => {
    // if (option === '문닫힘') handleCarDoorClose(data?.id);
    if(option === '핸들러 신청'){
      handleEvt.handleEventOutLinkHandlerApply();
    } else if(option === '장애카드 보기'){
      handleEvt.handleEventOutLinkDisabilityCard(data?.customerOrderNumber)
    } else if(option === '정비이력'){
      handleEvt.handleEventOutLinkMaintenanceHistory(data?.customersCar?.carNumber)
    } else if(option === '정비요청 복사'){
      handleEvt.handleEventCopyMaintenanceRequest(data?.id);
    }else if(option === '정비(탁송)요청 복사'){
      handleEvt.handleEventCopyMaintenanceAndDeliveryRequest(data?.id);
    } else if(option === '차량번호 복사'){
      handleEvt.handleEventCopyCarNumber(data?.customersCar?.carNumber)
    }
    setOpen(false);
  };

  // 외부 클릭 감지
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="relative flex-1 h-full inline-flex items-center justify-center gap-1 before:content-[''] before:inline-block before:absolute before:left-[0px] before:w-[1px] before:h-[22px] before:bg-coolgray-60"
    >
      <button
        onClick={handleClick}
        className="w-full flex items-center justify-center text-coolgray-70 text-body-lg-strong"
      >
        <Ellipsis size={26} strokeWidth={1.5} color='#fff' />
      </button>

      {open && (
        <div
          className={clsx("absolute bottom-14 right-0 mt-1 bg-white border border-gray-50 border-solid rounded-md shadow-lg z-50 overflow-hidden bg-[#fff]", menuPosLeft, menuPosRight)}
          style={{
            maxHeight: ITEM_HEIGHT * 4.5,
            width: '18ch',
            overflowY: 'auto',
          }}
          onWheel={(e) => {
            e.stopPropagation(); // 휠 이벤트가 지도로 전파되는 것을 막음
          }}
          onMouseEnter={(e) => {
            // 메뉴 영역에 마우스가 들어오면 지도 이벤트 완전 차단
            e.currentTarget.style.pointerEvents = 'auto';
          }}
        >
          {options.map((option) => {
            if(option === '장애카드 보기'){
              if(data?.orderCategory?.code !== 'IRREGULAR') return false
            }
            return (
              <div
                key={option}
                className="px-4 py-3 hover:bg-gray-10 cursor-pointer text-body-sm-strong border-b border-gray-100 last:border-b-0 text-coolgray-70"
                style={{ minHeight: ITEM_HEIGHT }}
                onClick={() => handleClose(option)}
              >
                {option}
              </div>
            )
          })}
        </div>
      )}
    </div>
  );
};

export default ButtonMarkerUtilMore;
