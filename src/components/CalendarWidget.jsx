import { useState, useEffect } from 'react';
import { addMonths, subMonths, isBefore, format } from 'date-fns';
import '../styles/CalendarWidget.css';

import HeroSection from './HeroSection';
import NotesSidebar from './NotesSidebar';
import CalendarGrid from './CalendarGrid';
import HolidayList from './HolidayList';

/* Convert API holiday type → UI type */
function mapApiType(apiTypes) {
  if (!apiTypes || apiTypes.length === 0) return 'observance';

  const typeStr = apiTypes[0].toLowerCase();

  if (typeStr.includes('national') || typeStr.includes('public')) return 'national';
  if (typeStr.includes('common') || typeStr.includes('local')) return 'festival';

  return 'observance';
}

/* Theme + image data for each month */
const MONTH_DATA = [
  { label: 'Cold & Foggy Winter', image: 'https://picsum.photos/id/1018/2000/900', primary: '#4a6fa5', wave: '#4a6fa5', range: '#dbeafe', text: '#1e3a8a' },
  { label: 'Mustard Fields Blooming', image: 'https://picsum.photos/id/1060/2000/900', primary: '#ca8a04', wave: '#ca8a04', range: '#fef9c3', text: '#713f12' },
  { label: 'Spring Bloom & Holi', image: 'https://picsum.photos/id/1080/2000/900', primary: '#d946ef', wave: '#d946ef', range: '#fae8ff', text: '#701a75' },
  { label: 'Scorching Summer Heat', image: 'https://picsum.photos/id/159/2000/900', primary: '#ea580c', wave: '#ea580c', range: '#ffedd5', text: '#7c2d12' },
  { label: 'Peak Summer & Dust Storms', image: 'https://picsum.photos/id/1016/2000/900', primary: '#b45309', wave: '#b45309', range: '#fef3c7', text: '#78350f' },
  { label: 'Monsoon Arrives', image: 'https://picsum.photos/id/192/2000/900', primary: '#0369a1', wave: '#0369a1', range: '#e0f2fe', text: '#0c4a6e' },
  { label: 'Heavy Monsoon Showers', image: 'https://picsum.photos/id/1078/2000/900', primary: '#15803d', wave: '#15803d', range: '#dcfce7', text: '#14532d' },
  { label: 'Lush Monsoon Green', image: 'https://picsum.photos/id/1074/2000/900', primary: '#047857', wave: '#047857', range: '#d1fae5', text: '#064e3b' },
  { label: 'Misty Retreat of Rains', image: 'https://picsum.photos/id/1036/2000/900', primary: '#0891b2', wave: '#0891b2', range: '#cffafe', text: '#155e75' },
  { label: 'Golden Post-Monsoon Skies', image: 'https://picsum.photos/id/1022/2000/900', primary: '#c2410c', wave: '#c2410c', range: '#ffedd5', text: '#7c2d12' },
  { label: 'Diwali Festival & Cool Nights', image: 'https://picsum.photos/id/1023/2000/900', primary: '#7c3aed', wave: '#7c3aed', range: '#ede9fe', text: '#4c1d95' },
  { label: 'Winter Fog & Cold Nights', image: 'https://picsum.photos/id/1015/2000/900', primary: '#b91c1c', wave: '#b91c1c', range: '#fee2e2', text: '#7f1d1d' },
];

