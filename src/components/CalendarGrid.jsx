import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, isSameDay, isWithinInterval, format, isToday, addDays } from 'date-fns';

const DAYS_OF_WEEK = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export default function CalendarGrid({ currentDate, startDate, endDate, onDateClick, holidayDays = [] }) {
  const renderCells = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    // Use startOfWeek with weekStartsOn: 1 (Monday)
    const startDateGrid = startOfWeek(monthStart, { weekStartsOn: 1 });
    const endDateGrid = endOfWeek(monthEnd, { weekStartsOn: 1 });

    const dateFormat = "d";
    const rows = [];
    let days = [];
    let day = startDateGrid;
    let formattedDate = "";

    while (day <= endDateGrid) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, dateFormat);
        const cloneDay = day;

        const dayOfWeek = day.getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

        const isCurrentMonth = isSameMonth(day, monthStart);
        const isStart = startDate ? isSameDay(day, startDate) : false;
        const isEnd = endDate ? isSameDay(day, endDate) : false;
        const isInRange = startDate && endDate && isWithinInterval(day, { start: startDate, end: endDate }) && !isStart && !isEnd;
        const isTodayDate = isToday(day);
        const isHoliday = isCurrentMonth && holidayDays.includes(day.getDate());

        days.push(
          <div 
            className={`day-cell-wrapper 
              ${isStart ? 'start-date' : ''} 
              ${isEnd ? 'end-date' : ''} 
              ${isInRange ? 'in-range' : ''}
              ${(!endDate && isStart) ? 'no-end' : ''}`}
            key={day.toString()}
          >
            <div
              className={`day-cell 
                ${!isCurrentMonth ? 'other-month' : ''} 
                ${isStart ? 'start-date' : ''} 
                ${isEnd ? 'end-date' : ''} 
                ${isTodayDate ? 'today' : ''}
                ${isWeekend && isCurrentMonth && !isStart && !isEnd ? 'weekend-text' : ''}`}
              onClick={() => isCurrentMonth && onDateClick(cloneDay)}
            >
              {formattedDate}
              {/* Show a small dot if today is a holiday */}
              {isHoliday && <span className="holiday-dot"></span>}
            </div>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="days-grid" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }
    return rows;
  };

  return (
    <>
      <div className="days-of-week">
        {DAYS_OF_WEEK.map((day) => (
          <div key={day} className={(day === 'SAT' || day === 'SUN') ? 'weekend-text' : ''}>{day}</div>
        ))}
      </div>
      <div className="calendar-grid">
        {renderCells()}
      </div>
    </>
  );
}
