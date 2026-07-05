# Simple Task

This is task management application built with **Next.js** for the frontend and **Express and MySQL** for the backend

## Features

- \*Create tasks - submit tasks with title, description, priority, category, and requester name
- \*View all tasks - filterable list by status (Open / In Progress / Resolved) and priority
- \*Task details - full view with status updates, agent assignment, and comments
- \*Agent assignment - assign tasks to a predefined list of support agents
- \*Comments - add comments to track task history

## Tech Stack

Frontend - Next.js 16, React 19, TypeScript, Tailwind CSS 4
Backend - Node.js, Express
Database - MySQL |

Node.js 22+
MySQL running on port 3321 (or update .env)

## SETUP

## Configure environment variables

# Backend

update task-backend/.env with your MySQL credentials

# Frontend

update task-frontend/.env with your backend URL

## Database setup

you can use this command
mysql -u root -p -P 3321 < schema.sql

## Install dependencies and start

**Terminal 1 — Backend port 3322:**
cd task-backend
npm install
npm start

**Terminal 2 — Frontend port 3000:**
cd task-frontend
npm install
npm run dev

The frontend proxies `/api/*` requests to the backend via Next.js rewrites.
