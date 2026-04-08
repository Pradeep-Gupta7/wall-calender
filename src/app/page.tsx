"use client";

import { useEffect, useState } from "react";
import { TopBar } from "@/components/TopBar";
import WallCalendar from "@/components/WallCalendar";
import SidePanel from "@/components/SidePanel";
import LiveClock from "@/components/LiveClock";
import { AppEvent, storage } from "@/lib/calendar";

export default function Home() {
  const today = new Date();
  const [isDark, setIsDark] = useState(false);
  const [month, setMonth]   = useState(today.getMonth());
  const [year, setYear]     = useState(today.getFullYear());
  
  const [range, setRange] = useState<{ start: Date | null; end: Date | null }>({ start: null, end: null });
  const [events, setEvents] = useState<AppEvent[]>([]);

  useEffect(() => {
    setEvents(storage.getEvents());
    const saved = localStorage.getItem("cal_theme");
    if (saved === "dark") {
      setIsDark(true);
      document.documentElement.setAttribute("data-theme", "dark");
    }

    // Auto-clear selection when clicking outside calendar panes
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement;
      if (
        !target.closest('#calendar-card') && 
        !target.closest('.side-card') &&
        !target.closest('.modal-content') &&
        !target.closest('.modal-overlay') &&
        !target.closest('.create-event-btn') &&
        !target.closest('.mobile-fab-create')
      ) {
        setRange({ start: null, end: null });
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
    localStorage.setItem("cal_theme", next ? "dark" : "light");
  };

  const handleMonthChange = (m: number, y: number) => {
    setMonth(m);
    setYear(y);
  };

  const clearRange = () => {
    setRange({ start: null, end: null });
  };

  return (
    <div className="app-shell">
      {/* Animated background blobs */}
      <div className="app-bg" aria-hidden="true" />

      {/* Top nav */}
      <TopBar isDark={isDark} onToggle={toggleTheme} />

      {/* Hero heading */}
      <div className="page-hero">
        <h1 className="interactive-heading">
          Your Personal <span>Calendar</span> Experience
        </h1>
        <p className="interactive-caption">Organize your days, seamlessly plan trips, and track holidays—all in a beautiful, interactive wall calendar design.</p>
      </div>

      {/* Main content */}
      <main className="main-layout" id="main-content">
        <WallCalendar
          isDark={isDark}
          month={month}
          year={year}
          onMonthChange={handleMonthChange}
          range={range}
          setRange={setRange}
          events={events}
        />
        <LiveClock />
        <SidePanel 
          month={month} 
          year={year} 
          range={range}
          clearRange={clearRange}
          events={events}
          setEvents={setEvents}
        />
      </main>

      <footer className="app-footer" />

    </div>
  );
}
