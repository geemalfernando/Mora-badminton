# UMiSF Server

[![CI](https://github.com/geemalfernando/Mora-badminton/actions/workflows/ci.yml/badge.svg)](https://github.com/geemalfernando/Mora-badminton/actions/workflows/ci.yml)

The REST API behind the registration platform for the **University of Moratuwa International Shuttlers' Fest (UMiSF)**, a badminton tournament. It handles singles, doubles and team registrations, universities, companies, players, photos, feedback and admin users.

The matching React frontend is [Mora-badminton-frontend](https://github.com/geemalfernando/Mora-badminton-frontend).

## Tech stack

- Node.js 18+ and Express 4
- MongoDB with Mongoose 6
- Cloudinary with Multer for image uploads (optional; images fall back to data URLs in MongoDB)
- Deployed on Vercel as a serverless function (`api/[...path].js`), and runs as a normal server with `npm start`

## API overview

Every route is served both at its plain path and under `API_PREFIX` (default `/api`), so `/single` and `/api/single` are the same.

| Path | What it covers | Docs |
| --- | --- | --- |
| `/health` | Health check, returns `{ ok, db }` | [health-checks](docs/health-checks.md) |
| `/single` | Singles registrations | [singles-api](docs/singles-api.md) |
| `/double` | Doubles registrations | [doubles-api](docs/doubles-api.md) |
| `/university` | University team registrations | [university-api](docs/university-api.md) |
| `/company` | Company team registrations | |
| `/player` | Players | [player-api](docs/player-api.md) |
| `/photo` | Gallery photos | [photo-api](docs/photo-api.md) |
| `/image` | Image uploads | [image-upload](docs/image-upload.md) |
| `/feedbacks` | Feedback | [feedback-api](docs/feedback-api.md) |
| `/user` | Admin users | |

## Project structure

```text
.
├── api/[...path].js   Vercel serverless entry
├── app.js             Express app, CORS, routes
├── index.js           Local / server entry (connects to MongoDB, then listens)
├── db.js              MongoDB connection
├── router/            Express routers, one per resource
├── controller/        Request handlers
├── models/            Mongoose models
├── util/              Cloudinary and upload helpers
├── docs/              API and deployment notes
└── test/              Smoke tests
```

## Getting started

```bash
git clone https://github.com/geemalfernando/Mora-badminton.git
cd Mora-badminton
npm ci
cp .env.example .env    # then fill in DATABASE_URL and the rest
npm run dev             # auto-restarts on changes
```

The API listens on `PORT` (3001 by default). Check it with `curl http://localhost:3001/api/health`.

| Script | What it does |
| --- | --- |
| `npm start` | Run the server with Node |
| `npm run dev` | Run with nodemon for local development |
| `npm test` | Run the smoke tests (no database needed) |

## Environment variables

See [`.env.example`](.env.example) for the full list. The main ones:

| Name | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | yes | MongoDB connection string |
| `DB_NAME` | no | Database name (`UMISF`) |
| `API_PREFIX` | no | Route prefix, `/api` by default |
| `CLOUD_NAME`, `CLOUD_KEY`, `CLOUD_SECRET` | no | Cloudinary image storage |
| `ADMIN_API_KEY` | no | Protects admin routes |
| `PORT` | no | Local port, 3001 by default |

## Deployment

The repo deploys to Vercel: `vercel.json` rewrites `/api/*` to the serverless handler. Set the environment variables in the Vercel project settings. See [deployment-checklist](docs/deployment-checklist.md).
