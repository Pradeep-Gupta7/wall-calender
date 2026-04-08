"use client";

import React, { useState, useEffect, useRef } from "react";
import { MONTHS, getHolidaysForMonth, storage, formatDateShort, AppEvent, daysBetween } from "@/lib/calendar";
import { DateRange } from "./WallCalendar";

interface SidePanelProps {
  month: number;
  year: number;
  range: DateRange;
  clearRange: () => void;
  events: AppEvent[];
  setEvents: React.Dispatch<React.SetStateAction<AppEvent[]>>;
}

export default function SidePanel({ month, year, range, clearRange, events, setEvents }: SidePanelProps) {
  const holidays = getHolidaysForMonth(month);

  const [monthNote, setMonthNote] = useState("");
  const [rangeNote, setRangeNote] = useState("");
  const [mounted, setMounted] = useState(false);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [fabDate, setFabDate] = useState<Date | null>(null); // Persists independently of range
  const [eventTitle, setEventTitle] = useState("");
  const [eventTime, setEventTime] = useState("");

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    setMonthNote(storage.getMonthNote(month, year));
  }, [month, year, mounted]);

  useEffect(() => {
    if (!mounted || !range.start || !range.end) return;
    setRangeNote(storage.getRangeNote(range.start, range.end));
  }, [range.start, range.end, mounted]);

  const saveMonthNote = (v: string) => {
    setMonthNote(v);
    if (mounted) storage.setMonthNote(month, year, v);
  };

  const saveRangeNote = (v: string) => {
    setRangeNote(v);
    if (mounted && range.start && range.end) storage.setRangeNote(range.start, range.end, v);
  };

  const handleSaveEvent = () => {
    const dateToUse = fabDate || range.start;
    if (!eventTitle.trim() || !dateToUse) return;
    
    // Create new event
    const newEvent: AppEvent = {
      id: Math.random().toString(36).substr(2, 9),
      date: `${dateToUse.getFullYear()}-${String(dateToUse.getMonth() + 1).padStart(2, '0')}-${String(dateToUse.getDate()).padStart(2, '0')}`,
      title: eventTitle.trim(),
      time: eventTime.trim(),
    };

    const newEvents = [...events, newEvent];
    setEvents(newEvents);
    storage.setEvents(newEvents);

    // Reset, close modal, clear selection square, and auto-open drawer to show the event
    setEventTitle("");
    setEventTime("");
    setShowModal(false);
    setFabDate(null);
    clearRange();
    
    // Auto-open the drawer on mobile so the user instantly sees the newly added event in the sidebar
    setIsMobileDrawerOpen(true);
  };

  const handleDeleteEvent = (id: string) => {
    const newEvents = events.filter(e => e.id !== id);
    setEvents(newEvents);
    storage.setEvents(newEvents);
  };

  const hasRange = !!(range.start && range.end);
  const singleDateSelected = !!(range.start && !range.end);

  // When a single date is selected, capture it for the FAB
  useEffect(() => {
    if (range.start && !range.end) {
      setFabDate(new Date(range.start));
    }
  }, [range.start, range.end]);
  const rangeCount = hasRange ? daysBetween(range.start!, range.end!) : 0;

  if (!mounted) return null; // Avoid hydration mismatch

  // Filter events for the currently viewed month
  const targetPrefix = `${year}-${String(month + 1).padStart(2, '0')}-`;
  const eventsThisMonth = events.filter(e => e.date.startsWith(targetPrefix));

  return (
    <>
      {/* Mobile Drawer Trigger Tab */}
      <div className="mobile-drawer-tab" onClick={() => setIsMobileDrawerOpen(true)} aria-label="Open Features">
        <span className="tab-icon">⚡</span>
        <span className="tab-icon">🎉</span>
        <span className="tab-icon">✏️</span>
      </div>

      {/* Mobile Drawer Overlay */}
      <div 
        className={`drawer-overlay ${isMobileDrawerOpen ? 'is-open' : ''}`}
        onClick={() => setIsMobileDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Floating Action Button for Event Creation */}
      {fabDate && (
        <button 
          className="mobile-fab-create" 
          onClick={(e) => {
            e.stopPropagation();
            setShowModal(true);
          }}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          aria-label="Create Event"
        >
          +
        </button>
      )}

      <aside className={`sidebar ${isMobileDrawerOpen ? 'drawer-open' : ''}`} role="complementary" aria-label="Calendar sidebar">
        
        {/* Mobile Close Button */}
        <button className="drawer-close-btn" onClick={() => setIsMobileDrawerOpen(false)} aria-label="Close Features">
          ✕ Close Features
        </button>

        {/* Holidays this month */}
        {holidays.length > 0 ? (
          <div className="side-card" id="holidays-panel">
            <div className="side-card-title">
              <div className="side-card-title-icon">🎉</div>
              Holidays in {MONTHS[month]}
            </div>
            {holidays.map((h, i) => (
              <div
                key={`${h.month}-${h.day}-${i}`}
                className="holiday-row"
                id={`holiday-${h.month}-${h.day}-${i}`}
              >
                <span className="holiday-emoji">{h.emoji || "📅"}</span>
                <span className="holiday-name">{h.name}</span>
                <span className="holiday-date">
                  {h.day} {MONTHS[h.month].slice(0, 3)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="side-card" id="holidays-panel">
            <div className="side-card-title">
              <div className="side-card-title-icon">🎉</div>
              Holidays in {MONTHS[month]}
            </div>
            <p style={{ fontSize: "12px", color: "var(--text-faint)", textAlign: "center", padding: "8px 0" }}>
              No public holidays this month
            </p>
          </div>
        )}

        {/* Action / Events Section */}
        {singleDateSelected && (
          <button className="create-event-btn" onClick={() => setShowModal(true)}>
            <span className="plus-icon">+</span> Create Event for {formatDateShort(range.start!)}
          </button>
        )}

        {eventsThisMonth.length > 0 && (
          <div className="side-card" id="events-panel">
            <div className="side-card-title">
              <div className="side-card-title-icon">🗓️</div>
              Events in {MONTHS[month]}
            </div>
            {eventsThisMonth.map(ev => {
              const [, , dayStr] = ev.date.split('-');
              const dayNum = parseInt(dayStr, 10);
              return (
                <div key={ev.id} className="event-row">
                  <div className="event-color-dot" />
                  <div className="event-details">
                    <span className="event-title">{ev.title}</span>
                    <span className="event-time">{ev.time ? `${ev.time} · ` : ''}{dayNum} {MONTHS[month].slice(0, 3)}</span>
                  </div>
                  <button className="del-evt-btn" onClick={() => handleDeleteEvent(ev.id)} aria-label="Delete Event">
                    ✕
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Notes Section */}
        <div className="side-card" id="notes-panel">
          <div className="side-card-title" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
              <div className="side-card-title-icon">✏️</div>
              <span className="notes-label" style={{ color: 'var(--text-faint)' }}>Notes</span>
              <span className="notes-badge" style={{ marginLeft: 8 }}>
                {hasRange ? "Range" : MONTHS[month]}
              </span>
            </div>
            {hasRange && (
              <button className="clear-btn" onClick={clearRange} id="clear-range-btn">
                ✕ Clear
              </button>
            )}
          </div>

          <div className="notes-area">
            {hasRange ? (
              <textarea
                id="range-notes-textarea"
                className="notes-ta"
                value={rangeNote}
                onChange={(e) => saveRangeNote(e.target.value)}
                placeholder={`Notes for ${formatDateShort(range.start!)} – ${formatDateShort(range.end!)}…`}
                rows={4}
              />
            ) : (
              <textarea
                id="month-notes-textarea"
                className="notes-ta"
                value={monthNote}
                onChange={(e) => saveMonthNote(e.target.value)}
                placeholder={`Jot down notes for ${MONTHS[month]}…`}
                rows={4}
              />
            )}
          </div>
        </div>

        {/* Range Info Card */}
        {hasRange && (
          <div className="range-card" id="range-info-card">
            <div className="range-card-title" style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 12 }}>
              📅 Selected Range
            </div>
            <div className="range-dates-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="range-date-col" style={{ textAlign: 'center' }}>
                <div className="range-date-lbl" style={{ fontSize: 11, color: 'var(--text-faint)' }}>Start</div>
                <div className="range-date-num" style={{ fontSize: 24, fontWeight: 800 }}>{range.start!.getDate()}</div>
                <div className="range-date-sub" style={{ fontSize: 12, fontWeight: 600 }}>
                  {MONTHS[range.start!.getMonth()].slice(0, 3)} {range.start!.getFullYear()}
                </div>
              </div>
              <div className="range-divider" style={{ width: 1, height: 30, background: 'var(--border-strong)' }} />
              <div className="range-date-col" style={{ textAlign: 'center' }}>
                <div className="range-date-lbl" style={{ fontSize: 11, color: 'var(--text-faint)' }}>End</div>
                <div className="range-date-num" style={{ fontSize: 24, fontWeight: 800 }}>{range.end!.getDate()}</div>
                <div className="range-date-sub" style={{ fontSize: 12, fontWeight: 600 }}>
                  {MONTHS[range.end!.getMonth()].slice(0, 3)} {range.end!.getFullYear()}
                </div>
              </div>
            </div>
            <div className="range-count-pill" style={{ marginTop: 14, background: 'var(--range-bg)', color: 'var(--accent)', textAlign: 'center', padding: '6px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
              📆 {rangeCount} day{rangeCount !== 1 ? "s" : ""}
            </div>
          </div>
        )}

      </aside>

      {/* Internal Modal Overlay */}
      {showModal && fabDate && (
        <div className="modal-overlay" onClick={() => { setShowModal(false); setFabDate(null); }}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3 className="modal-title">Create Event</h3>
            <p className="modal-subtitle">{formatDateShort(fabDate)}</p>
            
            <input 
              type="text" 
              className="modal-input" 
              placeholder="Event Title..." 
              value={eventTitle}
              onChange={(e) => setEventTitle(e.target.value)}
              autoFocus
            />
            
            <input 
              type="text" 
              className="modal-input" 
              placeholder="Time (e.g. 10:00 AM) - Optional" 
              value={eventTime}
              onChange={(e) => setEventTime(e.target.value)}
            />

            <div className="modal-actions">
              <button className="modal-btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="modal-btn-save" onClick={handleSaveEvent} disabled={!eventTitle.trim()}>Save Event</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
