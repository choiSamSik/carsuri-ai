import Draggable from "react-draggable"
import WorkshopTypeFilter from "../WorkshopTypeFilter"
import clsx from "clsx"

const WindowWorkshopTypeFilter = ({
  onClose,
  initValues,
  selectedTypes,
  onTypeChange,
  className
} : any) => {
  return (
    <Draggable defaultPosition={{x: 0, y: 0}}>
      <div className={clsx(
        'absolute z-[100]',
        className
      )}>
        <WorkshopTypeFilter 
          onClose={onClose}
          initValues={initValues}
          selectedTypes={selectedTypes}
          onTypeChange={onTypeChange}
        />
      </div>
    </Draggable>    
  )
}

export default WindowWorkshopTypeFilter