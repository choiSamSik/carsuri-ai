
import Draggable from "react-draggable"
import Filter from "../Filter"
import clsx from "clsx"

const WindowFilter = ({
  onFilterChange,
  onClose,
  initValues,
  currentFilterData,
  mapDashboard,
  className
} : any) => {
  return (
    <Draggable defaultPosition={{x: 0, y: 0}}>
      <div className={clsx(
        'absolute z-[100]',
        className
      )}>
        <Filter 
          onFilterChange={onFilterChange}
          onClose={onClose}
          initValues={initValues}
          currentFilterData={currentFilterData}
          mapDashboard={mapDashboard}
        />
      </div>
    </Draggable>    
  )
}

export default WindowFilter