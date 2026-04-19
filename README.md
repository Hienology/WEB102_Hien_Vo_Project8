# WEB102_Hien_Vo_Project8
Glorified CRUD made by a (somewhat) F1 fan.

---

# 🏎 Future Champions – Young Driver Academy

A full-stack motorsport team-builder web app. Act as a professional head scout: draft fictional young racing prodigies (aged 15–25), view your **Garage** roster, inspect detailed scouting reports, update performance data, and release underperforming talent — all powered by real-time CRUD against a Supabase database.

## Screenshots

| Garage | Draft Driver |
|--------|-------------|
| ![Garage](https://github.com/user-attachments/assets/779ecb5f-24ac-4991-94e5-1e9b13b34b04) | ![Draft Driver](https://github.com/user-attachments/assets/fcca67dd-98f6-4aa1-ba5b-1b358e714421) |

## Features

- **Draft Driver** – Create a driver with name, age (15–25), years of experience, and academy affiliation.
- **Garage** – View all drafted drivers sorted by most recently added; includes roster analytics (avg age, % per academy).
- **Scouting Report** – Unique URL per driver (`/driver/:id`) with full details and a Championship Potential % metric.
- **Edit Driver** – Pre-filled update form with Save Changes and Release Driver (delete) actions.
- **Academy-specific styling** – Each card dynamically applies the academy's brand colour and glow effect.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite + React Router v6 |
| Styling | Tailwind CSS v3 |
| Backend / DB | Supabase (PostgreSQL) |

## Supabase Setup

1. Create a new Supabase project.
2. Create a table named **`drivers`** with these columns:

   | Column | Type | Notes |
   |--------|------|-------|
   | `id` | int8 | Primary key, auto-increment |
   | `created_at` | timestamptz | Default `now()` |
   | `name` | text | |
   | `age` | int8 | |
   | `experience_years` | int8 | |
   | `academy` | text | |

3. Disable Row Level Security on the `drivers` table (this is a single-user dev project).

## Local Development

```bash
# 1. Clone the repo
git clone https://github.com/Hienology/WEB102_Hien_Vo_Project8.git
cd WEB102_Hien_Vo_Project8

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Edit .env and fill in your Supabase URL and anon key

# 4. Start the dev server
npm run dev
# → http://localhost:5173
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon/public key |

Copy `.env.example` to `.env` and fill in your values. **Never commit `.env` to version control.**

## Routes

| Path | Page |
|------|------|
| `/` | Garage (roster gallery) |
| `/create` | Draft Driver form |
| `/driver/:id` | Driver scouting report |
| `/edit/:id` | Edit / release driver |

## Deployment

Deploy the frontend to **Vercel** or **Netlify** (connect GitHub repo) and set the `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` environment variables in the platform dashboard.
