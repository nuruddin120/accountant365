# Accountant360 BD — flat GitHub/Vercel edition

This is the same v1.0 app, with all files in the repository root. No src or public folders are required. The existing local storage key is unchanged: on the same site origin, existing personal records remain accessible. A new domain has separate browser data; export/import a backup if necessary.

## Deploy
1. Extract the ZIP. Select all files INSIDE the extracted folder, not the ZIP or enclosing folder. Upload to the root of a new GitHub repository, or replace corresponding files in the existing repository. Old src/public folders are not required. Make sure the updated build.mjs, index.html and all JSON files are committed together.
2. Import the repo into Vercel. Framework preset: Other; Root Directory: repository root (./); Install: npm install; Build: npm run build; Output: dist. Node 22.x if available. No environment variables.
3. Deploy the latest commit. Do not simply redeploy the old failed commit.

## Local testing
Run `npm install`, `npm test`, `npm run build`, then `npm run dev` and open http://localhost:4173. Do not open index.html as a file because it loads JSON via HTTP.

## Update data
Each checklist JSON is now at the repository root, e.g. vat-compliance.json. All 121 statutory items require verification. No unverified statutory dates are preloaded. Browser reminders are not guaranteed when the site is closed; export calendar events to an external calendar for reminders. Data is browser-local; use Settings > backup before changing domains or clearing browser storage. Detailed limitations from v1.0 remain. TESTING.md is the original test report; folder paths mentioned there refer to the original edition.
