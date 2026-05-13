# Hintro Dashboard

A responsive mock dashboard built for the Hintro Frontend Developer Internship assignment.

## Live Demo

Add deployed link here.

## GitHub Repository

Add GitHub repository link here.

## Overview

This project implements the Hintro dashboard based on the provided Figma design and mock API documentation.

The dashboard supports two required user states:

- `u1`: empty/new user state
- `u2`: active user state with dashboard data

The app uses API-driven rendering, responsive layouts, empty states, active states, feedback storage, and modal flows.

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Axios
- Lucide React
- CSS Custom Properties

## Features

- Figma-based desktop and mobile dashboard layout
- Light sidebar navigation matching the provided dashboard design
- Mobile sidebar overlay
- `u1` empty state
- `u2` active state
- User switcher for testing both states
- API-based dashboard data
- Stat cards with formatted values
- Count-up animation for numeric stat values
- Recent calls section
- Empty recent calls state
- Recent calls grouped by date
- Profile/avatar dropdown
- Logout confirmation modal
- Feedback modal
- Feedback saved in browser localStorage
- Skeleton loading UI
- Loading and error handling
- Responsive layout for desktop and mobile
- Theme tokens using CSS custom properties

## API

Base URL:

```env
VITE_API_BASE_URL=https://mock-backend-hintro.vercel.app
```

The app uses the `x-user-id` request header to switch between users:

```txt
x-user-id: u1
x-user-id: u2
```

Endpoints used:

```txt
GET /api/auth/profile
GET /api/auth/dashboard
GET /api/call-sessions/stats
GET /api/call-sessions?limit=10
```

## User States

| User | State | Description |
|---|---|---|
| `u1` | Empty user | Shows zero stats, no recent calls, and empty-state guidance |
| `u2` | Active user | Shows active stats, subscription/usage badge, and recent call history |

## Feedback Storage

Clicking **Feedback** in the sidebar opens a modal.

On submit, feedback is saved in browser localStorage using the key:

```txt
hintro-feedback
```

Stored format:

```js
[
  {
    id: 123456789,
    message: "Example feedback",
    createdAt: "2026-05-13T..."
  }
]
```

Feedback is stored locally in the browser and is not sent to the backend.

## Setup Instructions

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd hintro-dashboard
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=https://mock-backend-hintro.vercel.app
```

Run the development server:

```bash
npm run dev
```

Open:

```txt
http://localhost:5173
```

## Build Instructions

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Deployment

The project can be deployed on Vercel.

In Vercel project settings, add this environment variable:

```env
VITE_API_BASE_URL=https://mock-backend-hintro.vercel.app
```

Then deploy the project from the GitHub repository.

## Assumptions

- Authentication is not implemented because the assignment uses mock users.
- User state is simulated using the `x-user-id` header.
- `Start New Call`, `Download Desktop App`, and sidebar navigation links are UI-only.
- Feedback is stored locally in the browser and is not sent to the backend.
- A small `u1/u2` switcher is included so reviewers can test both required states quickly.
- If the live mock API is temporarily unreachable, the UI shows safe fallback states so the dashboard can still be reviewed.
- Some `u2` values may vary when the mock API is reachable because the mock API can return randomized data.
- The UI follows the provided Figma layout closely while keeping components reusable and maintainable.

## Submission

GitHub Repository: (https://github.com/ruhiigupta/hintro-dashboard)

Deployed Link: (https://hintro-dashboard-iota.vercel.app)

