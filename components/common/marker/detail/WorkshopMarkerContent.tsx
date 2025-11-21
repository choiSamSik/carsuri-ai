import clsx from "clsx"
import { Wrench } from "lucide-react"
import { MarkerLabel } from "../../label"
import { format } from "@/util/format";
import { ingMap } from "@/util/ingmap/util";
import { useState } from "react";

const WorkshopMarkerContent = ({
  data,
  isSelectable = false,
  selectState,
  onSelect,
  handleEvt,
  orderSelectMarkerData,
  type
} : any) => {
  const { coordinate, name, operation, workshopType, phoneNumber, address, id } = data;

  const [isDragging, setIsDragging] = useState(false);
  const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false); // hover 상태 추가

  const getOperationInfo = (isOperation: boolean) => {
    return {
      text: isOperation ? '운영중' : '미운영',
      theme: isOperation ? 'green' as const : 'red' as const
    };
  };

  const workshopTypeInfo = ingMap.getWorkshopTypeInfo(workshopType);

  const operationInfo = getOperationInfo(operation);
  const dotDistance = ingMap.getDistance(
    {lat : orderSelectMarkerData?.location.latitude, lng : orderSelectMarkerData?.location.longitude},
    {lat : coordinate.latitude, lng : coordinate.longitude}
  )

  console.log(dotDistance);
  const distanceCal = Boolean(dotDistance) ? format.formatDistance(dotDistance) : '';

  const handleMouseDown = (e: React.MouseEvent) => {
    setDragStartPos({ x: e.clientX, y: e.clientY });
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const deltaX = Math.abs(e.clientX - dragStartPos.x);
    const deltaY = Math.abs(e.clientY - dragStartPos.y);
    
    // 5픽셀 이상 움직이면 드래그로 간주
    if (deltaX > 5 || deltaY > 5) {
      setIsDragging(true);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // 이벤트 버블링 방지
    
    // 드래그 중이었다면 클릭 이벤트 무시
    if (isDragging) {
      return;
    }
    
    if(isSelectable){
      
      if(handleEvt){
        console.log("!!!!!")
        handleEvt.handleWorkshopSelect(data, orderSelectMarkerData)
        
      }
    } else {
      console.log("!1234124")
      handleEvt.handleWorkShopBaseSelect(data);
      handleEvt.handleMarkerClickMapMov(coordinate?.latitude, coordinate?.longitude, id, 4);
    }
  };

  return (
      <div
        className={clsx(
          'relative bg-[#fff] shadow-custom rounded-2xl select-none [&+&]:border-t [&+&]:border-solid [&+&]:border-t-gray-20 cursor-pointer hover:bg-coolgray-10',
          selectState && 'before:content-[""] before:rounded-2xl before:absolute before:border-4 before:border-solid before:border-[rgba(0,92,59,1)] before:w-full before:h-full',
        )}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}   // hover 시작
        onMouseLeave={() => setIsHovered(false)}  // hover 종료
        onClick={handleClick}      
      >
        <div 
          className={clsx("p-3 pt-3", address.upmeandong && 'pt-[14px]')}
        >
          <div className={clsx(
            
          )}>
            <div className="flex justify-between items-center gap-4 mb-2">
              <div className="flex items-center justify-between w-full gap-4">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-[24px] h-[24px] bg-[rgba(0,92,59,1)] rounded-full">
                    <Wrench size={16} color="#fff" />
                  </div>
                  <p className={clsx(
                    'font-extrabold text-body-sm-regular text-[rgba(0,92,59,1)] break-keep',
                    isSelectable && "text-blue-600"
                  )}>
                    {name}
                  </p>
                </div>
                <div>
                  <p className="text-body-xs-strong font-extrabold">{distanceCal}</p>
                </div>
              </div>

            </div>
            
            {
              (selectState || isSelectable) && (
                <div className="border border-solid border-coolgray-20 p-2 mb-3 rounded-lg">
                  {phoneNumber && (
                    <div className="text-body-sm-regular">
                      {
                        format.allTypePhoneNum(phoneNumber)
                      }
                    </div>
                  )}
                  {
                    address && (
                      <div className="text-body-sm-regular">
                      {
                        <p>{address.road}</p>

                      }
                    </div>
                    )
                  }
                </div>
              )
            }

            {/* 추가 정보 */}
            
            {/* workshopType과 operation을 MarkerLabel로 표현 */}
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

            

            {/* 탁송신청 모드일 때 선택 안내 */}
            {/* {isSelectable && (
              <div className="mt-2 text-xs text-blue-600 font-medium">
                <p>{distanceCal}</p>
                클릭하여 선택
              </div>
            )} */}
          </div>
        </div>    
      </div>
  )
}

export default WorkshopMarkerContent