# Weather App (Full‑Stack)

A modern full‑stack weather application with a Node.js/Express backend and a React (Vite) frontend. Uses Open‑Meteo (free, no API key) for current weather and forecast. Supports saving searches to MongoDB Atlas and exporting data (JSON/CSV/PDF).

## Project Structure

```
Whether/
  backend/   # Express API, MongoDB, Open‑Meteo integration
  frontend/  # React (Vite) app
```

## Prerequisites
- Node.js 18+
- A MongoDB Atlas cluster (connection string)

## 1) Backend – Setup & Run

1. Create `backend/.env` from the example:
   ```env
   PORT=5000
   MONGODB_URI=YOUR_ATLAS_CONNECTION_STRING
   NODE_ENV=development
   ```
2. Install deps and start the API:
   - Windows PowerShell (no script policy issues):
     ```powershell
     cd backend
     cmd /c "npm install"
     cmd /c "npm run dev"
     ```
   - Or regular shell:
     ```bash
     cd backend
     npm install
     npm run dev
     ```
3. API runs at `http://localhost:5000`.

## 2) Frontend – Setup & Run

1. Create `frontend/.env` (optional):
   ```env
   VITE_API_BASE=http://localhost:5000/api
   VITE_APP_AUTHOR=Yogeshwara B
   VITE_APP_COMPANY=
   ```
2. Install and start:
   - Windows PowerShell:
     ```powershell
     cd frontend
     cmd /c "npm install"
     cmd /c "npm run dev"
     ```
   - Or regular shell:
     ```bash
     cd frontend
     npm install
     npm run dev
     ```
3. Open `http://localhost:5173`.

## Key Features
- Search weather by location (geocoding, reverse geocoding)
- Current weather + 5‑day forecast (Open‑Meteo)
- Save records to MongoDB (notes supported)
- CRUD operations on saved weather
- Export saved data: JSON, CSV, PDF
- Modern UI with responsive layout

## What Was Implemented / Improved
- Switched weather provider to Open‑Meteo (free, no API key)
- Normalized weather responses for frontend display
- Full CRUD endpoints and Mongoose model for saved records
- Export utilities (JSON/CSV via `json2csv`, PDF via `pdfkit`)
- Robust error handling and input validation (Zod)
- React app with modern UI (custom CSS), search form, cards, saved list
- Improved Saved page (clear place name, delete button, notes)
- Info page with highlighted developer card and PM Accelerator info
- PowerShell friendly commands (using `cmd /c` where helpful)

## API Endpoints (brief)
- `GET /api/health` – health check
- `POST /api/weather/preview` – preview current + forecast for a query or coordinates
- `POST /api/weather` – save a record
- `GET /api/weather` – list saved
- `GET /api/weather/:id` – get one
- `PATCH /api/weather/:id` – update notes
- `DELETE /api/weather/:id` – delete
- `GET /api/export/json|csv|pdf` – export all saved data

## Requirements (Dependencies)
See `requirements.txt` below for a consolidated list.

---

# Requirements (Libraries / Packages)

The app is managed via `npm`. These are the main runtime and dev dependencies used.

## Backend
- express
- mongoose
- dotenv
- cors
- axios
- zod
- pdfkit
- json2csv
- nodemon (dev)

## Frontend
- react
- react-dom
- react-router-dom
- axios
- vite
- @vitejs/plugin-react
- tailwindcss (for tooling only; styles are mostly custom CSS)
- postcss
- autoprefixer
- @tailwindcss/postcss
- eslint (dev)

You can also find exact versions in `backend/package.json` and `frontend/package.json`.

## Notes
- MongoDB is required for full CRUD/export. Weather preview works regardless.
- For Windows/PowerShell, prefer `cmd /c "npm ..."` to avoid execution policy blocks.
