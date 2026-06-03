import { useState } from "react";

const ClendarLite = () => {
  const [date, setDate] = useState(new Date());

  const handlePrevMonth = () => {
    setDate(new Date(date.getFullYear(), date.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setDate(new Date(date.getFullYear(), date.getMonth() + 1, 1));
  };

  const weekdayList = ["日", "一", "二", "三", "四", "五", "六"];

  const datesCountOfMonth = (year: number, month: number) => {
    return new Date(year, month, 0).getDate();
  };

  const dayOfFirstDateMonth = (year: number, month: number) => {
    return new Date(year, month - 1, 1).getDay();
  };

  return (
    <div className="w-md flex flex-col gap-4">
      <div className="w-full flex gap-4 justify-center">
        <button onClick={handlePrevMonth}>&lt;</button>
        <span>
          {date.getFullYear()} 年 {date.getMonth() + 1} 月
        </span>
        <button onClick={handleNextMonth}>&gt;</button>
      </div>
      <div className="grid grid-cols-7">
        {weekdayList.map((weekday, idx) => (
          <div key={`weekday-${idx}`} className="text-center">
            {weekday}
          </div>
        ))}
        {Array.from({
          length: dayOfFirstDateMonth(date.getFullYear(), date.getMonth() + 1),
        }).map((_, idx) => (
          <div key={`prev-month-day-${idx}`} className="text-center">
            {idx + 1}
          </div>
        ))}
        {Array.from({
          length: datesCountOfMonth(date.getFullYear(), date.getMonth() + 1),
        }).map((_, idx) => (
          <div key={`day-${idx}`} className="text-center">
            {idx + 1}
          </div>
        ))}
      </div>
      <div className="clendar__footer"></div>
    </div>
  );
};

export default ClendarLite;
