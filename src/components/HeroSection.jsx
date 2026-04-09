import { format } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function HeroSection({ currentDate, prevMonth, nextMonth, theme }) {
  const { image, label } = theme;

  return (
    <div className="calendar-hero-container">
      <div 
        className="calendar-hero"
        style={{ 
          backgroundImage: `url(${image})`,
          transition: 'background-image 0.5s ease-in-out'
        }}
      >
        <svg className="hero-wave" preserveAspectRatio="none" viewBox="0 0 1000 250" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,80 Q 200,80 350,180 T 600,180 Q 800,50 1000,50 L 1000,250 L 0,250 Z" fill="var(--wave-color, #0ea5e9)" />
          <path d="M0,150 L 250,220 Q 300,230 350,210 L 480,140 Q 550,100 620,150 L 780,240 Q 850,280 1000,100 L 1000,250 L 0,250 Z" fill="#ffffff" />
        </svg>

        <div className="calendar-hero-overlay">
          <div className="calendar-hero-nav">
            <button onClick={prevMonth} className="hero-nav-btn" aria-label="Previous month">
              <ChevronLeft size={20} />
            </button>
            <div className="calendar-hero-year">{format(currentDate, 'yyyy')}</div>
            <button onClick={nextMonth} className="hero-nav-btn" aria-label="Next month">
              <ChevronRight size={20} />
            </button>
          </div>
          <div className="calendar-hero-month">{format(currentDate, 'MMMM')}</div>
          <div className="calendar-hero-label">{label}</div>
        </div>
      </div>
    </div>
  );
}
