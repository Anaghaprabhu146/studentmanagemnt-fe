# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


Student Management System

A simple MERN Stack CRUD application to manage student details.
Users can add, view, update, and delete student records.

Features

Add a new student

View all students

Edit student details

Delete student

Prevent duplicate students (same email or phone)

REST API using Express.js

MongoDB database with Mongoose

Frontend

React.js

Axios

React Router

Backend

Node.js

Express.js

MongoDB

Mongoose

API Endpoints
Create Student

POST /student

Get All Students

GET /getAllStudents

Update Student

PUT //editStudent

Delete Student

DELETE //deleteStudent

Backend Setup

cd backend

npm install

node server.js

Server runs on:

http://localhost:3000

Frontend Setup

cd frontend

npm install

npm run dev

Frontend runs on:

http://localhost:5173