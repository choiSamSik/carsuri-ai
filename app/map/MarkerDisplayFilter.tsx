// MarkerDisplayFilter.tsx
import { CarFront, Eye, Settings, Wrench } from "lucide-react";
import clsx from "clsx";
import RegionFilter from "./RegionFilter";
import WindowWorkshopTypeFilter from "./CompWindows/WindowWorkshopTypeFilter";
import { Switch, FormControlLabel } from "@mui/material";  //  MUI Switch import

interface MarkerDisplayFilterProps {
  filterTacData: any;
  transportRequestMode: boolean;
  onFilterChange: (filterData: any) => void;
  selectedWorkshopTypes: any[];
  workshopTypeFilterOpen: boolean;
  setWorkshopTypeFilterOpen: (open: boolean) => void;
  handleWorkshopTypeChange: (types: any[]) => void;
  initValues: any;
  className?: string;
  isWorkshopSimplified: boolean;
  setIsWorkshopSimplified: (value: boolean) => void;
}

const MarkerDisplayFilter = ({
  filterTacData,
  transportRequestMode,
  onFilterChange,
  selectedWorkshopTypes,
  workshopTypeFilterOpen,
  setWorkshopTypeFilterOpen,
  handleWorkshopTypeChange,
  initValues,
  className,
  isWorkshopSimplified,
  setIsWorkshopSimplified
}: MarkerDisplayFilterProps) => {
  return (
    <div className={clsx(
      "min-h-[28px] flex flex-row items-center absolute left-1/2 -translate-x-1/2 z-10 bg-[#fff] px-3 rounded-lg shadow-xl shadow-opacity-black-20",
      className,
      transportRequestMode && 'border-[2px] border-solid border-[rgba(0,92,59,1)] min-h-[32px] shadow-opacity-black-10'
    )}>
      <p className="flex items-center gap-1 text-body-xs-strong mr-1">
        <Eye size={16} className="text-gray-70" strokeWidth={2.5} />
        마커 표시 -
      </p>
      
      <div className="flex gap-4 items-center">
        {/* 오더마커 */}
        <dl className={clsx("flex items-center", transportRequestMode && '!hidden')}>
          <dt className="flex items-center gap-1 bg-primary-dark px-1 pr-2 rounded-xl">
            <div className="flex p-0.5 items-center bg-primary-dark rounded-full w-[16px] h-[16px]">
              <CarFront size={20} color="#fff" />
            </div>
            <span className='text-body-xs-regular font-extrabold text-[#fff]'>오더마커</span>
          </dt>
          <dd>
            <RegionFilter
              selectedRegion={filterTacData.REGION_TYPE}
              onChange={(regions) => {
                const newFilterData = {
                  ...filterTacData,
                  REGION_TYPE: regions
                };
                onFilterChange(newFilterData);
              }}
            />
          </dd>
        </dl>

        {/* 정비마커 */}
        <dl className="flex items-center gap-1">
          <dt className="flex items-center gap-1 bg-[rgba(0,92,59,1)] px-1 pr-2 rounded-xl">
            <div className="flex p-0.5 items-center justify-center w-[16px] h-[16px] bg-[rgba(0,92,59,1)] rounded-full">
              <Wrench size={20} color="#fff" />
            </div>
            <span className='text-body-xs-regular font-extrabold text-[#fff]'>정비소 마커</span>
          </dt>
          
          <dd className="relative group">
            <button 
              className="text-body-xs-strong inline-flex items-center gap-1 hover:text-primary-dark"
              onClick={() => setWorkshopTypeFilterOpen(true)}
            >
              <Settings size={12} /> 유형선택 
              {selectedWorkshopTypes.length > 0 && (
                <span className="bg-[#ffca27] w-[20px] h-[20px] inline-flex items-center justify-center rounded text-body-xs-strong font-extrabold">
                  {selectedWorkshopTypes.length}
                </span>
              )}
            </button>
            
            {/* 말풍선 - 호버 시에만 표시 */}
            {selectedWorkshopTypes.length > 0 && (
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 whitespace-nowrap pointer-events-none">
                <div className="bg-[#ffca27] rounded-lg px-3 py-2 shadow-lg">
                  <div className="flex gap-1">
                    {selectedWorkshopTypes.map((type: any, index: number) => (
                      <span 
                        key={index}
                        className="inline-flex items-center text-body-xs-strong font-extrabold"
                      >
                        {type.title}
                        {index < selectedWorkshopTypes.length - 1 && ', '}
                      </span>
                    ))}
                  </div>
                </div>
                {/* 말풍선 꼬리 */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[6px] border-l-transparent border-r-transparent border-b-[#ffca27]"></div>
              </div>
            )}

            {/* 정비소 유형 필터 */}
            {workshopTypeFilterOpen && (
              <WindowWorkshopTypeFilter
                onClose={() => setWorkshopTypeFilterOpen(false)}
                initValues={initValues}
                selectedTypes={selectedWorkshopTypes}
                onTypeChange={handleWorkshopTypeChange}
                className="right-[-150px] top-[35px]"
              />
            )}
          </dd>
        </dl>

        {/* MUI Switch 사용 */}
        {transportRequestMode && (
          <div className="flex items-center pl-2 border-l border-solid border-gray-30">
            <FormControlLabel
              control={
                <Switch
                  checked={isWorkshopSimplified}
                  onChange={(e) => setIsWorkshopSimplified(e.target.checked)}
                  size="small"
                  sx={{
                    '& .MuiSwitch-switchBase.Mui-checked': {
                      color: 'rgba(0,92,59,1)',
                    },
                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                      backgroundColor: 'rgba(0,92,59,1)',
                    },
                  }}
                />
              }
              labelPlacement="start"
              label={<span className={"text-body-xs-strong"}>정비소 마커좀 요약해주세요!</span>}
              sx={{
                display:'inline-flex',
                marginLeft:0,
                '& .MuiFormControlLabel-label':{
                  lineHeight: 0
                }
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default MarkerDisplayFilter;