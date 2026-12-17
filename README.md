# DropZone

**Live Demo:** https://dropzone-filetransfer.onrender.com/  
**Backend API:** https://dropzone-filesharing-mmco.onrender.com

> **Note:** Hosted on Render with MongoDB Atlas. Render uses ephemeral local storage (`uploads/`), so files can reset across restarts/redeploys, and cold starts may take a few seconds on the first request.

DropZone is a MERN stack file transfer web application where users can sign in, upload files up to 50 MB with an expiry time, generate shareable links, and manage their uploaded files.

## Features

- **User Authentication:** Register, log in, and log out so each user manages their own files.
- **Drag-and-Drop File Upload:** Select files or drag and drop them directly, with a **50 MB** maximum file size limit.
- **Expiry Time Selection:** Choose how long a file stays available (default **24 hours**) before it expires.
- **Shareable Links & Downloads:** Copy the generated share link with one click and download files directly.
- **Dashboard Management:** View file name, size, status, and expiry time, search files, refresh the list, or delete files.
- **Expiry Tracking & Cleanup:** Tracks file expiry in MongoDB and cleans up expired/removed files from local storage.

## Tech Stack

- **Frontend:** React, Vite — UI for login/register, file upload, share link copy, and file dashboard.
- **Backend:** Node.js, Express.js — REST APIs for auth, file uploads, share/download routes, and file deletion.
- **File Uploads:** Multer — handles multipart uploads, size validation (50 MB), and storing files in `uploads/`.
- **Database:** MongoDB with Mongoose — stores user data and file metadata (size, status, share link, expiry time).
- **Deployment:** Render (Frontend & Backend) and MongoDB Atlas (Database).

## How to Run Locally

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
npm run dev
```

## Future Improvements

- Persistent cloud storage (like AWS S3 or Cloudinary) so files stay even after server restarts
- Optional password protection or download limits on shared links
- Upload progress bar for larger files

---

Made by **Priyanshu Gupta**