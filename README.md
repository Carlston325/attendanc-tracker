# Attendance Tracker

Attendance Tracker is a full-stack web application for recording, managing, and reviewing attendance. It is being built for organizations that need a clear way to manage members and monitor attendance activity over time.

## Features

- Separate login and registration pages
- Dashboard overview
- Member listing and member details
- Add-member workflow
- Daily attendance recording
- Attendance history
- Attendance reports
- Responsive interface built with Tailwind CSS

## Tech Stack

- Next.js App Router
- React
- Tailwind CSS
- ESLint
- JavaScript and JSX

A backend server is planned for authentication, data storage, and attendance processing.

## Routes

- `/login` - Sign in
- `/register` - Create an account
- `/dashboard` - Attendance overview
- `/members` - View members
- `/add-members` - Add a member
- `/member-details` - Member information
- `/attendance` - Record attendance
- `/attendance-history` - Review previous attendance
- `/reports` - View attendance reports

## Project Structure

```text
src/
├── app/             # Routes and layouts
├── assets/          # Images and other source assets
└── components/      # Reusable UI components
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run lint` - Run ESLint
- `npm run build` - Create a production build
- `npm run start` - Start the production server

## Project Status

The frontend structure and initial pages are in progress. Authentication, database integration, API endpoints, and attendance workflows are planned for upcoming development.
