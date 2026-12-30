# Task API with CI/CD

## Tools
- API: Node.js and Express (tasks are held in memory, so they reset on restart)
- CI/CD: GitHub Actions
- Artifact: Docker image in GitHub Container Registry (GHCR)
- Deployment target: Render

## Run locally
    npm ci
    npm test
    npm start

Endpoints: `GET /health`, `GET /tasks`, `POST /tasks` with `{"title":"..."}`

## Setup (once)
1. Push this folder, including `.github`, to a new GitHub repository on the `main` branch.
2. The first run will fail at **deploy**. This is expected, because Render is not set up yet.
3. In GitHub, open the package that was created and set its visibility to **Public**.
4. In Render, create a **Web Service** from an **existing image**: `ghcr.io/<user>/<repo>:<full commit SHA>` (all lowercase). Set the health check path to `/health`.
5. In Render, under Settings, copy the **Deploy Hook** URL.
6. In GitHub, under Settings > Secrets and variables > Actions, add the secret `RENDER_DEPLOY_HOOK_URL` and the variable `APP_URL` (your Render URL, no trailing slash).
7. Re-run the workflow.

## Trigger the pipeline manually
Go to **Actions > CI/CD > Run workflow**, choose `main`, and click **Run workflow**.

## What the pipeline does
Push → Install → Build check → Tests → Build Docker image → Smoke test → Push to GHCR → Deploy to Render → Health check

1. **Trigger:** pushes to `main` or `feature/**`, pull requests to `main`, or a manual run.
2. **Test:** unit and integration tests. A failure stops the pipeline.
3. **Build:** creates the Docker image and checks that the container responds.
4. **Gate:** only `main` publishes and deploys.
5. **Deploy:** tells Render to run the image for this commit.
6. **Verify:** waits until the live `/health` reports this commit SHA.
