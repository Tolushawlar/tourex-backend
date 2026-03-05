# Epic Escapes Backend API

Backend API for Epic Escapes flight booking platform with Duffel API integration and Supabase database.

## Features

- User authentication (register, login, JWT tokens)
- Flight search via Duffel API
- Airport search
- Popular destinations
- Booking management (create, view, cancel)
- Supabase database integration

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3001
DUFFEL_API_KEY=your_duffel_api_key_here
JWT_SECRET=your_jwt_secret_here
SUPABASE_URL=your_supabase_url_here
SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 3. Setup Supabase Database

1. Create a new project on [Supabase](https://supabase.com)
2. Go to SQL Editor in your Supabase dashboard
3. Run the SQL script from `database/schema.sql`
4. Copy your project URL and anon key to `.env`

### 4. Start the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires auth)

### Flights

- `POST /api/flights/search` - Search flights
- `GET /api/flights/airports?query=` - Search airports
- `GET /api/flights/places` - Get popular places

### Bookings

- `POST /api/bookings` - Create booking (requires auth)
- `GET /api/bookings` - Get user bookings (requires auth)
- `GET /api/bookings/:id` - Get booking by ID (requires auth)
- `PATCH /api/bookings/:id/cancel` - Cancel booking (requires auth)

## Database Schema

### Users Table
- id (UUID)
- email (VARCHAR)
- password (VARCHAR, hashed)
- first_name (VARCHAR)
- last_name (VARCHAR)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### Bookings Table
- id (UUID)
- user_id (UUID, foreign key)
- booking_reference (VARCHAR)
- flight_data (JSONB)
- passengers (JSONB)
- total_amount (DECIMAL)
- currency (VARCHAR)
- status (VARCHAR: confirmed, cancelled, completed)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Frontend Integration

Update your frontend `.env` file:

```env
VITE_API_URL=http://localhost:3001/api
```
