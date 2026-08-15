# Learnova — EdTech LMS Demo

A premium, client-ready learning platform demo. Next.js 15 (App Router) · TypeScript · Tailwind v4 · Radix primitives · Recharts · Lucide. No backend, database, real auth or payments — all state is mock data plus `localStorage`.

## Run it

```bash
npm run dev
```

Then open http://localhost:3000

## Build it

> **Important:** `next build` fails when the project path contains a space (`EdTech Demo`) — a Next.js/Windows bug that silently truncates the route manifest. A directory junction at a space-free path is already set up:

```bash
cd C:\Users\Aditya\Downloads\learnova && npm run build
```

`npm run dev` works fine from either path. To recreate the junction if it is ever deleted:

```bash
cmd /c mklink /J "C:\Users\Aditya\Downloads\learnova" "C:\Users\Aditya\Downloads\EdTech Demo"
```

## Sign in

No password. Pick a persona on `/login`:

| Role | Persona | What to look at |
|---|---|---|
| Student | Arjun Nair | Full learning flow, quizzes, certificates |
| Instructor | Priya Raghavan | Course management, students, analytics, earnings |
| Admin | Neha Sundaram | Users, instructors, courses, revenue, moderation |

Switch roles any time from the avatar menu (top right) → **Switch role**.

## The student flow is fully clickable

Landing → Login → Dashboard → Courses → Course detail → Lesson player → Quiz → Result → Progress → Certificate.

**What actually works (not mocked screens):**

- **Lesson completion** — "Mark complete" updates course progress everywhere it appears (dashboard, catalogue, my courses, progress page, curriculum rail) and auto-advances to the next lesson.
- **Quiz scoring** — real per-question grading, a score, pass/fail against each quiz's pass mark, and a written explanation for every question on the results screen. 30 quizzes, ~190 authored questions.
- **Certificates** — issued automatically when a course reaches 100% *and* its final assessment is passed, with a generated credential ID.
- **Wishlist, notifications, search, filters, theme** — all persist.

Everything is stored under the `learnova.state.v1` key in `localStorage`. Reset from the avatar menu → **Reset demo data**, or Settings → Security.

## Structure

```
src/
  app/            routes — (landing, login) + /student, /instructor, /admin
  components/
    ui/           shadcn-style primitives on Radix (button, card, dialog, …)
    layout/       app shell, sidebar, topbar, search, theme toggle, nav config
    shared/       stat cards, course cards, charts, generated course art
  data/           courses, quizzes, people, analytics — all mock, all realistic
  store/          app-store.tsx — auth + learning progress, localStorage-backed
  lib/            formatting and class utilities
  types/          shared domain types
```

## Notes for the demo

- **Offline-safe.** Avatars and course artwork are generated from CSS gradients and SVG — there are no remote images, so nothing breaks without a network connection.
- **Responsive.** Desktop, tablet and mobile layouts, including a collapsible sidebar and a mobile drawer.
- **Dark mode.** Toggle in the header; the choice persists and there is no flash on reload.
- The video player is a simulated surface (play/pause/scrub/speed) — the demo ships no video files.
