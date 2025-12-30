# Mininstagram — Image Upload Application

Designed and implemented a full-stack web application that
allows users to upload and view images.

## ✨ Features
- **Upload Images** — upload up to 20 images at once, each image must be ≤ 50 MB in size. (Accepted image type: png, jpeg, jpg, gif, webp)
- **Gallery** — Showing all uploaded images.

## 🛠️ Tech Stack
- **Frontend** — Vite + React + TailwindCSS
- **Backend** — Node.js + Express.js
- **Language** — Typescript
- **Database** — MongoDB
- **Storage** — MinIO
- **Testing** — Vitest

## 🚀 Quick Start

#### 1. Start all services
Smooth setup via one docker compose command.
```bash
docker compose up --build
```

This will launch:
| Service | URL |
|----------|----------|
| Frontend  | http://localhost:5173  |
| Backend API (HTTPS)  | https://localhost:4000  |
| Minio Console  | http://localhost:9001  |
| MinIO S3 API  | http://localhost:9000  |
| MongoDB  | internal  |


#### 2. Check health and proceed unsafe
Try access:

➡️ https://localhost:4000/health

Because the certificate is self-signed (HTTPS) , browsers might show:
```
Connection not secure / Proceed unsafe
```
Please proceed unsafe.

#### 3. Run Application
You can immediately use the website at:

➡️ http://localhost:5173

## 🧪 Running Tests
#### Frontend tests:
```bash
cd frontend
npm run test
```

#### Backend tests:
```bash
cd backend
npm run test
```

## 🧹 Linting
#### Frontend linting:
```bash
cd frontend
npm run lint
```

#### Backend linting:
```bash
cd backend
npm run lint
```

## ⚙️ Environment Variables
#### Frontend → frontend/.env
```bash
VITE_API_URL=https://localhost:4000

```

#### Backend → backend/.env
```bash
PORT=4000

MINIO_ENDPOINT=http://minio:9000
MINIO_ACCESS_KEY=minio
MINIO_SECRET_KEY=minio123
MINIO_BUCKET=mininstagram
MINIO_PUBLIC_URL=http://localhost:9000

MONGO_URI=mongodb://mongo:27017/mininstagram
```