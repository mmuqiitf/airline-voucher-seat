# Frontend — Airline Voucher Seat Assignment Application

The frontend user interface built with **React 19**, **Vite**, **Tailwind CSS v4**, **Axios**, and **TanStack React Query**.

## Features

- **Flight & Crew Entry Form**: Crew Name, Crew ID, Flight Number, Flight Date, and Aircraft Type selector.
- **Two-step Generation Flow**: Performs `POST /api/check` validation before attempting `POST /api/generate`.
- **Interactive Visual Cabin Map**: Renders an aircraft layout highlighting assigned seats and aisle spacing.
- **Responsive & Accessible Design**: Built with Tailwind CSS v4 styling, aria labels, and alert states.

## Setup & Running

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment File:**
   ```bash
   cp .env.example .env
   ```
   Ensure `VITE_API_BASE_URL` points to the Laravel API server (default: `http://localhost:8080/api`).

3. **Start Development Server:**
   ```bash
   npm run dev
   ```
   App will open at `http://localhost:5173`.

4. **Build for Production:**
   ```bash
   npm run build
   ```
