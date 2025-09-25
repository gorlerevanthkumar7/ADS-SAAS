# Playable Ads SaaS Backend

A backend service for managing playable ads projects with features for project creation, asset uploads (images/videos), video rendering via a job queue, and analytics tracking.

---

## Table of Contents

- [About The Project](#about-the-project)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running The Application](#running-the-application)
- [API Documentation](#api-documentation)
- [API Endpoints](#api-endpoints)
- [File Upload Restrictions](#file-upload-restrictions)
- [Video Rendering](#video-rendering)
- [Error Handling](#error-handling)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## About The Project

This backend system supports creating playable ad projects, uploading media assets, processing media rendering jobs asynchronously, and logging user analytics events. It uses Node.js, Express, PostgreSQL, Redis, Multer for file upload management, BullMQ for queue handling, and FFmpeg for video processing.

---

## Prerequisites

- Node.js v16 or later
- PostgreSQL database
- Redis server
- FFmpeg installed and added to system PATH
- Git (for cloning repo)

---

## Installation

- git clone https://github.com/gorlerevanthkumar7/ADS-SAAS.git
- cd playable-ads-saas
- npm install

---

## Configuration

Create a `.env` file in the project root (use `.env.example` if provided) and add:
- DBUSER=postgres
- DBPASSWORD=your_db_password
- DBHOST=localhost
- DBPORT=5432
- DBSCHEMA=your_database_name
- DBDIALECT=postgres

- REDISHOST=127.0.0.1
-REDISPORT=6379

- JWT_SECRET=your_jwt_secret_key

Make sure PostgreSQL and Redis are running and accessible with the above credentials.

---

## Running The Application

Start the main server (including the worker queue):
- npm run server

---

## API Documentation

Swagger API docs are available at:
http://localhost:8888/api-docs

Use the **Authorize** button in Swagger UI to set your JWT token for authorized endpoints.

---

## API Endpoints

| Endpoint                   | Method | Description                                  | Auth required |
|----------------------------|--------|----------------------------------------------|---------------|
| `/project`                 | POST   | Create a new project                         | Yes           |
| `/project/{id}/assets`     | POST   | Upload a single image or video asset         | Yes           |
| `/project/{id}/render`     | POST   | Enqueue a video render job for a project     | Yes           |
| `/jobs/{id}`               | GET    | Get status of a render job                    | Yes           |
| `/analytics`               | POST   | Log analytics events (play, click, etc.)     | Yes           |
| `/login`                   | POST   | User login to receive JWT token               | No            |

---

## File Upload Restrictions

- Only one file is accepted per upload to `/project/{id}/assets`.
- Accepted MIME types: `image/jpeg`, `image/png`, `image/jpg`, `video/mp4`, `video/mpeg`, `video/quicktime`.
- Uploading multiple files or unsupported types will return a 400 error with helpful message.

---

## Video Rendering

- Video rendering jobs are processed asynchronously using BullMQ and Redis.
- FFmpeg overlays watermark text "Rendered Compressed" during rendering.
- Render job status can be polled via `/jobs/{id}` endpoint.

---

## Error Handling

- Validation errors return status 400 with descriptive JSON messages.
- Authentication errors return status 401 or 403.
- Server errors return status 500.
- Multer upload errors are caught and returned with friendly messages.

---

## Troubleshooting

- Ensure the `.env` file has the correct DB, Redis, and JWT configurations.
- Verify PostgreSQL and Redis servers are running.
- Confirm FFmpeg is installed by running `ffmpeg -version` in your terminal.
- Check logs for worker and server for detailed error messages.
- If authentication fails, verify token format and validity.

---

## Contributing

Contributions, issues, and feature requests are welcome! Please open an issue or pull request for any improvements.

---
## Authentication

Use the following credentials to obtain a JWT token via POST `/login`:

- Username: admin
- Password: Admin@123

Request body example:

{
  "user": "admin",
  "password": "Admin@123"
}

The response will contain a JWT token which must be included in the `Authorization` header as:

Authorization: Bearer <token>

for all protected endpoints.

---