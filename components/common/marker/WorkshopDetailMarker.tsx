// WorkshopDetailMarker.tsx
import { CustomOverlayMap, Roadview } from "react-kakao-maps-sdk"
import { memo } from "react"

interface WorkshopDetailMarkerProps {
  coordinate: {
    latitude: number;
    longitude: number;
  };
}

const WorkshopDetailMarker = memo(({ coordinate }: WorkshopDetailMarkerProps) => {
  return (
    <CustomOverlayMap
      position={{
        lat: coordinate?.latitude,
        lng: coordinate?.longitude
      }}
      zIndex={1000}
    >
      <div className="w-[200px] h-[200px]">
       
      </div>
    </CustomOverlayMap>
  )
})

WorkshopDetailMarker.displayName = 'WorkshopDetailMarker'

export default WorkshopDetailMarker