# The Techies Stats Calc

Educational statistics software from The Techies. Slogan: Explore. Build. Innovate.

**Status:** Phase 1 repository setup only. The web application is not built yet.

License: **GPL-3.0**. See `LICENSE`.

## What exists now

- `legacy/statcalc/`: the original StatCalc C command-line tool, frozen. It still builds and its known-answer tests still run. Behaviour was not changed when the files moved.
- `frontend/`: a React, TypeScript, Vite, and Tailwind CSS skeleton. It shows a setup notice. It does not calculate statistics, sign users in, or show a dashboard.
- `backend/`: a FastAPI and SQLite skeleton. The only API route is `GET /api/v1/health`.
- Calculation modules, local accounts, charts, datasets, history, and reports are not implemented.

## Legacy CLI

Requires a C99 compiler and Make.

```bash
make legacy
make legacy-test
./legacy/statcalc/statcalc 2 4 4 4 5 5 7 9
```

The legacy program reads numbers from arguments, standard input, or one CSV column. It prints sample size, minimum, maximum, mean, median, Q1, Q3, range, IQR, population and sample variance and standard deviation, and mean absolute deviation. `--steps` is accepted and reports that formulas are not implemented.

## Web skeletons

These commands install the pinned dependencies and run the setup checks. They do not start the finished product, because that product is not built yet.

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

The Vite dev server proxies `/api` to `http://127.0.0.1:8000`.

## Target machine

The planned web app is meant to run locally on Windows 10 with 8 GB RAM. That runtime has not been verified. Accounts, calculation modules, and the dashboard belong to later phases.
