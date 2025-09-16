# SETUP — UI Dashboards (Frontend + Backend)

## Prerequisites
- Node.js (>= 18 recommended) and npm
- Git (optional)

## Steps

### Backend
1. Open terminal and cd into `backend`:
   ```
   cd ui-dashboards/backend
   ```
2. Install:
   ```
   npm install
   ```
3. Start server:
   ```
   npm start
   ```
   Server starts at http://localhost:4000

   (For development with auto restart, install nodemon globally or run `npm run dev`)

### Frontend
1. Open a new terminal and cd into `frontend`:
   ```
   cd ui-dashboards/frontend
   ```
2. Install:
   ```
   npm install
   ```
3. Start dev server:
   ```
   npm run dev
   ```
4. Open the printed localhost URL (likely http://localhost:5173)

### Notes
- Frontend expects backend at `http://localhost:4000`. You can change `API_BASE` in `frontend/src/api.js` by setting an environment variable `VITE_API_BASE` when running Vite.
- Attach photo for a person: stored in browser `localStorage` under key `person_photo_<id>` so it persists.

## Deploying
- Frontend: build (`npm run build`) and host on Vercel/Netlify or similar.
- Backend: host on Render/Railway/Heroku. Ensure CORS is enabled (already enabled).
- Update frontend `VITE_API_BASE` to backend URL in production or replace `api.js`.

## Troubleshooting
- If CORS issues appear on deploy, ensure your hosting allows cross-origin or set correct allowed origins.
