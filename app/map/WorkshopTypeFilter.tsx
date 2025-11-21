// WorkshopTypeFilter.tsx
import FilterBox from "./FilterBox";
import LimitTags from "@/components/common/input/LimitTags";
import { Controller, useForm } from "react-hook-form";
import { Settings, Wrench, X } from "lucide-react";
import clsx from "clsx";
import { useEffect } from "react";

interface WorkshopTypeFilterProps {
  onClose: () => void;
  className?: string;
  initValues: any;
  selectedTypes: any[];
  onTypeChange: (types: any[]) => void;
}

function WorkshopTypeFilter({ 
  onClose,
  className = '',
  initValues,
  selectedTypes,
  onTypeChange
}: WorkshopTypeFilterProps) {
  const { control, watch, setValue } = useForm({
    defaultValues: {
      workshopTypes: selectedTypes
    }
  });

  useEffect(() => {
    setValue('workshopTypes', selectedTypes);
  }, [selectedTypes, setValue]);

  useEffect(() => {
    const subscription = watch((value) => {
      if (onTypeChange && value.workshopTypes) {
        onTypeChange(value.workshopTypes);
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, onTypeChange]);

  // 초기화 핸들러
  const handleReset = () => {
    setValue('workshopTypes', []);
    onTypeChange([]);
  };

  return (
    <div className={clsx(
      'bg-[#fff] shadow-xl shadow-gray-30 border border-solid border-coolgray-20 rounded-lg w-[360px]',
      className
    )}>
      <div className="h-[60px] flex items-center border-b border-solid border-b-gray-20 justify-between">
        <div className="flex items-center px-4">
          <p className="inline-flex items-center gap-2 text-heading-xs-strong font-extrabold">
            <Wrench /> 정비소 마커 필터
          </p>
        </div>
        <div className="px-4 flex items-center gap-3">
          <button onClick={onClose}>
            <X />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-6 p-4">
        <FilterBox 
          title="정비소 유형"
          onReset={handleReset}
        >
          <Controller
            name="workshopTypes"
            control={control}
            render={({ field }) => (
              <LimitTags
                options={
                  initValues.workshopTypes?.map((item: any) => ({
                    title: item.value,
                    id: item.key
                  })) || []
                }
                sx={{width:'100%'}}
                value={field.value || []}
                onChange={(event: any, newValue: any) => {
                  field.onChange(newValue);
                }}
              />
            )}
          />
        </FilterBox>
      </div>
    </div>
  );
}

export default WorkshopTypeFilter;