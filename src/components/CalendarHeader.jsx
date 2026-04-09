import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CalendarHeader({ prevMonth, nextMonth }) {
  return (
    <div className="calendar-header">
      <button className="nav-button" onClick={prevMonth} aria-label="Previous month">
        <ChevronLeft size={24} />
      </button>
      <button className="nav-button" onClick={nextMonth} aria-label="Next month">
        <ChevronRight size={24} />
      </button>
    </div>
  );
}
