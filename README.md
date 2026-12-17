## Live Demo
    https://dropzone-filetransfer.onrender.com/

> **Note:** Hosted on Render with MongoDB Atlas. Ephemeral local storage (`uploads/`) resets across restarts/redeploys, and cold starts may take a few seconds on the first request.
# DropZone

A MERN file transfer web application with user authentication, 50 MB upload limit, shareable download links, expiry tracking, and disk cleanup.

## Tech Stack
- **Frontend:** React, Vite
- **Backend:** Node.js, Express, Multer
- **Database:** MongoDB (Mongoose)

## Local Setup

### 1. Backend
cd backend
npm install
npm run dev

### 2. Frontend
cd frontend
npm install
npm run dev