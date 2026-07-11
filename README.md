# Modular Form Creator

## Run it

```bash
docker compose up -d
```

- App: http://localhost:5173
- API: http://localhost:5001
- Swagger: http://localhost:5001/docs

Local frontend + Docker backend:

```bash
docker compose up -d backend mongo
npm ci
cp .env.example .env
npm run dev
```

## Routes

- `/resources`
- `/resources/:resourceId`
- `/resources/:resourceId/details`
- `/resources/:resourceId/basic-info`
- `/resources/:resourceId/project-details`
