# Shoukheen E-Commerce Platform

A full-stack e-commerce application built with **Next.js 16 (frontend)** and **Laravel 11 (backend API)**.

## Tech Stack

- **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS
- **Backend**: Laravel 11, PHP 8.2+, Sanctum (API auth), Spatie Roles & Permissions
- **Database**: MySQL (XAMPP / MariaDB)

## Project Structure

```
shoukheen/
├── frontend/     # Next.js 16 application
└── backend/      # Laravel 11 REST API
```

## Setup Instructions

### Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan db:seed
php artisan serve --port=8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Demo Credentials

| Role          | Email                         | Password      |
|---------------|-------------------------------|---------------|
| Super Admin   | admin@shoukheen.com.bd        | password123   |
| Store Manager | manager@shoukheen.com.bd      | password123   |
| Customer      | customer@example.com          | password123   |
