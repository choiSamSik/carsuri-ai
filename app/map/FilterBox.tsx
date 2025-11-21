import clsx from "clsx";
import { RotateCcw } from "lucide-react";

const FilterBox = ({
  title, 
  children, 
  className,
  onReset
}: {
  title: string | React.ReactNode
  children: React.ReactNode
  className?: string
  onReset?: () => void
}) => {
  return (
    <div className={clsx("flex flex-col gap-2 [&+&]:border-t [&+&]:border-solid [&+&]:border-t-gray-20 [&+&]:pt-3", className)}>
      <div className="flex items-center justify-between">
        <div className="text-body-md-strong w-full">{title}</div>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1 text-body-xs-regular text-gray-60 hover:text-gray-90 transition-colors text-ellipsis whitespace-nowrap"
          >
            <RotateCcw size={14} />
            <span>초기화(전체선택)</span>
          </button>
        )}
      </div>
      {children}
    </div>
  )
}

export default FilterBox