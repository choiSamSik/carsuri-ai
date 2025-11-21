import clsx from "clsx"
import { CustomOverlayMap } from "react-kakao-maps-sdk"

const DotMarker = ({
  lat,
  lng,
  type,
  className
} : {
  lat:number,
  lng:number
  type:number
  className? : string
}) => {
  return (
    <CustomOverlayMap
      position={{
        lat:lat,
        lng:lng
      }}
    >
      <div key={type + lng} className={clsx(

        "w-[6px] h-[6px] rounded-full",
        type === 1 && 'bg-[rgba(49,26,255,1)]',
        type === 3 && 'bg-[rgba(250,84,28,1)]',
        className
      )}></div>
    </CustomOverlayMap>    
  )
}

export default DotMarker