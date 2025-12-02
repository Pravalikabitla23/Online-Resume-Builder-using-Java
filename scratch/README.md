# Online Resume Builder

## Prerequisites
- Java 17+ (Java 24 detected)
- Node.js & npm
- MongoDB (running on localhost:27017)

## Setup & Run

### 1. Start MongoDB
Ensure your local MongoDB instance is running.
```bash
mongod
```

### 2. Start Backend
```bash
cd backend
mvn spring-boot:run
```
The backend runs on `http://localhost:8080`.

### 3. Start Frontend
```bash
cd frontend
npm install
npm run dev
```
The frontend runs on `http://localhost:5173`.

## Features
- **Create Resume**: Fill out personal info, education, experience, and skills.
- **Preview**: See a live preview of your resume.
- **PDF Export**: Download your resume as a professionally formatted PDF.
- **Save**: Your resume is saved to the database.

## Technologies
- **Backend**: Spring Boot 3, MongoDB, OpenPDF
- **Frontend**: React, Vite, Axios
- **Styling**: CSS Modules / Global CSS
