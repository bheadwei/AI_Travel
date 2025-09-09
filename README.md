# AI Travel Planner MVP

This project is a Minimum Viable Product for an AI-powered travel planner.

## Project Structure

- `backend/`: Contains the Python FastAPI application.
- `frontend/`: Contains the static HTML, CSS, and JavaScript files.
- `docs/`: Contains all project documentation.
- `tests/`: Contains tests for the backend API.

## Setup

1.  Navigate to the `backend` directory.
2.  Create a virtual environment: `python -m venv venv`
3.  Activate it: `source venv/bin/activate` or `venv\Scripts\activate`
4.  Install dependencies: `pip install -r requirements.txt`
5.  Create a `.env` file from `.env.example` and add your Google API key.
6.  Run the server: `uvicorn app.main:app --reload`

Open the `frontend/index.html` file in your browser to use the application.
