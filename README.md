# Fundoo Notes - Frontend

React + Vite single-page application that acts as the frontend for the
Fundoo Notes Spring Boot backend. The app lets a user register, log in,
create notes, pin/archive/trash them, attach labels and reminders, and
search across their notes - all by talking to the backend through a
token-secured REST API.

This is the companion frontend for the three-part Fundoo Notes study
documentation (Part 3 - React Frontend Development).

---

## Branch strategy

| Branch                        | Purpose                                                                 |
| ----------------------------- | ----------------------------------------------------------------------- |
| `main`                        | Holds only this README. Nothing else is ever committed directly here.   |
| `develop`                     | Integration branch. Every feature branch is merged into develop.        |
| `feature/project-setup`       | Vite + React scaffold and folder layout                                 |
| `feature/api-client`          | Axios client, token storage, validators                                 |
| `feature/auth`                | Register, login, forgot-password and reset-password screens             |
| `feature/routing`             | React Router and `ProtectedRoute`                                       |
| `feature/dashboard`           | Dashboard, note editor, note list, sidebar, navbar, CRUD                |
| `feature/note-actions`        | Pin, archive, move-to-trash actions on note cards                       |
| `feature/archive-trash`       | Archive page, Trash page, restore and delete-forever                    |
| `feature/labels`              | Label CRUD, label modal, per-label note view                            |
| `feature/reminders`           | Reminder picker, reminders page                                         |
| `feature/search`              | Search bar with client-side filtering                                   |

All feature branches are merged into `develop` with `--no-ff` so the
branch history is preserved, and **no feature branch is deleted** after
merging.

Every commit on every branch begins with the prefix `[Aaditya]:`.

---

## Tech stack

- React 18
- Vite as the build tool and dev server
- React Router v6 for client-side routing
- Axios as the HTTP client
- Plain CSS for styling (no UI framework dependency)
- localStorage for JWT token persistence

---

## Project structure (on `develop`)

```
fundoo-notes-frontend/
  index.html
  package.json
  vite.config.js
  .env.example
  .gitignore
  src/
    main.jsx
    App.jsx
    App.css
    index.css
    assets/
    components/
      Navbar.jsx
      Sidebar.jsx
      NoteCard.jsx
      NoteEditor.jsx
      NoteList.jsx
      SearchBar.jsx
      LabelModal.jsx
      ReminderPicker.jsx
      ProtectedRoute.jsx
    pages/
      LoginPage.jsx
      RegisterPage.jsx
      ForgotPasswordPage.jsx
      ResetPasswordPage.jsx
      DashboardPage.jsx
      ArchivePage.jsx
      TrashPage.jsx
      LabelPage.jsx
      ReminderPage.jsx
    services/
      authService.js
      noteService.js
      labelService.js
      reminderService.js
    hooks/
      useNotes.js
    utils/
      apiClient.js
      token.js
      validators.js
    router/
      AppRoutes.jsx
    styles/
      Auth.css
      Dashboard.css
```

---

## Running the app locally

The backend (Spring Boot) must already be running at
`http://localhost:8080` (or whatever URL you set in `.env`).

```bash
git checkout develop
cp .env.example .env
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

---

## Environment variables

| Variable              | Default                 | Purpose                              |
| --------------------- | ----------------------- | ------------------------------------ |
| `VITE_API_BASE_URL`   | `http://localhost:8080` | Base URL of the Spring Boot backend  |

---

## How authentication works

1. User submits the login form.
2. Frontend calls `POST /api/auth/login` via the axios client.
3. Backend returns a JWT.
4. The token is stored in `localStorage` under the key `fundoo_notes_token`.
5. The axios request interceptor attaches the token as
   `Authorization: Bearer <token>` on every protected request.
6. The `ProtectedRoute` component redirects to `/login` when the token is
   missing.
7. The axios response interceptor clears the token and redirects to
   `/login` whenever the backend responds with `401`.

---

## Expected backend endpoints

The frontend assumes the following REST endpoints on the backend. Adjust
the service files in `src/services/` if your backend uses different
paths.

| Area     | Method | Endpoint                                  |
| -------- | ------ | ----------------------------------------- |
| Auth     | POST   | `/api/auth/register`                      |
| Auth     | POST   | `/api/auth/login`                         |
| Auth     | POST   | `/api/auth/forgot-password`               |
| Auth     | POST   | `/api/auth/reset-password`                |
| Notes    | GET    | `/api/notes`                              |
| Notes    | POST   | `/api/notes`                              |
| Notes    | PUT    | `/api/notes/{id}`                         |
| Notes    | DELETE | `/api/notes/{id}`                         |
| Notes    | PUT    | `/api/notes/{id}/pin`                     |
| Notes    | PUT    | `/api/notes/{id}/archive`                 |
| Notes    | PUT    | `/api/notes/{id}/trash`                   |
| Notes    | PUT    | `/api/notes/{id}/restore`                 |
| Notes    | GET    | `/api/notes/archived`                     |
| Notes    | GET    | `/api/notes/trash`                        |
| Notes    | GET    | `/api/notes/reminders`                    |
| Labels   | GET    | `/api/labels`                             |
| Labels   | POST   | `/api/labels`                             |
| Labels   | PUT    | `/api/labels/{id}`                        |
| Labels   | DELETE | `/api/labels/{id}`                        |
| Labels   | GET    | `/api/labels/{id}/notes`                  |
| Labels   | POST   | `/api/notes/{noteId}/labels/{labelId}`    |
| Labels   | DELETE | `/api/notes/{noteId}/labels/{labelId}`    |
| Reminder | PUT    | `/api/notes/{id}/reminder`                |
| Reminder | DELETE | `/api/notes/{id}/reminder`                |

---

## Commit-message convention

Every commit message begins with:

```
[Aaditya]: <conventional message>
```

Examples:

```
[Aaditya]: feat(auth): add register, login, forgot-password and reset-password pages
[Aaditya]: feat(dashboard): add dashboard, navbar, sidebar, note editor, note list and CRUD
[Aaditya]: merge feature/labels into develop
```

---

## License

Educational project. Use freely.
