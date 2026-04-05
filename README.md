# Finance Dashboard Backend

## Description
This project is a backend system for managing financial records with role-based access control. It provides APIs for users, transactions, and dashboard analytics.

## Features
- JWT Authentication
- Role-based Access (Admin, Analyst, Viewer)
- Financial Records CRUD
- Dashboard Summary (income, expense)
- MongoDB Database

## Tech Stack
- Node.js
- Express.js
- MongoDB
- JWT

## API Endpoints

### Auth
- POST /api/auth/login

### Users
- GET /api/users

### Records
- POST /api/records
- GET /api/records

### Dashboard
- GET /api/dashboard/summary

## Run Project

```bash
npm install
npm run dev
