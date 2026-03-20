# Team Task Tracker Application

Full-stack application for team task management and tracking, with user authentication, task creation and editing, dashboard filters, and profile picture upload.

## Overview

This project is split into two applications:

- `client/`: React + Vite frontend
- `server/`: Node.js + Express + MongoDB backend

The application supports:

- user registration with optional profile picture
- authentication with `JWT` stored in an `httpOnly` cookie
- login and logout
- user listing
- task creation, editing, deletion, and retrieval
- assigning tasks to team members
- filtering by text, status, priority, member, and category
- visual highlighting for overdue tasks
- dashboard summary statistics

## Tech Stack

### Frontend

- React 19
- Vite
- Redux + React Redux
- React Router
- Axios

### Backend

- Node.js
- Express
- MongoDB + Mongoose
- JWT
- bcrypt
- multer
- cookie-parser
- cors
- dotenv

## Project Structure

```text
.
├── client
│   ├── public
│   ├── src
│   │   ├── Pages
│   │   ├── components
│   │   └── store
│   ├── .env
│   └── package.json
├── server
│   ├── assets/uploads/profilePictures
│   ├── src
│   │   ├── controllers
│   │   ├── middlewares
│   │   ├── models
│   │   └── routes
│   ├── .env
│   ├── index.js
│   └── package.json
└── README.md
```

## Main Features

### Authentication and users

- registration with `name`, `email`, `password`, `area`, and `profilePic`
- basic validation on both frontend and backend
- password hashing with `bcrypt`
- cookie-based session authentication using JWT
- protected routes on frontend and backend

### Task management

- task creation with:
  - title
  - description
  - assignee
  - due date
  - tags
  - category
  - status
  - priority
- editing and deleting existing tasks
- task detail view inside the dashboard
- visual indicators for status, priority, and overdue state

### Dashboard

- summary cards with total tasks and counts by status/priority
- text search
- filters by:
  - status
  - priority
  - member
  - category
- clear filters button

## Frontend Routes

- `/credentials`: login and registration page
- `/dashboard`: protected dashboard

## Available API

### Users

- `GET /users` - list authenticated users
- `GET /users/me` - get the authenticated user
- `GET /users/:userId` - get a specific user
- `POST /users` - create a user
- `PATCH /users/:userId` - update a user
- `DELETE /users/:userId` - delete a user

### Authentication

- `POST /login` - authenticate a user
- `POST /logout` - end the current session
- `GET /login/check` - validate the current session

### Tasks

- `GET /tasks` - list tasks
- `GET /task/:taskId` - get a specific task
- `POST /tasks` - create a task
- `PATCH /task/:taskId` - update a task
- `DELETE /task/:taskId` - delete a task

## Prerequisites

Before starting, make sure you have:

- Node.js 18+ recommended
- npm
- MongoDB Atlas or a MongoDB instance accessible through a connection string

## Environment Variables

### Backend

Create `server/.env` with:

```env
API_URL=<mongodb-connection-string>
CLIENT_ORIGIN=http://localhost:5173
JWT_SECRET=<jwt-secret-key>
```

Notes:

- the backend currently uses `process.env.API_URL` to connect to MongoDB
- `CLIENT_ORIGIN` exists in `.env`, but the current CORS configuration is hardcoded to `http://localhost:5173`

### Frontend

Create `client/.env` with:

```env
VITE_PHOTO_URL=http://localhost:3000/assets/uploads/profilePictures
```

Note:

- the frontend uses `VITE_PHOTO_URL` to load profile images
- Axios API calls are currently hardcoded to `http://localhost:3000`

## Installation

### 1. Clone the project

```bash
git clone <repository-url>
cd Capstone-Project-Team-Task-Tracker-Application
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

```bash
cd ../server
npm install
```

## Running the Project

You need to start the backend and frontend separately.

### Terminal 1: backend

```bash
cd server
node index.js
```

The server runs on:

```text
http://localhost:3000
```

### Terminal 2: frontend

```bash
cd client
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

## Available Scripts

### `client/package.json`

- `npm run dev` - start the Vite dev server
- `npm run build` - build for production
- `npm run preview` - preview the production build
- `npm run lint` - run ESLint

### `server/package.json`

- no start script is currently configured
- the app is currently started with `node index.js`
- no automated tests are configured

## Data Model

### User

```text
name: string
email: string
password: string
area: string
profilePic: string
timestamps: true
```

### Task

```text
taskTitle: string
taskDescription: string
assigneeTo: ObjectId -> User
dueDate: string
tags: string
category: string
status: string
priority: string
timestamps: true
```

## Uploads and Assets

- profile pictures are stored in `server/assets/uploads/profilePictures`
- that folder is served statically through `/assets/uploads/profilePictures`
- when a user has no uploaded picture, the app falls back to `default-avatar.png`

## Authentication Flow

1. The user signs up or logs in.
2. The backend creates a JWT token with a 1-hour expiration.
3. The token is stored in an `httpOnly` cookie named `token`.
4. Protected routes validate the cookie through `auth.middleware.js`.
5. The frontend sends requests with `withCredentials: true`.

## Current State and Technical Notes

This repository is usable for local development, but there are a few important implementation details to be aware of:

- the backend currently ignores `CLIENT_ORIGIN` and uses `http://localhost:5173` directly in the CORS setup
- the frontend has hardcoded API URLs pointing to `http://localhost:3000`
- the backend does not have `dev` or `start` scripts
- there are no automated tests configured
- the repository includes `node_modules` inside `server/`, which normally should not be versioned
- `client/README.md` is still the default Vite template README

## Recommended Improvements

- add `dev` and `start` scripts to the backend
- move the frontend API base URL into an environment variable
- use `CLIENT_ORIGIN` in the backend CORS configuration
- add more consistent validation and centralized error handling
- create tests for controllers, middlewares, and critical flows
- add seed data for demo environments
- remove unnecessary versioned files such as `node_modules`

## Troubleshooting

### Frontend authentication is not working

Check:

- whether the backend is running on `http://localhost:3000`
- whether the frontend is running on `http://localhost:5173`
- whether the browser is accepting local cookies

### Profile images are not showing

Check:

- whether `client/.env` contains the correct `VITE_PHOTO_URL`
- whether the backend is serving `/assets/uploads/profilePictures`
- whether the image file exists in `server/assets/uploads/profilePictures`

### Database connection fails

Check:

- whether `server/.env` contains `API_URL`
- whether the MongoDB connection string is valid
- whether your database allows connections from your IP
