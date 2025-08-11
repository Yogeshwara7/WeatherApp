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

## MongoDB Atlas (Cloud) Setup
Follow these steps to create a free cluster and get your connection string:

1) Create cluster
- Go to `https://www.mongodb.com/cloud/atlas` and create/sign in
- Create a project and a Free (M0) cluster (any region)

2) Create database user
- In Atlas, go to Database Access → Add New Database User
- Choose Authentication Method: Password
- Username/Password: pick something you can remember
- Database User Privileges: Built-in Role → Atlas Admin (or Read/Write to your DB)
- Save

3) Allow your IP
- Network Access → Add IP Address → Allow Access from Anywhere (0.0.0.0/0) or add your specific IP

4) Get connection string
- Database → Connect → Drivers → copy the connection string that looks like:
  ```
  mongodb+srv://USERNAME:PASSWORD@CLUSTER-ID.mongodb.net/DB_NAME?retryWrites=true&w=majority&appName=CLUSTER_NAME
  ```
- Replace USERNAME and PASSWORD with the user you created
- Replace DB_NAME with your database name, e.g. `weatherapp`

5) Put it in `backend/.env`
```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-id>.mongodb.net/weatherapp?retryWrites=true&w=majority&appName=<cluster-name>
```

6) Start the backend
```bash
cd backend
npm install
npm run dev
```
If the connection fails, the server will log an error. Double‑check:
- Username/password have no angle brackets
- Your IP is allowed in Network Access
- The cluster is in a ready state
- You can reach the internet (no proxy block)
