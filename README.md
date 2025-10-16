# AI Resume Analyser

## What this is
A simple resume analyser project (React frontend + Express backend) that runs from a single server.
It extracts text from uploaded PDF resumes (or pasted text), compares with a provided job description,
and returns a percentage 'chance' score along with a short breakdown.

## How to use

1. Install dependencies:
   ```
   npm run install:all
   ```

2. Build client:
   ```
   npm run build
   ```

3. Start server:
   ```
   npm start
   ```

Server runs on port 4000 by default. Open `http://localhost:4000` after building.

### Notes
- This project uses a heuristic analyzer (keyword overlap + years extraction). It's not a trained ML model.
- For production-quality AI scoring, plug in an NLP model / API (OpenAI or local model) and enhance parsing.

