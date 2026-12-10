# JobConnect

A MERN job portal with Job Seeker, Recruiter, and Admin roles.

## Requirements
- Node.js 20.19+ or 22.12+
- MongoDB Atlas or local MongoDB

## Setup

### Backend
1. Open `backend` in a terminal.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and enter your MongoDB URI and a strong JWT secret.
4. Run `npm run dev`.

Backend runs on `http://localhost:5000` by default.

### Frontend
1. Open `frontend` in another terminal.
2. Run `npm install`.
3. Optionally copy `.env.example` to `.env` and set `VITE_API_URL`.
4. Run `npm run dev`.

Frontend runs on `http://localhost:5173` by default.

## Admin account
Public registration intentionally allows only Job Seeker and Recruiter accounts. To grant Admin access, create a normal account, then change that user's `role` field to `admin` in the MongoDB `users` collection. Log out and sign in again, selecting Admin. Never expose admin registration publicly.

## Main features
- Authentication and role-based route protection
- Job Seeker profile, job search, job details, applications and withdrawal
- Recruiter job posting, editing, closing/deleting jobs, applicant review and status updates
- Admin overview, user activation/deactivation, job moderation and application review

## Notes
- Resume submission currently accepts a URL. File upload/storage is not configured.
- For production, configure HTTPS, production CORS, secure HttpOnly cookie-based authentication, input validation, rate limiting, and cloud file storage.
- Never commit `.env` or share JWT tokens.
