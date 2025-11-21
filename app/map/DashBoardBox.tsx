import { ingMap } from "@/util/ingmap/util";
import clsx from "clsx";
import { Eye, EyeOff } from "lucide-react";

type BoxStyleType = 'primary' | 'gray' | 'green' | 'purple' | 'strong-red' | 'orange' | 'trans-black' | 'cyan' | 'pink';

const DashBoardBox = ({
  type,
  title,
  count1,
  count2,
  theme,
  className = '',
  isSelected = true,
  onClick
}: {
  type:string
  title: string
  count1: number
  count2?: number
  theme: BoxStyleType
  className?: string
  isSelected?: boolean
  onClick?: () => void
}) => {
  // MarkerLabel의 text 색상만 추출
  const titleColor = {
    'primary': 'text-primary-main',
    'orange': 'text-[rgba(250,84,28,1)]',
    'green': 'text-[rgba(56,158,13,1)]',
    'purple': 'text-[rgba(109,40,217,1)]',
    'strong-red': 'text-[rgba(245,34,45,1)]',
    'cyan': 'text-[rgba(8,145,178,1)]',
    'trans-black': 'text-[rgba(0,0,0,1)]',
    'gray': 'text-[rgba(75,85,99,1)]',
    'pink': 'text-[rgba(190,24,93,1)]'
  };

  const aa = ingMap.getStatusInfo(type); 

  return (
    <button
      onClick={onClick}
      className={clsx(
        className,
        aa.bg,
        'border-[4px] border-solid border-opacity-black-40 shadow-xl shadow-coolgray-20',
        'flex-1 p-2 rounded-xl relative w-[100px] transition-all',
        onClick && 'cursor-pointer hover:shadow-lg',
        !isSelected && 'opacity-40 grayscale'
      )}
    >
      {/* {onClick && (
        <div className="absolute top-1 right-1">
          {isSelected ? (
            <Eye size={14} className="text-[#fff]" strokeWidth={2.5} />
          ) : (
            <EyeOff size={14} className="text-[#fff]" strokeWidth={2.5} />
          )}
        </div>
      )} */}
      
      <p className={clsx('text-body-sm-strong font-extrabold text-[#fff]')}>{title}</p>
      
      <p className="mt-2 text-heading-sm-medium font-extrabold whitespace-nowrap text-[#fff]">
        <span>{count1}</span>
        {count2 && (<> / <span>{count2}</span></>)}
      </p>
    </button>
  )
}

export default DashBoardBox