// Calendar utilities and data

export const DAYS_OF_WEEK = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export interface Holiday {
  month: number; // 0-indexed
  day: number;
  name: string;
  emoji?: string;
}

// Complete Indian + Global holidays (month is 0-indexed)
export const HOLIDAYS: Holiday[] = [
  // January
  { month: 0, day: 1,  name: "New Year's Day",        emoji: "🎆" },
  { month: 0, day: 14, name: "Makar Sankranti",        emoji: "🪁" },
  { month: 0, day: 26, name: "Republic Day",           emoji: "🇮🇳" },
  // February
  { month: 1, day: 14, name: "Valentine's Day",        emoji: "❤️" },
  { month: 1, day: 19, name: "Shivaji Jayanti",        emoji: "⚔️" },
  // March
  { month: 2, day: 4,  name: "Holi",                   emoji: "🎨" },
  { month: 2, day: 8,  name: "International Women's Day", emoji: "👩" },
  { month: 2, day: 26, name: "Ram Navami",             emoji: "🙏" },
  { month: 2, day: 31, name: "Mahavir Jayanti",        emoji: "🕉️" },
  // April
  { month: 3, day: 3,  name: "Good Friday",            emoji: "✝️" },
  { month: 3, day: 14, name: "Ambedkar Jayanti",       emoji: "📚" },
  // May
  { month: 4, day: 1,  name: "Buddha Purnima",         emoji: "☸️" },
  { month: 4, day: 10, name: "Mother's Day",           emoji: "🌷" },
  { month: 4, day: 27, name: "Id-ul-Zuha (Bakrid)",    emoji: "🕌" },
  // June
  { month: 5, day: 5,  name: "World Environment Day",  emoji: "🌍" },
  { month: 5, day: 21, name: "Father's Day / Yoga Day",emoji: "👨" },
  { month: 5, day: 26, name: "Muharram",               emoji: "🌙" },
  // August
  { month: 7, day: 15, name: "Independence Day",       emoji: "🇮🇳" },
  // September
  { month: 8, day: 4,  name: "Janmashtami",            emoji: "🦚" },
  { month: 8, day: 5,  name: "Teachers' Day",          emoji: "🍎" },
  // October
  { month: 9, day: 2,  name: "Gandhi Jayanti",         emoji: "🕊️" },
  { month: 9, day: 21, name: "Dussehra",               emoji: "🏹" },
  { month: 9, day: 31, name: "Halloween",              emoji: "🎃" },
  // November
  { month: 10, day: 8,  name: "Diwali",                emoji: "🪔" },
  { month: 10, day: 14, name: "Children's Day",        emoji: "🧒" },
  { month: 10, day: 24, name: "Guru Nanak Jayanti",    emoji: "🌟" },
  // December
  { month: 11, day: 25, name: "Christmas",             emoji: "🎄" },
  { month: 11, day: 31, name: "New Year's Eve",        emoji: "🎉" },
];

export function getHolidaysForMonth(month: number): Holiday[] {
  return HOLIDAYS.filter((h) => h.month === month);
}

export function isHoliday(day: number, month: number): boolean {
  return HOLIDAYS.some((h) => h.month === month && h.day === day);
}

export function getDaysInMonth(month: number, year: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(month: number, year: number): number {
  // Returns 0 = Monday … 6 = Sunday (ISO week)
  const dayOfWeek = new Date(year, month, 1).getDay();
  return dayOfWeek === 0 ? 6 : dayOfWeek - 1;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatDateShort(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}

export function daysBetween(start: Date, end: Date): number {
  const diff = Math.abs(end.getTime() - start.getTime());
  return Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1;
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear()
  );
}

export function isDateInRange(date: Date, start: Date, end: Date): boolean {
  const t = date.getTime();
  const s = Math.min(start.getTime(), end.getTime());
  const e = Math.max(start.getTime(), end.getTime());
  return t >= s && t <= e;
}

// Each month gets a unique themed photo
export const MONTH_IMAGES: Record<number, { src: string; alt: string; accent: string }> = {
  0:  { src: "/january.png",   alt: "Winter mountain peak at golden hour",           accent: "#2563eb" },
  1:  { src: "/february.png",  alt: "Romantic snow-dusted forest path in pink light", accent: "#db2777" },
  2:  { src: "/march.png",     alt: "Cherry blossoms in full spring bloom",           accent: "#16a34a" },
  3:  { src: "/april.png",     alt: "Dramatic mountain climber on cliff face",        accent: "#1e6fde" },
  4:  { src: "/may.png",       alt: "Golden sunflower field under blue sky",          accent: "#d97706" },
  5:  { src: "/june.png",      alt: "Tropical turquoise beach at sunrise",            accent: "#0891b2" },
  6:  { src: "/july.png",      alt: "Alpine lake reflecting rocky peaks",             accent: "#0284c7" },
  7:  { src: "/august.png",    alt: "Meteor shower over desert canyon at night",      accent: "#7c3aed" },
  8:  { src: "/september.png", alt: "Fiery autumn forest in golden light",            accent: "#ea580c" },
  9:  { src: "/october.png",   alt: "Harvest moon rising over pumpkin field",         accent: "#b45309" },
  10: { src: "/november.png",  alt: "Misty mountain valley with first snow",          accent: "#475569" },
  11: { src: "/december.png",  alt: "Snow-covered village with Christmas lights",     accent: "#dc2626" },
};

export interface AppEvent {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  time?: string;
}

// Storage helpers
export const storage = {
  getNote: (key: string): string => {
    if (typeof window === "undefined") return "";
    return localStorage.getItem(`cal_note_${key}`) || "";
  },
  setNote: (key: string, value: string): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(`cal_note_${key}`, value);
  },
  getMonthNote: (month: number, year: number): string =>
    storage.getNote(`month_${year}_${month}`),
  setMonthNote: (month: number, year: number, value: string): void =>
    storage.setNote(`month_${year}_${month}`, value),
  getRangeNote: (start: Date, end: Date): string => {
    const key = `range_${start.toISOString().split("T")[0]}_${end.toISOString().split("T")[0]}`;
    return storage.getNote(key);
  },
  setRangeNote: (start: Date, end: Date, value: string): void => {
    const key = `range_${start.toISOString().split("T")[0]}_${end.toISOString().split("T")[0]}`;
    storage.setNote(key, value);
  },
  getEvents: (): AppEvent[] => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem("cal_events");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  },
  setEvents: (events: AppEvent[]): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem("cal_events", JSON.stringify(events));
  },
};

