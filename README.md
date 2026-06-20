# Hello Ping Service - Frontend

A React + TypeScript frontend that demonstrates connectivity to a Node.js backend service.

## Features

- Fetches ping data from backend API
- Displays service status and connection information
- Handles loading, success, and error states
- Responsive, modern UI
- Auto-refresh capability

## Tech Stack

- React 19
- TypeScript
- Vite (build tool)
- Axios (HTTP client)
- CSS3 (modern styling)

## Prerequisites

- Node.js 18+ and npm
- Backend server running (see below)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Backend Server

First, ensure the backend server is running:

```bash
cd ../backend
npm install
npm start
```

The backend will start on `http://localhost:3001`

### 3. Start the Frontend Development Server

```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

### 4. View the Application

Open your browser and navigate to `http://localhost:3000`

## API Integration

The frontend communicates with the backend API at `http://localhost:3001/api`:

- `GET /api/ping` - Returns service status
- `GET /api/health` - Health check endpoint

## Project Structure

```
web/
├── src/
│   ├── services/
│   │   └── api.ts          # API client and service functions
│   ├── App.tsx             # Main application component
│   ├── App.css             # Application styles
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── index.html             # HTML template
└── package.json           # Dependencies and scripts
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Development

The frontend is configured with:
- TypeScript strict mode
- ESLint for code quality
- Vite for fast development and building
- Hot Module Replacement (HMR)

## Connecting to Backend

The frontend proxies API requests to `http://localhost:3001` during development. If you need to change the backend URL, update the `API_BASE_URL` in `src/services/api.ts`.

## Troubleshooting

### Backend Connection Issues

1. Ensure the backend is running: `curl http://localhost:3001/api/health`
2. Check that CORS is enabled on the backend for `http://localhost:3000`
3. Verify no firewall is blocking port 3001

### Frontend Build Issues

1. Clear node_modules and reinstall: `rm -rf node_modules && npm install`
2. Check TypeScript errors: `npx tsc --noEmit`

## License

MIT

## Development Server Configuration

The Vite development server is configured to:

1. Run on port 3000
2. Proxy API requests to the backend at `http://localhost:3001`
3. Enable CORS handling during development

This means you can make API calls to `/api/ping` from your React components, and they will be automatically proxied to the backend server.
