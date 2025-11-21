import { APIS } from "@/app/api";
import { IGetReqSummaryQueries } from "@/app/api/customers/v1/summary";
import ReactDateRangePicker from "@/components/common/calendar/calendar";
import LimitTags from "@/components/common/input/LimitTags";
import { Checkbox, FormControlLabel, FormGroup } from "@mui/material";
import React, { useEffect, useCallback, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import dayjs from 'dayjs';
import clsx from "clsx";
import FilterBox from "./FilterBox";
import { Move, Settings, X } from "lucide-react";

function Filter({ 
  onFilterChange, 
  onClose,
  initValues, 
  className ='',
  currentFilterData,
  mapDashboard,
} : any) {
  const debounceTimeoutRef = useRef<any>(null);
  const { control, watch, setValue, getValues } = useForm({
    defaultValues: currentFilterData
  });

  const debouncedApiCall = useCallback(() => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }
    
    debounceTimeoutRef.current = setTimeout(() => {
      const currentValues = getValues();
      
      if (currentValues.from && currentValues.to && onFilterChange) {
        console.log('API 호출:', currentValues);
        onFilterChange(currentValues);
      }
    }, 500);
  }, [onFilterChange, getValues]);

  useEffect(() => {
    const initialValues = getValues();
    if (initialValues.from && initialValues.to && onFilterChange) {
      onFilterChange(initialValues);
    }
  }, []);

  useEffect(() => {
    if (currentFilterData) {
      Object.keys(currentFilterData).forEach((key) => {
        setValue(key as any, currentFilterData[key]);
      });
    }
  }, [currentFilterData, setValue]);

  const handleDateChange = useCallback((startDate: Date | null, endDate: Date | null) => {
    if (startDate && endDate) {
      setValue('from', dayjs(startDate).format('YYYYMMDD'));
      setValue('to', dayjs(endDate).format('YYYYMMDD'));
      
      setTimeout(() => {
        const currentValues = getValues();
        if (onFilterChange) {
          console.log('날짜 변경 API 호출:', currentValues);
          onFilterChange(currentValues);
        }
      }, 0);
    }
  }, [setValue, getValues, onFilterChange]);

  const handleOtherFieldChange = useCallback(() => {
    debouncedApiCall();
  }, [debouncedApiCall]);

  //  고객사 초기화
  const handleResetSummary = useCallback(() => {
    setValue('summary', []);
    handleOtherFieldChange();
  }, [setValue, handleOtherFieldChange]);

  //  고객사 기준 오더 상태 초기화
  const handleResetStatus = useCallback(() => {
    setValue('status', []);
    handleOtherFieldChange();
  }, [setValue, handleOtherFieldChange]);

  return (
    <div className={clsx(
      'bg-[#fff] shadow-xl shadow-gray-30 border border-solid border-coolgray-20 rounded-lg',
      className
    )}>
      <div className="h-[60px] flex items-center border-b border-solid border-b-gray-20 justify-between">
        <div className="flex items-center px-4">
          <p className="inline-flex items-center gap-2 text-heading-xs-strong font-extrabold"><Settings /> 필터</p>
        </div>
        <div className="px-4 flex items-center gap-3">
          <div>
            <Move size={20} />
          </div>
          <button className="" onClick={onClose}>
            <X />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-6 p-4">
        {
          mapDashboard?.transportRequestMode !== true && (
            <FilterBox title={'기간선택'}>
              <div className="flex gap-1">
                <Controller
                  name="from"
                  control={control}
                  render={({ field }) => (
                    <ReactDateRangePicker
                      onDateChange={handleDateChange}
                      value={{
                        start: watch('from') ? dayjs(watch('from'), 'YYYYMMDD').toDate() : null,
                        end: watch('to') ? dayjs(watch('to'), 'YYYYMMDD').toDate() : null
                      }}
                    />
                  )}
                />
                <div className="flex border border-solid border-coolgray-30 rounded-[4px] h-[36px]">
                  <button 
                    type="button" 
                    className="inline-flex h-full justify-center w-[40px] text-center items-center py-1 text-body-xs-regular [&+&]:border-l [&+&]:border-coolgray-30 border-solid "
                    onClick={() => {
                      const today = dayjs();
                      handleDateChange(today.toDate(), today.toDate());
                    }}
                  >
                    오늘
                  </button>
                  <button 
                    type="button" 
                    className="inline-flex h-full justify-center w-[40px] text-center items-center py-1 text-body-xs-regular [&+&]:border-l [&+&]:border-coolgray-30 border-solid "
                    onClick={() => {
                      const today = dayjs();
                      const oneWeekAgo = today.subtract(7, 'day');
                      handleDateChange(oneWeekAgo.toDate(), today.toDate());
                    }}
                  >
                    1주일
                  </button>
                  
                  <button 
                    type="button" 
                    className="inline-flex h-full justify-center w-[40px] text-center items-center py-1 text-body-xs-regular [&+&]:border-l [&+&]:border-coolgray-30 border-solid "
                    onClick={() => {
                      const today = dayjs();
                      const oneMonthAgo = today.subtract(30, 'day');
                      handleDateChange(oneMonthAgo.toDate(), today.toDate());
                    }}
                  >
                    1개월
                  </button>
                </div>
              </div>
            </FilterBox>
          )
        }
        
        {
          mapDashboard?.transportRequestMode !== true && (
            <>
              <FilterBox
                title={'수리계정(중)'}
                className={'mb-[-16px]'}
              >
                <FormGroup className='flex flex-row'>
                  <Controller
                    name="IRREGULAR"
                    control={control}
                    render={({ field }) => (
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={field.value}
                            onChange={(e) => {
                              field.onChange(e);
                              handleOtherFieldChange();
                            }}
                          />
                        }
                        label={<span style={{ fontSize: '14px' }}>비정기</span>}
                      />
                    )}
                  />
                  
                  <Controller
                    name="REGULAR"
                    control={control}
                    render={({ field }) => (
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={field.value}
                            onChange={(e) => {
                              field.onChange(e);
                              handleOtherFieldChange();
                            }}
                          />
                        }
                        label={<span style={{ fontSize: '14px' }}>정기</span>}
                      />
                    )}
                  />
                </FormGroup>
              </FilterBox>
              {/* <FilterBox
                title={'지역'}
                className={'mb-[-16px]'}
              >
                <FormGroup className='flex flex-row'>
                  <Controller
                    name="REGION_TYPE"
                    control={control}
                    render={({ field }) => {
                      const selectedRegions = field.value || [];
                      const isAll = selectedRegions.includes('ALL');
                      
                      return (
                        <>
                          <FormControlLabel
                            control={
                              <Checkbox 
                                checked={isAll}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    field.onChange(['ALL']);
                                    handleOtherFieldChange();
                                  }
                                }}
                              />
                            }
                            label={<span style={{ fontSize: '14px' }}>전국</span>}
                          />
                          
                          <FormControlLabel
                            control={
                              <Checkbox 
                                checked={!isAll && selectedRegions.includes('CENTRAL')}
                                onChange={(e) => {
                                  if (isAll) {
                                    field.onChange(['CENTRAL']);
                                  } else {
                                    const newRegions = e.target.checked 
                                      ? [...selectedRegions, 'CENTRAL']
                                      : selectedRegions.filter(r => r !== 'CENTRAL');
                                    field.onChange(newRegions.length ? newRegions : ['ALL']);
                                  }
                                  handleOtherFieldChange();
                                }}
                              />
                            }
                            label={<span style={{ fontSize: '14px' }}>중부</span>}
                          />

                          <FormControlLabel
                            control={
                              <Checkbox 
                                checked={!isAll && selectedRegions.includes('SOUTHERN')}
                                onChange={(e) => {
                                  if (isAll) {
                                    field.onChange(['SOUTHERN']);
                                  } else {
                                    const newRegions = e.target.checked 
                                      ? [...selectedRegions, 'SOUTHERN']
                                      : selectedRegions.filter(r => r !== 'SOUTHERN');
                                    field.onChange(newRegions.length ? newRegions : ['ALL']);
                                  }
                                  handleOtherFieldChange();
                                }}
                              />
                            }
                            label={<span style={{ fontSize: '14px' }}>남부</span>}
                          />

                          <FormControlLabel
                            control={
                              <Checkbox 
                                checked={!isAll && selectedRegions.includes('METROPOLITAN')}
                                onChange={(e) => {
                                  if (isAll) {
                                    field.onChange(['METROPOLITAN']);
                                  } else {
                                    const newRegions = e.target.checked 
                                      ? [...selectedRegions, 'METROPOLITAN']
                                      : selectedRegions.filter(r => r !== 'METROPOLITAN');
                                    field.onChange(newRegions.length ? newRegions : ['ALL']);
                                  }
                                  handleOtherFieldChange();
                                }}
                              />
                            }
                            label={<span style={{ fontSize: '14px' }}>수도권</span>}
                          />
                        </>
                      );
                    }}
                  />
                </FormGroup>
              </FilterBox> */}

              <FilterBox 
                title={'고객사'}
                onReset={handleResetSummary}
              >
                <Controller
                  name="summary"
                  control={control}
                  render={({ field }) => (
                    <LimitTags
                      options={
                        initValues.summary?.map((item: any) => ({
                          title: item.name,
                          id: item.id
                        })) || []
                      }
                      sx={{width:'100%', height:'100%'}}
                      className='[&>div]:h-full'
                      
                      value={field.value}
                      onChange={(event: any, newValue: any) => {
                        field.onChange(newValue);
                        handleOtherFieldChange();
                      }}
                    />
                  )}
                />
              </FilterBox>

              <FilterBox 
                title={'고객사 기준 오더 상태'}
                onReset={handleResetStatus}
              >
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <LimitTags
                      options={
                        initValues.status?.map((item: any) => ({
                          title: item.key,
                          id: item.value
                        })) || []
                      }
                      sx={{width:'100%'}}
                      value={field.value || []}
                      onChange={(event: any, newValue: any) => {
                        field.onChange(newValue);
                        handleOtherFieldChange();
                      }}
                    />
                  )}
                />
              </FilterBox>
            </>
          )
        }
      </div>
    </div>
  );
}

export default Filter;