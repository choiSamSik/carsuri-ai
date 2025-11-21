import { CustomOverlayMap } from "react-kakao-maps-sdk"
import { MarkerLabel } from "../label"
import clsx from "clsx"
import { useEffect, useState } from "react"
import DotMarker from "./DotMarker"
import { SquareParking } from "lucide-react"

const ZoneMarker = ({
  lat,
  lng,
  name,
  operation,
  onClick,
} : {
  lat:number
  lng:number,
  operation:boolean,
  name:string
  onClick?: () => void
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      <CustomOverlayMap
        position={{
          lat:lat,
          lng:lng
        }}
        zIndex={isHovered ? 20 : 10}
      >
        <div 
          className={clsx("rounded-lg bg-secondary-default shadow-custom absolute", isHovered && '-mt-[3px]')}
          style={{
            // "transform" : "translate(calc(-50% + 3px), -110%)"
          }}
          onClick={onClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className={clsx(
            "flex items-center text-[#fff]",
            isHovered ? "p-1 pr-2 gap-1" : "p-1"
          )}>
            <SquareParking size={14} />
            {isHovered && (
              <p className="font-bold text-body-sm-regular whitespace-nowrap">
                {name}
              </p>
            )}
          </div>
         </div>
         {/* <div className={clsx(
           "w-[6px] h-[6px] rounded-full",
          type === 1 && 'bg-[rgba(49,26,255,1)]',
          type === 3 && 'bg-[rgba(250,84,28,1)]'
        )}></div> */}
      </CustomOverlayMap>
    </>
  )
}

export default ZoneMarker