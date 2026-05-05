# DevOps Portfolio Demo

A simple React portfolio landing page created for a DevOps demonstration. The project shows:

- GitHub repository workflow
- Continuous Integration with GitHub Actions
- Continuous Deployment to Vercel

## Tech Stack

- React
- Vite
- GitHub Actions
- Vercel

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build Check

```bash
npm run lint
npm run build
```

## CI Pipeline

The CI workflow is in `.github/workflows/ci.yml`.

It runs on every push and pull request to `main`:

1. Checks out the code
2. Sets up Node.js
3. Installs dependencies with `npm ci`
4. Runs linting
5. Builds the production app

## CD Pipeline

The Vercel deployment workflow is in `.github/workflows/deploy-vercel.yml`.

It runs on every push to `main` and deploys the production build to Vercel with the Vercel CLI. You must add Vercel secrets in GitHub before it can run successfully.

## Manual Steps

These steps must be done manually because they require your GitHub and Vercel accounts.

1. Create a GitHub repository.
2. Initialize Git locally if it is not already initialized:

```bash
git init
git add .
git commit -m "Initial DevOps portfolio demo"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

3. In GitHub, open the repository and go to `Actions` to confirm the CI workflow is running.
4. Create a Vercel account or sign in at `https://vercel.com`.
5. Create a new Vercel project and import your GitHub repository.
6. In Vercel project settings, copy:
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`
7. Create a Vercel access token from your Vercel account settings.
8. In GitHub, go to `Settings > Secrets and variables > Actions`.
9. Add these repository secrets:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`
10. Push another commit to `main` and confirm the deploy workflow succeeds.

Note: Vercel can also auto-deploy directly from its GitHub integration. Keep the GitHub Actions deploy workflow enabled if you want to demonstrate CD from GitHub Actions specifically.

## Demo Talking Points

- The code is version controlled in GitHub.
- CI prevents broken code from being merged or deployed.
- CD automatically publishes the latest working version.
- Vercel hosts the final website.
