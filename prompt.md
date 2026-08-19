# DG Work Manager — Modern Dark Mode Rebuild

## Goal
Convert the existing vibe-coded `DG Work Manager` app (Service • AMC • Breakdown • Daily Work tracker) into a modern, polished, **dark-mode-only** application using **Tailwind CSS**. Keep it a single-page static app, fully responsive for mobile and desktop, with **all data stored in localStorage**.

## Visual Direction
- Dark mode only. Surface palette is strictly these five colors:

  | Hex | Role |
  |---|---|
  | `#141414` | page background |
  | `#1F1F1F` | cards / raised panels |
  | `#262626` | inputs, borders, hover surfaces, popovers |
  | `#0D0D0D` | deepest layer (sidebar / button text) |
  | `#FEFEFE` | primary text / light buttons |

- Semantic status colors are kept for meaning: red (destructive/overdue), amber (warning), emerald (success), blue (info), plus chart accents (blue-700, purple, rose).
- Modern look: layered surfaces, subtle borders, soft glows, rounded corners, sticky header, sticky mobile bottom tab bar, desktop pill nav.
- Typography: a clean modern sans (Inter) for UI, a mono face (JetBrains Mono) for data/codes (engine serials, phones, times).
- Signature element: a "Next up" timeline on the dashboard with priority-coded rails and a live clock; everything else stays quiet and disciplined.

## Functionality Improvements
- Replace `alert()` / `confirm()` / `prompt()` with custom toast notifications and modal dialogs (confirm + edit forms).
- Modal-based editing for both work items and AMC records (no `prompt()` strings).
- Restore completed work from History back to Tasks.
- Export / import / clear-all data as JSON.
- Smart sorting (by date, then priority), overdue detection, upcoming (7 days) and expiring-AMC (30 days) awareness.
- Search across Tasks, AMC, Customers, History.
- Full keyboard accessibility + `prefers-reduced-motion` respected.

## Files
- `index.html` — structure, Tailwind Play CDN, tokens mapping, icons.
- `styles.css` — the `.dark` token block + base resets, scrollbar, keyframes, button/field component classes.
- `app.js` — data layer (localStorage keys `dg_works`, `dg_amcs`, `dg_history`), rendering, CRUD, toasts, modals, export/import.

## Allowed Surface Colors (only these five)
```css
.dark {
  --background: #141414;
  --foreground: #fefefe;
  --card: #1f1f1f;
  --card-foreground: #fefefe;
  --popover: #262626;
  --popover-foreground: #fefefe;
  --primary: #fefefe;
  --primary-foreground: #0d0d0d;
  --secondary: #262626;
  --secondary-foreground: #fefefe;
  --muted: #262626;
  --muted-foreground: color-mix(in srgb, var(--color-white) 55%, transparent);
  --accent: #262626;
  --accent-foreground: #fefefe;
  --border: #262626;
  --input: #262626;
  --ring: var(--color-white);
  --sidebar: #0d0d0d;
  --sidebar-foreground: #fefefe;
  --sidebar-primary: #fefefe;
  --sidebar-primary-foreground: #0d0d0d;
  --sidebar-accent: #262626;
  --sidebar-accent-foreground: #fefefe;
  --sidebar-border: #262626;
  --sidebar-ring: #fefefe;
  --code: #1f1f1f;
  --code-foreground: #fefefe;
  --code-highlight: #262626;
  --destructive: color-mix(in srgb, var(--color-red-500) 90%, var(--color-white));
  --destructive-foreground: var(--color-red-400);
  --info: var(--color-blue-500);
  --info-foreground: var(--color-blue-400);
  --success: var(--color-emerald-500);
  --success-foreground: var(--color-emerald-400);
  --warning: var(--color-amber-500);
  --warning-foreground: var(--color-amber-400);
  --chart-1: var(--color-blue-700);
  --chart-2: var(--color-emerald-500);
  --chart-3: var(--color-amber-500);
  --chart-4: var(--color-purple-500);
  --chart-5: var(--color-rose-500);
}
```