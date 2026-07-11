# Team Task Management Portal — Frontend

React + Vite + Tailwind CSS frontend for the task management portal.

## Tech stack
- **React 18** — functional components + Hooks only
- **Vite** — dev server / build tool
- **Tailwind CSS** — styling, with a custom design token set (`tailwind.config.js`)
- **react-router-dom** — routing (Tasks / Dashboard)
- **lucide-react** — icons
- Plain **fetch** for API calls (no axios, per project requirements)

## Folder structure
```
frontend/
├── src/
│   ├── api/taskApi.js              # fetch wrapper, mirrors backend response envelope
│   ├── context/TaskFiltersContext.jsx  # useReducer-based filter/search/pagination state
│   ├── hooks/
│   │   ├── useTasks.js             # data fetching, loading/error state, refetch
│   │   └── useDebounce.js          # debounces the search input
│   ├── components/
│   │   ├── layout/Navbar.jsx       # app nav — Tasks / Dashboard routes
│   │   ├── tasks/
│   │   │   ├── TaskTable.jsx       # responsive table (desktop) / cards (mobile)
│   │   │   ├── StatusBadge.jsx
│   │   │   ├── PriorityBadge.jsx
│   │   │   ├── FilterBar.jsx       # search + status/priority filters
│   │   │   ├── Pagination.jsx
│   │   │   ├── TaskFormModal.jsx   # create/edit modal with client-side validation
│   │   │   └── ConfirmDialog.jsx   # delete confirmation
│   │   └── ui/
│   │       ├── Loader.jsx
│   │       └── ErrorBanner.jsx
│   └── pages/
│       ├── TasksPage.jsx           # main page, ties everything together
│       └── DashboardPage.jsx       # placeholder — to be completed later
├── App.jsx                          # routes
└── main.jsx                         # entry point
```

## Setup

```bash
npm install
cp .env.example .env
# edit .env if your backend runs somewhere other than http://localhost:5000

npm run dev       # starts on http://localhost:5173
```

Make sure the backend is running first (see `backend/README.md`).

## Design notes
- **State management**: filters (search/status/priority) and pagination live in
  `TaskFiltersContext` (Context + `useReducer`), shared between `FilterBar`,
  `TaskTable`, and `Pagination` without prop drilling. Changing any filter
  resets pagination to page 1 automatically.
- **Search debouncing**: the search input is debounced 400ms before triggering
  a request, via the `useDebounce` hook.
- **Validation**: `TaskFormModal` mirrors the backend's validation rules
  (title 3–150 chars, required description, valid status/priority enum, due
  date not in the past) for instant feedback; the backend remains the source
  of truth and its errors are surfaced inline if a request still fails.
- **Priority rail**: each task row shows a colored vertical bar (green/amber/red
  by priority) as a fast visual-triage cue, in addition to the status/priority
  badges.
- **Completed tasks** get a strikethrough title and a check-mark badge.
- **Responsive**: a real `<table>` on `sm:` and above, stacked cards below that.

## Routes
- `/` — Tasks (main CRUD page)
- `/dashboard` — placeholder page, ready for you to build out later
