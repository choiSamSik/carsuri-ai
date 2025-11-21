import React, { useState } from 'react';
import DatePicker, { registerLocale } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Calendar } from 'lucide-react';
import { ko } from 'date-fns/locale'
registerLocale('ko', ko);

interface DateRangePickerProps {
  onDateChange?: (startDate: Date | null, endDate: Date | null) => void;
  initialStartDate?: Date;
  initialEndDate?: Date;
  value?: any;
}

const ReactDateRangePicker: React.FC<DateRangePickerProps> = ({
  onDateChange,
  initialStartDate = new Date(2025, 8, 2), // 9월 2일
  initialEndDate = new Date(2025, 9, 2),   // 10월 2일
  value
}) => {
  const [startDate, setStartDate] = useState<Date | null>(
    value?.start || initialStartDate
  );
  const [endDate, setEndDate] = useState<Date | null>(
    value?.end || initialEndDate
  );

  // 년/월/일 형식으로 포맷팅
  const formatDate = (date: Date | null): string => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}/${month}/${day}`;
  };

  const handleDateChange = (dates: [Date | null, Date | null]) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
    
    // 시작일과 종료일이 모두 선택되었을 때만 콜백 호출
    if (start && end && onDateChange) {
      onDateChange(start, end);
    }
  };

  // value prop이 변경되면 내부 state 업데이트
  React.useEffect(() => {
    if (value?.start) setStartDate(value.start);
    if (value?.end) setEndDate(value.end);
  }, [value]);

  const displayValue = startDate && endDate 
    ? `${formatDate(startDate)} ~ ${formatDate(endDate)}` 
    : startDate 
      ? `${formatDate(startDate)} ~ ` 
      : '날짜 선택';

  return (
    <div className="relative inline-block h-full">
      <DatePicker
        selectsRange
        startDate={startDate}
        endDate={endDate}
        onChange={handleDateChange}
        placeholderText="날짜 선택"
        dateFormat="yyyy/MM/dd" // 년도 포함 형식으로 변경
        customInput={
          <div className="flex items-center gap-2 bg-white border border-solid rounded px-3 py-2 cursor-pointer hover:border-blue-500 transition-colors w-[220px] h-full border-coolgray-30">
            <Calendar size={16} className="text-gray-500" />
            <input 
              type="text" 
              value={displayValue}
              readOnly
              className="flex-1 outline-none cursor-pointer text-sm bg-transparent border-none"
              placeholder="날짜 선택"
            />
          </div>
        }
        popperProps={{
          strategy: "fixed"
        }}
        className="custom-datepicker"
        calendarClassName="custom-calendar"
        dayClassName={(date) => {
          const today = new Date();
          const isToday = date.toDateString() === today.toDateString();
          const isSelected = (startDate && date.toDateString() === startDate.toDateString()) || 
                           (endDate && date.toDateString() === endDate.toDateString());
          const isInRange = startDate && endDate && date >= startDate && date <= endDate;
          
          let className = "custom-day";
          
          if (isToday && !isSelected) {
            className += " today";
          }
          if (isSelected) {
            className += " selected";
          }
          if (isInRange && !isSelected) {
            className += " in-range";
          }
          
          return className;
        }}
        locale="ko"
        showPopperArrow={false}
        showYearDropdown // 년도 드롭다운 표시
        showMonthDropdown // 월 드롭다운 표시
        dropdownMode="select" // 드롭다운 모드
        renderCustomHeader={({
          date,
          changeYear,
          changeMonth,
          decreaseMonth,
          increaseMonth,
          prevMonthButtonDisabled,
          nextMonthButtonDisabled,
        }) => (
          <div>
            {/* 상단에 현재 년월 표시 */}
            <div className="flex items-center justify-between px-2 py-2">
              <button onClick={decreaseMonth} disabled={prevMonthButtonDisabled}>
                {"<"}
              </button>
              
              <div className="text-body-md-strong">
                {date.getFullYear()}년 {date.getMonth() + 1}월
              </div>
              
              <button onClick={increaseMonth} disabled={nextMonthButtonDisabled}>
                {">"}
              </button>
            </div>
            
            {/* 하단에 년도/월 선택 드롭다운 */}
            <div className="flex items-center justify-center gap-2 px-2 py-1 border-t border-gray-200">
              <select 
                value={date.getFullYear()}
                onChange={(e) => changeYear(parseInt(e.target.value))}
                className="px-2 py-1 border rounded text-sm"
              >
                {Array.from({length: 10}, (_, i) => 2020 + i).map(year => (
                  <option key={year} value={year}>{year}년</option>
                ))}
              </select>
              
              <select 
                value={date.getMonth()}
                onChange={(e) => changeMonth(parseInt(e.target.value))}
                className="px-2 py-1 border rounded text-sm"
              >
                {Array.from({length: 12}, (_, i) => (
                  <option key={i} value={i}>{i + 1}월</option>
                ))}
              </select>
            </div>
          </div>
        )}
      />
      
      <style jsx global>{`
       .react-datepicker-wrapper,
       .react-datepicker__input-container {
        height: 100%;
       }
       
       /* 캘린더 커스텀 스타일 */
       .react-datepicker__header {
        background-color: #f8f9fa;
        border-bottom: 1px solid #dee2e6;
       }
       
       .react-datepicker__current-month {
        font-weight: 600;
        font-size: 0.875rem;
       }
       
       .react-datepicker__day--selected,
       .react-datepicker__day--in-selecting-range,
       .react-datepicker__day--in-range {
        background-color: #3b82f6;
        color: white;
       }
       
       .react-datepicker__day--range-start,
       .react-datepicker__day--range-end {
        background-color: #1d4ed8;
        color: white;
       }
      `}</style>
    </div>
  );
};

export default ReactDateRangePicker;