## Offline Site Downloader - Website

Minimal site with `/` and `/privacy`, ready for Google Cloud Run.

### Local run

1. Install Node 20+
2. From `site/`: `npm ci` then `npm start`
3. Open `http://localhost:8080`

### Build & deploy to Cloud Run (Console)

1. In Google Cloud Console:
   - Create a new project or select your project.
   - Enable Cloud Run and Artifact Registry.
2. Artifact Registry:
   - Create a Docker repository (e.g., location: us, name: `web`).
3. Cloud Build (on-demand):
   - Open Cloud Build → Triggers → Run build → Use Cloud Shell.
   - In Cloud Shell:
     - `cd site`
     - `gcloud builds submit --tag us-docker.pkg.dev/PROJECT_ID/web/offline-site:latest`
4. Cloud Run:
   - Create service → Deploy from existing container image → pick `offline-site:latest`.
   - Set region, allow unauthenticated invocations.
   - Set min instances 0, max 2, memory 256 MiB.
   - Health check path: `/healthz`.
5. After deploy, copy the URL (e.g., `https://offline-site-xxxxx-uc.a.run.app`).
6. Use `https://.../privacy` as the privacy policy link in the Chrome Web Store.

Replace `PROJECT_ID` and region as appropriate.

