"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  DAYS_OF_WEEK,
  MONTHS,
  getDaysInMonth,
  getFirstDayOfMonth,
  isHoliday,
  isSameDay,
  isDateInRange,
  MONTH_IMAGES,
  daysBetween,
  AppEvent,
} from "@/lib/calendar";

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

interface CalendarProps {
  isDark: boolean;
  month: number;
  year: number;
  onMonthChange: (month: number, year: number) => void;
  range: DateRange;
  setRange: (r: DateRange) => void;
  events: AppEvent[];
}

export default function WallCalendar({ isDark, month, year, onMonthChange, range, setRange, events }: CalendarProps) {
  const today = new Date();

  const [hoverDay, setHoverDay]       = useState<number | null>(null);
  const [isSelectingEnd, setSelEnd]   = useState(false);
  const [mounted, setMounted]         = useState(false);
  const [flipKey, setFlipKey]         = useState(0);
  const [imgSwitching, setImgSwitching] = useState(false);
  const prevMonthRef                  = useRef(month);

  useEffect(() => { setMounted(true); }, []);

  // Trigger image crossfade animation when month changes
  useEffect(() => {
    if (prevMonthRef.current !== month) {
      setImgSwitching(true);
      const t = setTimeout(() => setImgSwitching(false), 350);
      prevMonthRef.current = month;
      return () => clearTimeout(t);
    }
  }, [month]);

  // Handle external clear
  useEffect(() => {
    if (!range.start && !range.end) {
      setSelEnd(false);
      setHoverDay(null);
    }
  }, [range]);

  const navigate = (dir: -1 | 1) => {
    setFlipKey((k) => k + 1);
    let m = month + dir;
    let y = year;
    if (m < 0)  { m = 11; y--; }
    if (m > 11) { m = 0;  y++; }
    onMonthChange(m, y);
  };

  const handleSingleClick = (day: number) => {
    const clicked = new Date(year, month, day);

    if (isSelectingEnd && range.start) {
      // Finish range
      const s = range.start;
      const finalStart = clicked < s ? clicked : s;
      const finalEnd   = clicked < s ? s : clicked;
      setRange({ start: finalStart, end: finalEnd });
      setSelEnd(false);
      setHoverDay(null);
    } else {
      // Single selection
      setRange({ start: clicked, end: null });
      setSelEnd(false);
      setHoverDay(null);
    }
  };

  const handleDoubleClick = (day: number) => {
    const clicked = new Date(year, month, day);
    setRange({ start: clicked, end: null });
    setSelEnd(true);
    setHoverDay(null);
  };

  const getDayClass = (day: number): string => {
    const date    = new Date(year, month, day);
    const isToday = isSameDay(date, today);
    const dow     = date.getDay(); // 0=Sun
    const weekend = dow === 0 || dow === 6;
    const holiday = isHoliday(day, month);

    let cls = "day";
    if (weekend) cls += " weekend-day";
    if (holiday) cls += " is-holiday";
    if (isToday) cls += " today";

    const { start, end } = range;

    if (start && end) {
      const startD  = isSameDay(date, start);
      const endD    = isSameDay(date, end);
      const sameDay = isSameDay(start, end);

      if (sameDay && startD) {
        cls += " range-s range-e";
      } else if (startD) {
        cls += " range-s";
      } else if (endD) {
        cls += " range-e";
      } else if (isDateInRange(date, start, end)) {
        cls += " in-range";
      }
    } else if (start && !end) {
      if (isSameDay(date, start)) {
        if (isSelectingEnd) {
          cls += " range-s";
        } else {
          cls += " single-selected";
        }
      } else if (isSelectingEnd && hoverDay !== null) {
        const hDate = new Date(year, month, hoverDay);
        const lo = hDate >= start ? start : hDate;
        const hi = hDate >= start ? hDate : start;
        if (date > lo && date < hi) cls += " hover-preview";
      }
    }

    return cls;
  };

  const heroImg   = MONTH_IMAGES[month];
  const hasRange  = !!(range.start && range.end);
  const rangeCount = hasRange ? daysBetween(range.start!, range.end!) : 0;
  const daysInMonth = getDaysInMonth(month, year);
  const firstDay    = getFirstDayOfMonth(month, year);

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  if (!mounted) {
    return null; // Prevents hydration mismatch
  }

  return (
    <div style={{ width: "100%", maxWidth: 500 }}>
      {/* ── Calendar Card ── */}
      <div className="cal-card" id="calendar-card">

        {/* Spiral Binding */}
        <div className="binding" aria-hidden="true">
          {Array.from({ length: 13 }).map((_, i) => <div key={i} className="ring" />)}
        </div>

        {/* Hero Photo */}
        <div className="hero-photo">
          <Image
            key={`${month}-${year}`}
            src={heroImg.src}
            alt={heroImg.alt}
            fill
            priority
            sizes="500px"
            className={`hero-img${imgSwitching ? " is-switching" : ""}`}
          />
          <div className="hero-overlay" />
          <div
            className="hero-badge"
            style={{ background: heroImg.accent }}
          >
            <span className="hero-badge-year">{year}</span>
            <span className="hero-badge-month">{MONTHS[month].toUpperCase()}</span>
          </div>
        </div>

        {/* Month Navigation */}
        <div className="month-nav">
          <button
            id="prev-month-btn"
            className="nav-arrow"
            onClick={() => navigate(-1)}
            aria-label="Previous month"
          >
            <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
          </button>

          <h2 className="month-label" key={`${month}-${year}-${flipKey}`}>
            {MONTHS[month]} {year}
          </h2>

          <button
            id="next-month-btn"
            className="nav-arrow"
            onClick={() => navigate(1)}
            aria-label="Next month"
          >
            <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>

        {/* Calendar Grid */}
        <div className="grid-wrap">
          {/* Weekday headers */}
          <div className="weekday-row" role="row">
            {DAYS_OF_WEEK.map((d, i) => (
              <div key={d} className={`wday${i >= 5 ? " weekend" : ""}`} role="columnheader">
                {d}
              </div>
            ))}
          </div>

          {/* Day cells */}
          <div
            className="days-grid"
            role="grid"
            aria-label={`${MONTHS[month]} ${year}`}
            onMouseLeave={() => setHoverDay(null)}
          >
            {cells.map((day, idx) => {
              if (day === null) {
                return <div key={`e-${idx}`} className="day empty" role="gridcell" aria-hidden="true" />;
              }
              const date    = new Date(year, month, day);
              const holiday = isHoliday(day, month);
              const isToday = isSameDay(date, today);

              return (
                <div
                  key={`d-${day}`}
                  id={`day-${year}-${month}-${day}`}
                  className={getDayClass(day)}
                  role="gridcell"
                  tabIndex={0}
                  aria-label={`${day} ${MONTHS[month]} ${year}${holiday ? " (Holiday)" : ""}${isToday ? " (Today)" : ""}`}
                  aria-selected={
                    !!(range.start && isSameDay(date, range.start)) ||
                    !!(range.end && isSameDay(date, range.end))
                  }
                  onClick={() => handleSingleClick(day)}
                  onDoubleClick={() => handleDoubleClick(day)}
                  onMouseEnter={() => isSelectingEnd && setHoverDay(day)}
                  onKeyDown={(e) => e.key === "Enter" && handleSingleClick(day)}
                >
                  <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <span className="day-inner">{day}</span>
                    {events.some(e => e.date === `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`) && (
                      <div className="event-dot" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hint */}
        <p className="hint-bar" style={{ paddingBottom: '16px' }}>
          {!range.start
            ? "Click a day for notes/events, or double-click to select a range"
            : !range.end
            ? (isSelectingEnd ? "Now click the end date" : "Double-click again to start selecting a range")
            : `${rangeCount} day${rangeCount !== 1 ? "s" : ""} selected`}
        </p>

      </div>

    </div>
  );
}
