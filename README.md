# Campus Lost and Found Portal (`fsd3-mt2`)

A full-stack web application built with **React (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose** for the Full Stack Development MT2 Practical Examination.

Students can report lost or found items on campus, browse/search/filter all submitted reports, view full item details, update report statuses (`Open` → `Claimed` / `Returned`), delete reports, and monitor summary statistics on the dashboard.

## Tech Stack

- **Frontend:** React 19, Vite 8, React Router 7, Fetch API
- **Backend:** Node.js, Express 5, Mongoose 9, CORS, dotenv
- **Database:** MongoDB (`CampusLostFoundDB`, collection: `items`)

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   │   └── _redirects
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ReportItem.jsx
│   │   │   ├── BrowseItems.jsx
│   │   │   └── ItemDetails.jsx
│   │   ├── services/
│   │   │   ├── item.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Item.js
│   ├── controllers/
│   │   ├── item.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── item.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── render.yaml
└── README.md
```

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Backend health check |
| `POST` | `/api/items` | Create a lost/found item report (default status: `Open`) |
| `GET` | `/api/items` | List all item reports (supports `search`, `reportType`, `category`, `status`) |
| `GET` | `/api/items/:id` | Get full details of a single item report |
| `PUT` | `/api/items/:id` | Update item details or status (`Open`, `Claimed`, `Returned`) |
| `DELETE` | `/api/items/:id` | Delete an item report |
| `GET` | `/api/dashboard` | Get dashboard statistics (`totalItems`, `lostItems`, `foundItems`, `openReports`, `claimedItems`, `returnedItems`, `recentItems`) |

## Local Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB connection string
npm run dev
```

The backend runs on `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The frontend runs on `http://localhost:5173`.

## Environment Variables

### Backend (`backend/.env`)

- `PORT` — Server port (default: `5000`)
- `MONGO_URI` — MongoDB connection string (connects to database `CampusLostFoundDB`)
- `CLIENT_ORIGIN` — Allowed frontend origin(s), comma-separated

### Frontend (`frontend/.env`)

- `VITE_API_BASE_URL` — Backend API base URL (e.g. `http://localhost:5000/api`)

## Deployment on Render

This repository includes a [`render.yaml`](./render.yaml) blueprint defining both services:

1. **Backend (Web Service):**
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Health Check Path: `/api/health`
   - Set env vars: `MONGO_URI`, `CLIENT_ORIGIN` (your deployed frontend URL)
2. **Frontend (Static Site):**
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Rewrite rule: `/*` → `/index.html`
   - Set env var: `VITE_API_BASE_URL` (e.g. `https://<your-backend>.onrender.com/api`)
