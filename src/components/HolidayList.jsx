import '../styles/HolidayList.css';

/* Month names for display */
const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

/* Format date like "26 Jan" */
function formatHolidayDate(day, month) {
  return `${day} ${MONTH_NAMES[month - 1]}`;
}

export default function HolidayList({ holidays, loading, viewingYear, viewingMonth, usingApi, currentYear }) {

  return (
    <div className="holiday-list">

      {/* Section title + data source badge */}
      <div className="holiday-list-title">
        🇮🇳 Holidays in {MONTH_NAMES[viewingMonth - 1]} {viewingYear}

        {usingApi
          ? <span className="data-source-badge api">Live API</span>
          : <span className="data-source-badge fallback">Local Data</span>
        }
      </div>

      {/* Loading state */}
      {loading && (
        <div className="holiday-loading">
          Loading holidays from Calendarific API...
        </div>
      )}

      {/* Empty state */}
      {!loading && holidays.length === 0 && (
        <div className="holiday-list-empty">
          No holidays this month.
        </div>
      )}

      {/* Holiday cards list */}
      {!loading && (
        <div className="holiday-items-row">
          {holidays.map((holiday, index) => (
            <div className="holiday-item" key={index}>

              {/* Date badge */}
              <span className={`holiday-date-badge ${holiday.type === 'festival' ? 'festival' : ''}`}>
                {formatHolidayDate(holiday.day, holiday.month)}
              </span>

              {/* Holiday name */}
              <span className="holiday-name">
                {holiday.name}
              </span>

              {/* Type label */}
              <span className={`holiday-type-tag ${holiday.type}`}>
                {holiday.type === 'national'   ? 'National'   :
                 holiday.type === 'festival'   ? 'Festival'   :
                 holiday.type === 'observance' ? 'Observance' : ''}
              </span>

            </div>
          ))}
        </div>
      )}

      {/* Note when API is not used */}
      {!usingApi && !loading && (
        <div className="holiday-year-note">
          Add your Calendarific API key in the <strong>.env</strong> file to load live Indian holidays for any year.
        </div>
      )}

    </div>
  );
}