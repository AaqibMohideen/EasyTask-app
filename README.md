# EasyTask

EasyTask is a small Angular 21 task-management demo. It shows a list of sample users, lets you switch between them, and displays the selected user’s tasks. You can add new tasks, remove existing ones, and the task list is persisted in the browser with `localStorage`.

## Features

- User list with avatar images
- Task list filtered by the selected user
- Add-task form with title, summary, and due date fields
- Task removal from the selected user’s list
- Local persistence of tasks between page reloads

## Tech Stack

- Angular 21
- TypeScript
- Angular forms
- RxJS
- Vitest for unit tests
- Plain CSS for styling

## Getting Started

### Prerequisites

- Node.js and npm installed locally

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm start
```

Then open `http://localhost:4200/` in your browser.

### Build the application

```bash
npm run build
```

### Run tests

```bash
npm test
```

## Project Structure

```text
src/
	main.ts                # Bootstraps the Angular module
	app/
		app.module.ts        # Root application module
		app.html             # Main layout: header, user list, task panel
		header/              # App branding/header component
		user/                # User list item component
		tasks/               # Task list, task item, and add-task form
		shared/              # Shared UI pieces such as the card component
		dummy-users.ts       # Sample user data
```

## How It Works

- `src/app/app.ts` keeps track of the currently selected user.
- `src/app/tasks/tasks.service.ts` stores task data and persists it to `localStorage`.
- `src/app/tasks/new-task/` handles creating a new task for the active user.
- `src/app/tasks/task/` renders each task and handles task deletion.

## Notes

- The app currently uses a small set of hard-coded sample users from `src/app/dummy-users.ts`.
- There is no dedicated end-to-end test setup in this project.
