# Python Web App Template

A modern web application template using **React.js** for the frontend and **FastAPI** for the backend.

## Project Structure

```
├── backend/           # FastAPI backend
│   ├── main.py       # Main application file
│   └── requirements.txt
├── frontend/          # React.js frontend
│   ├── public/
│   ├── src/
│   └── package.json
└── README.md
```

## Prerequisites

- Python 3.8+
- Node.js 16+
- npm 8+

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run the FastAPI server:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

   The API will be available at http://localhost:8000

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The React app will be available at http://localhost:3000

## API Endpoints

- `GET /` - Welcome message
- `GET /api/health` - Health check endpoint
- `GET /api/items` - Get list of items

## Development

The frontend is configured to proxy API requests to the backend server running on port 8000. Make sure both servers are running during development.

## Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Building for Production

### Frontend Build
```bash
cd frontend
npm run build
```

This creates a `build` directory with optimized production files.