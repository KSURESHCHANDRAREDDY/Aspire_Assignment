# College Dashboard

A full-stack application to browse colleges, manage favorites, and work with reviews. The backend is an Express/MongoDB API and the frontend is a React app built with Vite.

## Project Structure
- **`backend/`**: Express server, MongoDB models, routes, and seed scripts
- **`frontend/`**: React + Vite single-page application

## Tech Stack
- **Frontend**: React 18, React Router, Axios, Vite, Tailwind CSS
- **Backend**: Node.js, Express, Mongoose, express-validator, CORS, Morgan, dotenv
- **Database**: MongoDB

## Prerequisites
- Node.js (LTS recommended) and npm
- A running MongoDB instance (local or cloud)

## Quick Start (Local)

### 1) Backend
1. Open a terminal in `backend/`.
2. Create a `.env` file:
   ```env
   MONGODB_URI=mongodb://localhost:27017/college_dashboard
   PORT=5000
   ```
3. Install dependencies and start the server:
   ```bash
   npm install
   npm run dev
   # or: npm start
   ```
4. (Optional) Seed sample data:
   ```bash
   npm run seed
   ```
5. The API will be available by default at `http://localhost:5000` with routes under `/api`, e.g. `http://localhost:5000/api/colleges`.

### 2) Frontend
1. Open another terminal in `frontend/`.
2. Create a `.env` file to point the app at your backend API:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
3. Install dependencies and start the dev server:
   ```bash
   npm install
   npm run dev
   ```
4. Open the URL shown by Vite (typically `http://localhost:5173`).

## Available Scripts

### Backend (`backend/package.json`)
- **`npm run dev`**: Start server with nodemon
- **`npm start`**: Start server with Node
- **`npm run seed`**: Seed database from `seed/seed.js` and `seed/colleges.json`

### Frontend (`frontend/package.json`)
- **`npm run dev`**: Start Vite dev server
- **`npm run build`**: Build production bundle
- **`npm run preview`**: Preview the production build locally

## Environment Variables
- **Backend** (`backend/.env`):
  - `MONGODB_URI`: MongoDB connection string
  - `PORT` (optional): Port for the API server (defaults to `5000`)
- **Frontend** (`frontend/.env`):
  - `VITE_API_URL`: Base URL for Axios (defaults to `http://localhost:5000/api` if not set, per `src/services/api.js`)

## API Base
- Backend mounts routes under `/api`:
  - `GET /api/colleges`
  - `.../reviews`
  - `.../favorites`

## Additional Notes
- Ensure MongoDB is running and accessible via `MONGODB_URI` before starting the backend or seeding.
- If you change the backend `PORT`, update `VITE_API_URL` accordingly.
- For production, build the frontend (`npm run build` in `frontend/`) and deploy the backend separately, configuring CORS and environment variables as needed.
