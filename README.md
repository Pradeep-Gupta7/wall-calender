# 📅 WallCal — Interactive Wall Calendar Component

A polished, interactive wall calendar built with **Next.js 15** + **TypeScript**, featuring day range selection, integrated notes, holiday markers, dark mode, and a physical wall calendar aesthetic.

---

## ✨ Features

| Feature | Details |
|---|---|
| **Wall Calendar Aesthetic** | Spiral binding rings, hero photography image, angled month label |
| **Day Range Selector** | Click start then click end. Visual states: selected, in-range, hover preview |
| **Integrated Notes** | Per-month and per-range notes, auto-saved to localStorage |
| **Holiday Markers** | Red dot indicators on holiday dates with sidebar list |
| **Dark Mode** | Full dark theme toggle, preference persisted to localStorage |
| **Month Navigation** | Flip animation on month change with prev/next buttons |
| **Responsive Design** | Side-by-side on desktop, stacked on mobile |
| **Keyboard Accessible** | All day cells focusable and Enter to select |

---

## Running Locally

```bash
cd wall-calendar
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

---

## Architecture

```
src/
├── app/
│   ├── globals.css        # All custom CSS (design tokens, components, animations)
│   ├── layout.tsx         # Root layout + metadata + Google Fonts
│   └── page.tsx           # Page root - manages theme + month/year state
├── components/
│   ├── WallCalendar.tsx   # Main calendar component (grid, range selection, notes)
│   ├── SidePanel.tsx      # Sidebar: instructions, holidays, legend
│   └── TopBar.tsx         # Header with logo + theme toggle
└── lib/
    └── calendar.ts        # Utilities: date math, holidays data, localStorage helpers
```

### Key Design Decisions

- CSS Custom Properties for theming (light/dark) - no runtime JS style injection
- localStorage for notes persistence (range key = range_YYYY-MM-DD_YYYY-MM-DD, month key = month_YYYY_M)
- Lifted state for month/year to keep SidePanel holidays in sync with the calendar
- CSS-only animations (flipIn, cardEntrance, selectedPulse) for performance
- aria-* attributes on all interactive grid cells for accessibility

---

## Design Choices

- Playfair Display serif for headings - evokes a premium print calendar feel
- Inter sans-serif for body - clean, highly legible
- Blue (#1e6fde) as primary - matches the reference inspiration image's bold blue accent
- Cards with subtle shadows, borders, and hover lift effects
- Spiral rings rendered with CSS gradients, no images needed

---

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4 (for reset/base; components use custom CSS)
- No external component libraries

---

## Notes Persistence

Notes are saved automatically to localStorage:
- Month notes: cal_note_month_{year}_{month}
- Range notes: cal_note_range_{start-date}_{end-date}

No backend required - purely client-side.
