# The Techies Stats Calc

Educational statistics software from The Techies. Slogan: Explore. Build. Innovate.

**Status:** Local accounts and the Phase 2 shell are in place. Official calculations are not available yet.

License: **GPL-3.0**. See `LICENSE`.

## What exists now

- `legacy/statcalc/`: the original StatCalc C command-line tool, frozen. It still builds and its known-answer tests still run.
- `frontend/`: React, TypeScript, Vite, and Tailwind CSS workbench. Planned navigation is grouped, the theme is dark navy and electric blue, and the working screens are the dashboard, local dataset editor, sign-in, registration, and recovery.
- `backend/`: FastAPI and SQLite. Routes include `GET /api/v1/health` and local account routes for register, sign-in, logout, current user, and one-time recovery.
- Passwords and recovery codes are stored only as Argon2id hashes. The recovery code is shown once at registration.
- The dataset editor accepts, pastes, edits, and removes numbers on the current screen. Scratch editing works while signed out. It does not compute official statistics in the browser.
- Saving datasets still requires sign-in. Dataset storage, calculation modules, history, charts, and reports are not implemented.

## Legacy CLI

Requires a C99 compiler and Make.

```bash
make legacy
make legacy-test
./legacy/statcalc/statcalc 2 4 4 4 5 5 7 9
```

The legacy program reads numbers from arguments, standard input, or one CSV column. It prints sample size, minimum, maximum, mean, median, Q1, Q3, range, IQR, population and sample variance and standard deviation, and mean absolute deviation. `--steps` is accepted and reports that formulas are not implemented.

## Local web app

Backend, Python 3.12:

```bash
python3 -m venv backend/.venv
# Windows: backend\.venv\Scripts\activate
# Linux or macOS: source backend/.venv/bin/activate
python -m pip install -r backend/requirements-dev.txt
# CI installs the hash-locked file instead:
# python -m pip install --require-hashes --only-binary ":all:" -r backend/requirements.lock
cd backend
python -m pytest
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Health check: `GET http://127.0.0.1:8000/api/v1/health`

Frontend, Node 22:

```bash
cd frontend
npm ci
# CI uses: npm ci --ignore-scripts
npm test
npm run dev
```

The Vite dev server proxies `/api` to `http://127.0.0.1:8000`. Open `http://127.0.0.1:5173`.

## Target machine

The planned web app is meant to run locally on Windows 10 with 8 GB RAM. That runtime has not been verified. Calculation modules belong to later phases.
