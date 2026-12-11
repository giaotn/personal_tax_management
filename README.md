# Personal Tax Management

A full-stack web application for managing personal income tax information, declarations, deductions, dependents, and tax payments.

## Tech Stack

### Backend
- **Python** – Programming language
- **FastAPI** – REST API framework
- **SQLAlchemy** – ORM for database operations
- **Pydantic** – Data validation and serialization
- **PostgreSQL** – Relational database

### Frontend
- **React** – UI library
- **TypeScript** – Static typing
- **Vite** – Development server and build tool
- **Tailwind CSS v4** – Styling
- **React Router** – Client-side routing
- **Axios** – HTTP client
- **React Hook Form + Zod** – Form management and validation
- **Lucide React** – Icons

## Project Structure

```text
personal-tax-management/
│
├── backend/
│   ├── app/
│   │   ├── models/       # SQLAlchemy database models
│   │   ├── schemas/      # Pydantic schemas
│   │   ├── routers/      # API endpoints
│   │   ├── services/     # Business logic
│   │   └── ...
│   │
│   ├── .venv/
│   └── main.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── types/
│   │
│   └── package.json
│
├── .env
├── .gitignore
└── README.md
```

## Features

- Taxpayer management
- Income management
- Dependent management
- Tax declaration management
- Tax deduction management
- Tax payment tracking
- Progressive tax bracket management
- Tax calculation and payment summaries

## Requirements

- Python
- Node.js and npm
- PostgreSQL
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd personal-tax-management
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.venv\Scripts\activate
```

Install backend dependencies:

```bash
pip install -r requirements.txt
```

Configure the PostgreSQL connection in the environment configuration before starting the backend.

Run the FastAPI application from the directory containing `main.py`:

```bash
uvicorn main:app --reload
```

Backend API documentation:

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

http://localhost:5173

## Application Architecture

The application follows a layered backend architecture:

```text
React Frontend
      |
      | HTTP Requests
      v
FastAPI Routers
      |
      v
Service Layer
      |
      v
SQLAlchemy ORM
      |
      v
PostgreSQL Database
```

### Backend Responsibilities

- **Models:** Define database tables and relationships.
- **Schemas:** Validate incoming data and structure API responses.
- **Routers:** Handle HTTP requests and responses.
- **Services:** Implement business logic and database operations.

### Frontend Responsibilities

- **Components:** Reusable UI elements.
- **Pages:** Application pages.
- **Features:** Feature-specific modules.
- **Hooks:** Reusable React logic.
- **Lib:** Shared libraries and API configuration.
- **Types:** TypeScript type definitions.

## Development Status

- [x] Backend core modules
- [x] Backend database models and schemas
- [x] Backend routers
- [x] Initial Sidebar UI
- [ ] Frontend layout and navigation
- [ ] Dashboard
- [ ] Frontend API integration
- [ ] CRUD interfaces
- [ ] Form validation and error handling
- [ ] End-to-end testing

## License

This project is currently developed for educational and personal use.
