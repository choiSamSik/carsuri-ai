import clsx from "clsx";
import DashBoardBox from "./DashBoardBox";
import { ingMap } from '@/util/ingmap/util';

// getStatusInfo를 활용해서 desiredOrder 생성
const desiredOrder = [
  "REGIST",
  "ASSIGN", 
  "COMPLETE",
  "WRITED_REPORT",
  "FINAL_CONFIRM"
].map(type => {
  const info = ingMap.getStatusInfo(type);
  return {
    type,
    title: info.text,
    theme: info.theme,
    info : info
  };
});

const DashBoard = ({ 
  data, 
  selectedStates = [],
  className = '',
  onStateChange 
}: {
  data: any;
  selectedStates?: string[];
  className?: string;
  onStateChange?: (states: string[]) => void;
}) => {
  const apiData = data ? data : [];
  
  const dashboardData = desiredOrder.map(desiredItem => {
    const matchingItem = apiData.find((apiItem: any) => apiItem.workState === desiredItem.type);
    
    return {
      type: desiredItem.type,
      title: matchingItem ? matchingItem.workStateName : desiredItem.title,
      count: matchingItem ? matchingItem.count : 0,
      theme: desiredItem.theme,
      isSelected: selectedStates.includes(desiredItem.type)
    };
  });

  const handleBoxClick = (type: string) => {
    if (!onStateChange) return;
    
    const newStates = selectedStates.includes(type)
      ? selectedStates.filter(s => s !== type)
      : [...selectedStates, type];
    
    onStateChange(newStates);
  };

  return (
    <div className={clsx('flex gap-2', className)}>
      <div className={clsx(
        "bg-red-60 border-red-70 border-[rgba(218,30,40,1)] !border-[rgba(218,30,40,1)]",
        "border-blue-70 border-[rgba(25,118,210,1)] !border-[rgba(25,118,210,1)]",
        "bg-green-60 border-green-70 border-[rgba(25,128,56,1)] !border-[rgba(25,128,56,1)]",
        "bg-purple-60 border-purple-70 border-[rgba(138,63,253,1)] !border-[rgba(138,63,253,1)]",
        "bg-yellow-50"
      )}></div>
      {
        dashboardData.map((item: any, index: number) => {
          return (
            <DashBoardBox
              type={item.type}
              key={`${item.type}-${index}`}
              title={item.title}
              count1={item.count}
              theme={item.theme}
              isSelected={item.isSelected}
              onClick={() => handleBoxClick(item.type)}
            />
          )
        })
      }
    </div>
  )
}

export default DashBoard;