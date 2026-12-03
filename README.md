# GymTrack

![CI/CD](https://github.com/Tonje24/Gymtrack/actions/workflows/ci-cd.yml/badge.svg)

A simple workout log web app for students and beginners. Log your workouts, look back at your history and see how often you train.

**Live app:** https://gymtrack-frontend-157757292541.us-central1.run.app

## Problem

A lot of people start working out but lose motivation because they can't see their progress. Notes on your phone get messy fast, and many fitness apps are full of ads or cost money. GymTrack gives you one easy place to log workouts and see that you're staying consistent.

## Features

- **Log a workout** with exercise, sets, reps, weight and date
- **Workout history** with the newest workouts first
- **Delete a workout** with a confirm message
- **Weekly overview** of training days and exercises for the last 4 weeks
- **Saved in PostgreSQL**, so workouts are kept after the app restarts
- **Works on phones**, with fields that stack on small screens

## Project Status

| Sprint | Goal | Status |
|---|---|---|
| Sprint 1 – MVP | Add, list and delete workouts, Docker and first deploy | ✅ Done |
| Sprint 2 – CI/CD | Automated tests and GitHub Actions deployment | ✅ Done |
| Sprint 3 – Features | Weekly overview, cloud database, bug fixes and polish | ✅ Done |

**Ideas for later:** edit workouts, filter by exercise, progress chart and personal best per exercise.

## Tech Stack

| Part | Technology |
|---|---|
| Frontend | React (Vite), served by nginx |
| Backend | Node.js with Express |
| Database | PostgreSQL (Neon in the cloud, Docker locally) |
| Tests | Jest and Supertest (backend), Vitest and Testing Library (frontend) |
| Containers | Docker and docker-compose |
| CI/CD | GitHub Actions |
| Deployment | Google Cloud Run |
| Project management | Jira and Confluence |

## Architecture

```
Browser ──> gymtrack-frontend (Cloud Run, nginx + React)
                │
                ▼
          gymtrack-backend (Cloud Run, Express API)
                │
                ▼
          PostgreSQL database (Neon)
```

The frontend gets the backend URL at build time through `VITE_API_URL`. The backend connects to the database through `DATABASE_URL`. Without `DATABASE_URL` the backend keeps workouts in memory, which is what the tests use.

## Run the app with Docker

You need [Docker Desktop](https://www.docker.com/products/docker-desktop/).

```bash
git clone https://github.com/Tonje24/Gymtrack.git
cd Gymtrack
docker compose up --build
```

Then open:
- App: http://localhost:3000
- API: http://localhost:5000/api/workouts

docker-compose starts PostgreSQL, the backend and the frontend. Workouts are saved in a Docker volume.

## Run without Docker

**Backend**
```bash
cd backend
npm install
npm start
```

**Frontend** (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```

## Tests

```bash
cd backend && npm install && npm test
cd frontend && npm install && npm test
```

| Part | What is tested |
|---|---|
| Backend | All API endpoints, input validation, the weekly overview calculation |
| Frontend | Form validation, formatting, week labels, local date, the main page and the weekly overview |

## CI/CD Pipeline

The workflow is in `.github/workflows/ci-cd.yml` and runs on every push and pull request to `main`.

1. **Test backend** – installs packages and runs the Jest tests
2. **Test and build frontend** – runs the Vitest tests and checks that the app builds
3. **Deploy** – only on a push to `main` and only if both test jobs pass:
   - builds and pushes the backend image and deploys `gymtrack-backend` to Cloud Run
   - reads the backend URL and builds the frontend with it
   - deploys `gymtrack-frontend` to Cloud Run

If a test fails, the deploy job is skipped, so broken code never reaches the live app.

### GitHub secrets

| Secret | What it is |
|---|---|
| `GCP_SA_KEY` | JSON key for the `github-actions` service account |
| `GCP_PROJECT_ID` | Google Cloud project ID |
| `GCP_REGION` | `us-central1` |
| `DATABASE_URL` | Connection string for the Neon PostgreSQL database |

The files `cloudbuild-backend.yaml` and `cloudbuild-frontend.yaml` are from Sprint 1, when the app was deployed manually with Cloud Build. They are kept as a manual backup.

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/workouts` | Get all workouts, newest first |
| POST | `/api/workouts` | Add a workout |
| DELETE | `/api/workouts/:id` | Delete a workout |
| GET | `/api/stats/weekly` | Training days and exercises for the last 4 weeks |

Example body for `POST /api/workouts`:
```json
{ "exercise": "Squat", "sets": 3, "reps": 8, "weight": 60, "date": "2026-12-03" }
```

## Git Workflow

Every feature was built on its own branch and merged into `main` with a pull request. GitHub Actions runs the tests on each pull request before it is merged.

| Branch | What it added |
|---|---|
| `feature/backend-api` | Express API, validation and tests |
| `feature/frontend-ui` | React form, workout list and delete |
| `feature/docker-setup` | Dockerfiles, docker-compose and Cloud Build files |
| `docs/readme-update` | First README |
| `feature/frontend-tests` | Vitest setup and frontend tests |
| `feature/ci-cd-pipeline` | GitHub Actions workflow for testing and deployment |
| `feature/weekly-overview` | Weekly overview endpoint, component and tests |
| `fix/ui-polish` | Date bug fix, success message and mobile layout |
| `docs/final-readme` | This README |

## AI Tool Usage

| Tool | What I used it for |
|---|---|
| Claude | Planning the project and sprints, writing the Express API, the React components, the Dockerfiles and docker-compose, writing the backend and frontend tests, writing the GitHub Actions workflow, creating the feature branches and commits, and writing this README |
| GitHub Copilot | Suggested commit messages when I edited files on GitHub |

Commits made with Claude are marked with `Co-Authored-By: Claude` in the commit message. I reviewed the code, tested the app locally with Docker, checked the pipeline runs in GitHub Actions and merged every pull request myself.

## Links

- Jira: https://laasby.atlassian.net/jira/software/projects/SCRUM/boards/1
- Confluence: https://laasby.atlassian.net/wiki/spaces/G/overview
