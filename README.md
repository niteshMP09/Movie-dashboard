# 🎬 Movie Management App – React + NestJS + PostgreSQL + Prisma

A full-stack **Movie Management Application** built using **React, NestJS, Prisma, and PostgreSQL**, featuring authentication, movie CRUD operations, and a modern, responsive UI inspired by the provided Figma design.

---

## 🖥️ Tech Stack

**Frontend**

⚛️ React + TypeScript – Modern frontend framework with static typing

🧭 React Router – SPA navigation and routing

🎨 TailwindCSS – Utility-first CSS framework for rapid styling

🧱 react-hook-form – Simplified and performant form management

🧩 Zod – Schema validation and form input validation

🖼️ React Icons – Icon library for UI consistency

**Backend**

🚀 NestJS – Scalable server-side framework for building robust APIs

🗃 Prisma ORM – Type-safe ORM for PostgreSQL database management

🔐 JWT Authentication – Secure login with access and refresh tokens

🐘 PostgreSQL – Relational database for movie and user data

🧰 Bcrypt – Password hashing and security

---

## 🧪 Environment Details

| Tool    | Version      |
| ------- | ------------ |
| Node.js | v20.19.0     |
| Docker  | v28.1.1      |
| OS      | Ubuntu 23.04 |

---

🎥 Features

🔐 User Authentication – Login and registration with JWT-based session handling

🎬 Movie CRUD – Create, view, edit, and delete movies

🧾 Movie Listing – Display all movies with pagination support

📅 Publishing Year – Filter or sort movies by publishing year

🖼️ Poster Upload – Upload and preview movie poster images

📱 Responsive Design – Optimized for desktop and mobile devices

⚡ Real-Time Feedback – Validation for login and movie forms

💾 State Management – Clean React hooks-based local state and global context

☁️ Cloud Deployment Ready – Configured for AWS or container-based deployment

---

## 📁 Project Structure

Frontend (movie-frontend/)

```
movie-frontend/
├── src/
│   ├── components/          # Reusable UI components
│   ├── hooks/               # Custom React hooks
│   ├── pages/               # Page components (Login, Movies, Add/Edit Movie, etc.)
│   ├── services/            # API service modules
│   ├── types/               # TypeScript interfaces and models
│   ├── utils/               # Helper functions
│   ├── App.tsx              # Root application component
│   └── main.tsx             # App entry point
│
├── .env                     # Environment variables
├── Dockerfile               # Docker configuration
├── package.json             # Project metadata and dependencies
└── vite.config.ts           # Vite configuration for bundling and dev server
```

Backend (movie-backend/)

```
movie-backend/
├── src/
│   ├── auth/                # Authentication module (JWT, guards, etc.)
│   ├── user/                # User management module
│   ├── movie/               # Movie CRUD module
│   ├── prisma/              # Prisma client and database configuration
│   ├── main.ts              # Entry file
│   └── app.module.ts        # Root application module
│
├── prisma/
│   └── schema.prisma        # Prisma schema defining User and Movie models
│
├── .env                     # Environment variables
├── Dockerfile               # Docker configuration
├── package.json             # Dependencies and scripts
└── tsconfig.json            # TypeScript configuration

```

---

🧩 Database Models (Prisma)

Before running the project, ensure you have the following:

```
model User {
  id       Int    @id @default(autoincrement())
  email    String @unique
  password String
}

model Movie {
  id             Int      @id @default(autoincrement())
  title          String
  publishingYear Int
  poster         String?
}

```

---

## ⚙️ Environment Variables

Create .env files in both frontend and backend folders.

**📡 .env**

Frontend (movie-frontend/.env)

```env

VITE_API_BASE_URL=http://localhost:3000
```

Backend (movie-backend/.env)

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/moviedb
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=
PORT=3000

```

---

## 🚀 Run the Application

### 1 Install Dependencies

```bash
npm install
```

### 2 Run with Docker

```bash
docker-compose up
```

### 3 Install dependencies

At the root of the project:

```bash
pnpm run build:prisma

```

### 3 Run manually with pnpm workspaces

We will start the backend and frontend in this step individually

Start backend:

```bash
pnpm --filter server start:dev
```

Start frontend:

```bash
pnpm --filter client dev
```

App will be running at:  
👉 Frontend: `http://localhost:5173`  
👉 Backend: `http://localhost:3000`

---

🧑‍💻 Developer Notes

Built using NestJS + Prisma backend with React + TailwindCSS frontend.

Implements JWT-based authentication with hashed passwords.

Includes API documentation, form validation, and Docker setup.

Optional: Supports pagination, responsive design, and AWS deployment.

---

## App Overview

## ![App Screenshots](./assets//loginPage.png)

## ![App Screenshots](./assets//dashboard.png)

## Working Interactive Demo

![App Demo](/public/newsPage.gif)

```

```
