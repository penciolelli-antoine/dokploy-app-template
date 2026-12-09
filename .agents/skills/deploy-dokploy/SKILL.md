---
name: deploy-dokploy
description: >-
  Guidelines and deployment rules for applications hosted on a Dokploy server
  behind Nginx Proxy Manager wildcard routing. Use when configuring ports,
  Dockerfile, dokploy.json, or deploying changes via git push from Antigravity Cloud.
---

# Deploying to Dokploy

This repository is automatically discovered and deployed to the Dokploy server by the `dokploy-autosync` service — **no GitHub Secrets or GitHub Actions workflows are required**.

## Architecture
- **Auto-registration (`dokploy-autosync`)**: Periodically scans owner repositories for a root `dokploy.json` file. When a new repository appears, it registers the application in Dokploy (project `Apps`), attaches `<subdomain>.<domainBase>` (configured server-side), enables `autoDeploy: true`, and triggers the initial build. Subsequent pushes are redeployed automatically by Dokploy's GitHub App webhook.
- **TLS / HTTPS routing**: **Nginx Proxy Manager (NPM)** terminates HTTPS with a wildcard SSL certificate and proxies HTTP traffic to Dokploy's internal Traefik reverse proxy.

## Mandatory Rules for This Repository
1. **Keep `dokploy.json` at the repository root**: `dokploy-autosync` uses `dokploy.json` to detect and configure the application.
2. **Bind to `0.0.0.0`, never `127.0.0.1`**: The server inside the container must listen on `0.0.0.0` (respecting `process.env.PORT` or the configured port) so Traefik can reach it across the Docker network.
3. **Keep ports synchronized**:
   - The listening port in code, `EXPOSE` in `Dockerfile`, and `"port"` in `dokploy.json` **must match** (default `3000`).
4. **Never enable HTTPS inside Dokploy**:
   - Domains created in Dokploy must always use `https: false` and `certificateType: "none"`, because NPM already handles TLS termination.
5. **Provide a `/health` endpoint**:
   - Keep a fast `GET /health` route returning HTTP `200` for readiness/health checks.
6. **Never commit secrets**:
   - Never hardcode API keys or application secrets in code, `dokploy.json`, or `Dockerfile`. Runtime secrets belong in Dokploy's Environment Variables UI.
7. **Customizing `dokploy.json`**:
   - Leave `"name"` and `"subdomain"` empty (`""`) to derive them automatically from the GitHub repository name.
   - Set `"subdomain": "my-custom-name"` if you want a custom subdomain, or change `"buildType"` / `"dockerfile"` / `"port"` when changing stack (e.g. Python/FastAPI on port `8000`).

## How to Deploy from Antigravity Cloud
1. Ensure the app builds and passes tests cleanly.
2. Commit and `git push origin main`.
3. Within ~60s on the first push (and immediately via webhook on subsequent pushes), Dokploy builds and publishes the app over HTTPS.
