# Airline Voucher Seat Assignment Application

A full-stack web application built for an airline promotional campaign to assign **3 unique, non-repeating seat numbers** to voucher winners per flight.

- **Backend:** PHP Laravel 13, SQLite Database, Eloquent ORM, Service Classes, Form Requests, API Resources, PHPUnit / Laravel Test suite.
- **Frontend:** React 19, Vite, Tailwind CSS v4, Axios, TanStack React Query (`@tanstack/react-query`), Lucide React Icons.

---

## Deliverables Structure

```text
project/
├── frontend/             # React 19 application (Vite)
├── backend/              # Laravel application
├── docs/                 # Requirements and Assessment PDF
├── README.md             # Complete build and run instructions
└── docker-compose.yml    # Docker setup (Laravel Sail)
```

---

## 1. Prerequisites

- **PHP:** 8.2+ or 8.4+
- **Composer:** 2.x+
- **Node.js:** 18.x+ or 20.x+
- **npm:** 9.x+
- **Docker & Docker Compose** *(Optional, for running with Laravel Sail)*

---

## 2. Step-by-Step Installation & Setup

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install PHP dependencies:**
   ```bash
   composer install
   ```

3. **Configure Environment Variables:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Configure SQLite Database:**
   In `backend/.env`, verify SQLite configuration:
   ```env
   DB_CONNECTION=sqlite
   ```
   Create the SQLite database file if it does not exist:
   ```bash
   touch database/database.sqlite
   ```

5. **Run Migrations:**
   ```bash
   php artisan migrate
   ```

6. **Start the Backend API Server:**
   ```bash
   php artisan serve --port=8080
   ```
   The backend REST API will be available at `http://localhost:8080/api`.

---

### Frontend Setup

1. **Open a new terminal and navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   ```bash
   cp .env.example .env
   ```
   *`frontend/.env` contains:*
   ```env
   VITE_API_BASE_URL=http://localhost:8080/api
   ```

4. **Start the Frontend Development Server:**
   ```bash
   npm run dev
   ```
   The React application UI will be accessible at `http://localhost:5173`.

---

## 3. Running via Docker / Laravel Sail (Optional)

1. From the project root or `backend/` directory:
   ```bash
   cd backend
   ./vendor/bin/sail up -d
   ```

2. Run database migrations inside the container:
   ```bash
   ./vendor/bin/sail artisan migrate
   ```

3. Run backend tests inside the container:
   ```bash
   ./vendor/bin/sail test
   ```

---

## 4. Running Backend Tests

Backend tests cover the check endpoint, seat generation logic, composite duplicate constraints, validation rules, and aircraft seat layout restrictions:

```bash
cd backend
php artisan test
```

---

## 5. Aircraft Seat Layout Rules

| Aircraft Type | Row Range | Seats per Row | Notes / Example Seats |
| :--- | :---: | :---: | :--- |
| **ATR** | 1–18 | `A`, `C`, `D`, `F` | Excludes seats `B` and `E` (e.g. `1A`, `18F`). Seat `5B` is invalid. |
| **Airbus 320** | 1–32 | `A`, `B`, `C`, `D`, `E`, `F` | Standard 6-abreast cabin (e.g. `1A`, `32F`). |
| **Boeing 737 Max** | 1–32 | `A`, `B`, `C`, `D`, `E`, `F` | Standard 6-abreast cabin (e.g. `1A`, `32F`). |

---

## 6. API Endpoints Reference

### 1. `POST /api/check`
Checks whether voucher assignments already exist for a given flight number and date.

**Request Body:**
```json
{
  "flightNumber": "GA102",
  "date": "2025-07-12"
}
```

**Response Body (Not Found):**
```json
{
  "exists": false
}
```

**Response Body (Already Assigned):**
```json
{
  "exists": true
}
```

---

### 2. `POST /api/generate`
Generates 3 random unique seats based on aircraft layout, saves the voucher record in SQLite, and returns the assigned seat codes.

**Request Body:**
```json
{
  "name": "Sarah",
  "id": "98123",
  "flightNumber": "ID102",
  "date": "2025-07-12",
  "aircraft": "Airbus 320"
}
```

**Response Body (Success):**
```json
{
  "success": true,
  "seats": [
    "3B",
    "7C",
    "14D"
  ]
}
```

---

## 7. Architecture Highlights

- **`App\Services\SeatGeneratorService`**: Encapsulates random seat selection logic and aircraft layout mapping.
- **`App\Http\Requests\CheckVoucherRequest` & `GenerateVoucherRequest`**: Handles input validation with custom error messages.
- **`App\Http\Resources\VoucherResource`**: Formats JSON responses cleanly.
- **`App\Exceptions\VouchersAlreadyGeneratedException`**: Formats duplicate error responses cleanly.
- **Database Composite Unique Index**: Ensures `['flight_number', 'flight_date']` integrity at the database level.
