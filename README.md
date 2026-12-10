# Task Manager

A full-stack web application to manage tasks, built for the final project of the Advanced Web Programming course.

- **Front-end:** Vue 3, TypeScript, Vue Router, Pinia, HTML and CSS
- **Back-end:** Node.js and Express (REST API)

## Team

| Member | Contribution |
|--------|--------------|
| Alexandre Johannel | Back-end API, Vue front-end |
| _Teammate 2_ | _to complete_ |
| _Teammate 3_ | _to complete_ |

## Features

- Add, edit, complete and delete tasks
- Priorities (low, medium, high) shown with colors
- Filter the list: all, pending, completed
- Task detail page with editing
- Statistics page: totals, progress bar and count by priority
- Error handling: form validation, API errors and a message when the server is unreachable
- Responsive layout

## Project structure

```
backend/              Express API
  server.js
frontend/             Vue 3 application
  src/
    api/tasks.ts          calls to the API
    stores/tasks.ts       Pinia store (shared state)
    router/index.ts       routes
    views/                pages (list, detail, statistics, not found)
    components/           TaskForm, TaskItem
```

## Installation

You need [Node.js](https://nodejs.org/) (version 18 or higher).

1. Clone the repository:

```
git clone https://github.com/ArteamC/TeamProject-GroupAJLL.git
cd TeamProject-GroupAJLL
```

2. Start the back-end (first terminal):

```
cd backend
npm install
npm run dev
```

The API runs at `http://127.0.0.1:3000`.

3. Start the front-end (second terminal):

```
cd frontend
npm install
npm run dev
```

4. Open `http://localhost:5173/` in your browser.

Both servers must be running at the same time.

## API endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/tasks` | List tasks (`?status=done` or `?status=pending` to filter) |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task (`title`, optional `priority`) |
| PATCH | `/api/tasks/:id` | Update `title`, `priority` or `done` |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/stats` | Totals and count by priority |

Tasks are stored in memory: they reset when the back-end restarts.

## Pages

| URL | Page |
|-----|------|
| `/` | Task list with form and filters |
| `/tasks/:id` | Task detail and editing |
| `/stats` | Statistics |