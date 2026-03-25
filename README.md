# Exelyon Codex-Ready Site

This package is structured for:
- GitHub repo upload
- Netlify deployment from repository
- Codex-assisted editing
- Netlify Functions
- a real AI endpoint instead of a demo-only widget

## Included
- existing multi-page Exelyon website
- policy pages
- Netlify configuration
- AI chat function
- intake function
- environment variable template

## Quick start

### 1. Create a GitHub repo
Create a new empty repo in your GitHub account.

### 2. Upload these files
Upload the contents of this package to the repo root.

### 3. Connect repo to Netlify
In Netlify:
- Add new site from Git
- Choose GitHub
- Select the repo
- Build command: leave blank
- Publish directory: `.`
- Functions directory: `functions`

### 4. Add environment variables in Netlify
Add:
- `OPENAI_API_KEY`
- `OPENAI_MODEL`
- `SITE_OWNER_EMAIL`

### 5. Deploy

## Functions
- `/api/chat` -> AI assistant endpoint
- `/api/intake` -> lead intake endpoint

## Notes
- The current front-end is still mostly static.
- The chat function is ready for backend use, but the existing floating widget is still a front-end demo unless you wire it to `/api/chat`.
- Codex becomes much more useful once this is in GitHub because it can modify the repo instead of regenerating zip files.
