# job-application-agent

An AI-assisted job discovery and application management platform with planned Google Drive and Google Sheets integration and future cloud deployment support.

## Planned Capabilities

- **Node.js Backend (CommonJS):** Modular REST API structured with controllers, routes, services, middleware, and utilities.
- **Frontend:** Prepared workspace (`frontend/src/`) for future UI development.
- **Google Workspace Integration:** Planned integration with Google Drive API (resumes, cover letters, exported documents) and Google Sheets API (application tracking).
- **AI-Assisted Workflows:** Job discovery, matching, and application management support.
- **Cloud Deployment:** Structured for future containerized or cloud-hosted deployment.

## Project Structure

```text
job-application-agent/
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   │   └── google/
│   ├── middleware/
│   └── utils/
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── services/
├── config/
├── data/
│   ├── exports/
│   └── logs/
├── docs/
├── tests/
├── .gitignore
├── .env.example
├── package.json
└── README.md
```

## Getting Started

1. Copy `.env.example` to `.env` and populate the required environment variables when configuring services:
   ```bash
   cp .env.example .env
   ```
2. Available npm scripts (defined in `package.json`):
   - `npm start` — Run the backend entry point (`backend/index.js`)
   - `npm run dev` — Run the backend in watch mode
   - `npm test` — Run tests under `tests/`

## Security

Never commit `.env` files, Google OAuth credentials, service account keys, tokens, logs, or generated export data. These are excluded via `.gitignore`.
