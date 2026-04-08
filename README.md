# 📅 Wall Calendar App

A polished, interactive wall calendar built with Next.js and TypeScript.

## 🚀 Running Locally

1. Open your terminal and navigate to the project directory:
```bash
cd wall-calendar
```
2. Install the standard dependencies:
```bash
npm install
```
3. Start the local development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🤔 Design & Technical Choices

To ensure optimal performance, maintainability, and visual fidelity, the following choices were made:

### Architecture
- **Next.js App Router (React 19):** Selected for its optimized performance, built-in routing configuration, and modern tooling ecosystem.
- **Local Storage:** Chose to store note entries and dark mode preferences using `localStorage`. This avoids the need for a complex backend and keeps the application portable and lightweight.
- **No External Component Libs:** Kept bundle size small by avoiding heavy external UI libraries like Material UI or Ant Design. 

### Styling & Aesthetics
- **Vanilla CSS with Variables:** Used pure CSS Custom Properties for theme switching. This provides instant dark-mode toggling without the delay of JavaScript injection.
- **Typography:** Decided to use `Playfair Display` (serif) for the headers to mimic premium physical print calendars, and `Inter` (sans-serif) for numbers and general readability.
- **Pure CSS Elements:** The "spiral binding" graphic is constructed entirely through CSS gradients. Eliminating the need to load static `.png` or `.svg` files improves the initial load speed.