export default function CalendarWidget() {

  /* Current visible month */
  const [currentDate, setCurrentDate] = useState(new Date());

  /* Date range selection */
  const [startDate, setStartDate] = useState(null);
  const [endDate,   setEndDate]   = useState(null);

  /* Notes (saved per month) */
  const [notes, setNotes] = useState('');

  /* Holiday API states */
  const [apiHolidays, setApiHolidays] = useState(null);
  const [holidayLoading, setHolidayLoading] = useState(false);
  const [usingApi, setUsingApi] = useState(false);

  const viewingYear  = currentDate.getFullYear();
  const viewingMonth = currentDate.getMonth() + 1;
  const CURRENT_YEAR = new Date().getFullYear();

  /* Unique key for storing notes per month */
  const storageKey = `calendar_notes_${format(currentDate, 'yyyy_MM')}`;

  /* Load notes from localStorage */
  useEffect(() => {
    const savedNotes = localStorage.getItem(storageKey);
    setNotes(savedNotes || '');
  }, [storageKey]);

  /* Save notes to localStorage */
  const handleNotesChange = (e) => {
    const text = e.target.value;
    setNotes(text);
    localStorage.setItem(storageKey, text);
  };

  /* Fetch holidays from API */
  useEffect(() => {

    const apiKey = import.meta.env.VITE_HOLIDAY_API_KEY;

    // If no API key → fallback mode
    if (!apiKey || apiKey === 'your_key_here') {
      setApiHolidays(null);
      setUsingApi(false);
      return;
    }

    setHolidayLoading(true);

    const url = `https://calendarific.com/api/v2/holidays?api_key=${apiKey}&country=IN&year=${viewingYear}`;

    fetch(url)
      .then(response => response.json())
      .then(data => {
        if (data.response && data.response.holidays) {
          setApiHolidays(data.response.holidays);
          setUsingApi(true);
        } else {
          console.warn('API error');
          setApiHolidays(null);
          setUsingApi(false);
        }
        setHolidayLoading(false);
      })
      .catch(error => {
        console.error('API failed:', error);
        setApiHolidays(null);
        setUsingApi(false);
        setHolidayLoading(false);
      });

  }, [viewingYear]);

  /* Month navigation */
  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  /* Date click logic (range selection) */
  const onDateClick = (day) => {
    if (!startDate) {
      setStartDate(day);
      setEndDate(null);
    } else if (startDate && !endDate) {
      if (isBefore(day, startDate)) {
        setEndDate(startDate);
        setStartDate(day);
      } else {
        setEndDate(day);
      }
    } else {
      setStartDate(day);
      setEndDate(null);
    }
  };

  /* Filter holidays for current month */
  let currentMonthHolidays = [];

  if (apiHolidays) {
    currentMonthHolidays = apiHolidays
      .filter(h => h.date.datetime.month === viewingMonth)
      .map(h => ({
        day:   h.date.datetime.day,
        month: h.date.datetime.month,
        name:  h.name,
        type:  mapApiType(h.type),
      }))
      .sort((a, b) => a.day - b.day);
  }

  /* Extract only day numbers for marking calendar */
  const holidayDays = currentMonthHolidays.map(h => h.day);

  /* Current theme based on month */
  const theme = MONTH_DATA[currentDate.getMonth()];

  return (
    <div
      className="calendar-widget"
      style={{
        '--primary-color': theme.primary,
        '--range-color':   theme.range,
        '--accent-text':   theme.text,
        '--wave-color':    theme.wave,
        transition: 'all 0.5s ease',
      }}
    >
      {/* Decorative pin */}
      <div className="hanging-pin"></div>

      {/* Page flip animation wrapper */}
      <div className="calendar-page-flip calendar-content-wrapper" key={currentDate.toISOString()}>

        {/* Top hero section */}
        <HeroSection
          currentDate={currentDate}
          prevMonth={prevMonth}
          nextMonth={nextMonth}
          theme={theme}
        />

        <div className="calendar-body">
          {/* Notes sidebar */}
          <NotesSidebar
            notes={notes}
            handleNotesChange={handleNotesChange}
          />

          {/* Calendar grid */}
          <div className="calendar-grid-section">
            <CalendarGrid
              currentDate={currentDate}
              startDate={startDate}
              endDate={endDate}
              onDateClick={onDateClick}
              holidayDays={holidayDays}
            />
          </div>
        </div>

        {/* Holiday list section */}
        <HolidayList
          holidays={currentMonthHolidays}
          loading={holidayLoading}
          viewingYear={viewingYear}
          viewingMonth={viewingMonth}
          usingApi={usingApi}
          currentYear={CURRENT_YEAR}
        />

      </div>
    </div>
  );
}