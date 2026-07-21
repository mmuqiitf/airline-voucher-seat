# Airline Voucher Seat Assignment Application

A web application built for an airline promotional campaign to assign **3 unique seat numbers** to voucher winners per flight.

- **Backend:** PHP Laravel 13, SQLite, Eloquent ORM, Service Classes, Form Requests, API Resources.
- **Frontend:** React 19, Vite, Tailwind CSS, Shadcn UI styling, Axios, TanStack React Query (`@tanstack/react-query`), Lucide Icons.

---

## Deliverables Structure

```
project/
├── frontend/             # React 19 application (Vite)
├── backend/              # Laravel application
├── README.md             # Instructions to build and run
└── docker-compose.yml    # Docker setup (Laravel Sail)
```

---

## 1. Prerequisites

- **PHP:** 8.3+ or 8.4+
- **Composer:** 2.x+
- **Node.js:** 18.x+ or 20.x+
- **npm:** 9.x+
- **Docker & Docker Compose** (Optional, for running with Laravel Sail)

---

## 2. Step-by-Step Installation

### Backend Setup

1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```

2. Install PHP dependencies:
   ```bash
   composer install
   ```

3. Configure Environment Variables:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. Configure Database (SQLite):
   In `backend/.env`, ensure SQLite is configured:
   ```env
   DB_CONNECTION=sqlite
   DB_DATABASE=/absolute/path/to/backend/database/vouchers.db
   ```
   *Note: Create the database file if it does not exist:*
   ```bash
   touch database/vouchers.db
   ```

5. Run Migrations:
   ```bash
   php artisan migrate
   ```

6. Start the Backend API Server:
   ```bash
   composer dev
   ```
   or
   ```bash
   php artisan serve --port=8080
   ```
   The backend REST API will be available at `http://localhost:8080/api`.

---

### Frontend Setup

1. Open a new terminal and navigate to `frontend/`:
   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Start the Frontend Development Server:
   ```bash
   npm run dev
   ```
   The React UI will be accessible at `http://localhost:5173`.

---

## 3. Running via Docker / Laravel Sail (Optional)

1. From the project root or `backend/` directory:
   ```bash
   cd backend
   ./vendor/bin/sail up -d
   ```

2. Run migrations inside the container:
   ```bash
   ./vendor/bin/sail artisan migrate
   ```

3. Run PHPUnit tests inside the container:
   ```bash
   ./vendor/bin/sail test
   ```

---

## 4. Running Backend Tests

Backend tests cover the check endpoint, seat generation logic, composite duplicate constraints, and aircraft seat layout rules:

```bash
cd backend
vendor/bin/phpunit
```

---

## 5. API Endpoints

### 1. `POST /api/check`
Checks if voucher assignments already exist for a given flight and date.

**Request Body:**
```json
{
  "flightNumber": "GA102",
  "date": "2025-07-12"
}
```

**Response Body:**
```json
{
  "exists": false
}
```

### 2. `POST /api/generate`
Generates 3 random unique seats based on aircraft layout, saves the record, and returns the result.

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

**Response Body:**
```json
{
  "success": true,
  "seats": ["3B", "7C", "14D"]
}
```
