## FORM BUILDER APPLICATION

A full-stack web application for creating and managing dynamic forms with analytics capabilities.

## TECH STACK

FRONTEND:
Next.js 15 with TypeScript
Tailwind CSS
Chart.js for data visualization

BACKEND:
Go with Fiber framework
MongoDB database

PREREQUISITES:
Node.js (v18+)
Go (v1.19+)
MongoDB

## SETUP INSTRUCTIONS

BACKEND SETUP:

1. Navigate to the backend directory:
cd backend
```

2. Install dependencies:
go mod download
```

3. Ensure MongoDB is running on `localhost:27017`

4. Start the server:
go run main.go
```

The backend will run on `http://localhost:8080`

FRONTEND SETUP:

1. Navigate to the frontend directory:
cd frontend
```

2. Install dependencies:
npm install
```

3. Start the development server:
npm run dev
```

The frontend will run on `http://localhost:3000`

## Project Structure

dune-assessment/
├── backend/
│   ├── config/          # Database configuration
│   ├── entity/          # Data models
│   ├── service/         # Business logic
│   └── main.go         # Server entry point
└── frontend/
    ├── app/
    │   ├── components/ # React components
    │   ├── forms/      # Form management
    │   ├── dashboard/  # Analytics
    │   └── lib/        # API utilities
    └── package.json

## Usage

1. Access the application at `http://localhost:3000`
2. Create forms with various question types
3. Save as drafts or publish immediately
4. Share published forms via public links
5. View analytics and responses in the dashboard