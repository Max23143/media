# MediaVault

A full-stack image and video upload platform built with Node.js, Express, MongoDB, Cloudinary, HTML, CSS, and JavaScript.

## Features

- User registration and login
- JWT protected routes
- Upload images and videos to Cloudinary
- Store media metadata in MongoDB
- Public media gallery
- User dashboard for personal uploads
- Delete your own media
- Search and filter public media

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- Database: MongoDB + Mongoose
- Authentication: JWT + bcryptjs
- Uploads: Multer + Cloudinary

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example` and add your real values.

3. Run the app:

```bash
npm run dev
```

4. Open:

```txt
http://localhost:3000
```

## Environment Variables

Never commit your real `.env` file.

Use `.env.example` as a guide.
