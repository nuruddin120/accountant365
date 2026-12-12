# Accountant360 BD 2.0 — Firebase Cloud Edition

All 681 original checklist templates and 11 modules are retained. This flat-file edition has no required npm packages. Firebase's official modular web SDK (13.4.0) is loaded from Google's CDN at runtime. GitHub holds code and public templates; Firebase stores authenticated users' private workspace data. Vercel hosts the frontend.

## 1. Before updating an existing site

On your currently working website, open Settings > Download JSON and keep the file safely. Do not clear the browser or delete the old site until the new cloud account has imported and verified the records. If the new deployment uses the same domain, the old local workspace can also be explicitly imported via Settings > Import previous local workspace. It is never uploaded automatically or erased. A new Vercel domain requires the JSON backup method.

## 2. Create a free Firebase project (one time)

1. Open https://console.firebase.google.com/ and choose Create a project. Name it `accountant360-bd` (the project ID may be different). Google Analytics is optional and not needed. Keep the Spark plan; do not enable billing if you want free-only operation.
2. In Project Overview, click the Web app icon `</>` (Add app). Register an app, e.g. Accountant360 BD. Do not enable Firebase Hosting; you use Vercel. Copy the Web App configuration object from the SDK setup screen or Project settings > General > Your apps > SDK setup and configuration > Config.
3. In Build > Authentication > Get started > Sign-in method, enable **Email/Password** (not email-link-only), then Save. Default Firebase verification and password-reset emails are used. A password of at least 8 characters is required by the registration UI. You can also configure a password policy in Firebase if available.
4. In Build > Firestore Database, click Create database, use Standard edition and the default database `(default)`. Choose an available region near your users (review location and data residency; location cannot generally be changed). Start in production mode, not test mode.
5. Open the Firestore **Rules** tab. Replace all existing rules with the entire content of the supplied `firestore.rules` file. Click **Publish**. This is mandatory: the app requires verified email and checks each user's UID in the rules. Never publish open/public rules. The optional `firestore.indexes.json` file disables indexing of large snapshot payloads; deploy it using Firebase CLI if desired, or configure the equivalent single-field exemptions in the console. It is not necessary for the basic website to work. No service account or private key is needed.
6. (After deploying, below) Authentication > Settings > Authorized domains > Add domain. Enter the production Vercel hostname only, e.g. `accountant360-bd.vercel.app` (no `https://`, no slash). Add your custom domain if applicable. Add localhost only for local development if needed.

## 3. Upload and configure on GitHub

1. Extract the ZIP and upload **all files inside** it to the root of your repository. No src/public folders are required. Do not upload the ZIP itself. If using your existing repository, replace the matching files and add the new files; do not remove your old site before backing up.
2. Open `cloud-config.js` in GitHub and click Edit (pencil). Replace the placeholder configuration with the Firebase Web App configuration from step 2. Example format (use YOUR values):

```js
export const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_WEB_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_ACTUAL_APP_ID"
};
```

You may paste the additional fields (`storageBucket`, `messagingSenderId`, etc.) from the provided Firebase config as well. The Web App config is public client configuration, not an administrator credential. **Never** upload a service-account JSON file, private key or user password to GitHub. Commit the file. If placeholders remain, the site deliberately shows a setup-required page rather than allowing unsecured use.

## 4. Deploy through Vercel

Import the repository (or redeploy the existing connected project on the latest commit). Use Framework Preset: Other; Root Directory: `./`; Install Command: `npm install`; Build Command: `npm run build`; Output Directory: `dist`; Node.js 22.x if available. No environment variables required. Click Deploy. Complete the Authorized domains step above. For an existing site, Vercel normally redeploys when the GitHub commit arrives. Do not merely redeploy an old commit.

## 5. First account and cloud migration

Open the live site, click Create account, enter your email/password and submit. Check your inbox/spam for the verification link, open it, then return to the site and click I have verified my email. Sign in and wait for the cloud workspace. Create a test task and wait for **Cloud synced**. Sign out, then log in from another browser/device and confirm the task appears.

For old data: Settings > Import previous local workspace (same hostname) OR Settings > Import backup (JSON file). Confirm only if the records belong to you. Merge preserves existing matching IDs. A new workspace can use Replace if you want all old preferences as well. Wait for Cloud synced, verify task counts and keep a separate backup. Your previous local data is not deleted automatically; clear it yourself only after confirming migration, especially on shared computers.

## 6. Cloud synchronization and privacy

- Firebase Auth manages credentials; passwords are not stored in our Firestore data. Email verification required by the app and database rules. Remember me is optional; use session login on shared devices.
- Only authenticated verified UID owners may read/write their own paths. Publish the rules before opening registration. Test isolation with two accounts as described in TESTING.md.
- Personal state is revisioned and split into bounded chunks with checksums, not a single oversized document. The app saves after changes; unchanged chunks are not rewritten. App-level limit: 6 MiB of serialized personal data per account, not a Firebase free-plan quota. Public templates are excluded from cloud storage. The project-wide Firebase quotas still apply; monitor Usage.
- Changes made on another device are automatically refreshed when the workspace is idle. While editing, use Refresh cloud after saving; if two devices edit concurrently, a revision conflict prevents overwriting. Export the unsaved JSON, reload cloud data, then carefully merge/re-enter changes. Merge preserves existing matching IDs (not a field-level conflict merger).
- An internet connection is required for account access and synchronization. Unsaved edits stay only in the current tab; if save fails, retry or download a backup. Wait for Cloud synced before closing. No background push/email reminders. Calendar export remains available. The old offline service worker cache is retired.
- No Google Sign-In in this release; email/password is the requested flow. Self-service account deletion is not implemented. To remove a user's account permanently, an authorized administrator must first remove both Firestore subcollections (`users/{uid}/chunks` and `users/{uid}/workspace`) and then delete the Auth user in the Firebase console, after confirming the request. Deleting only the Auth account does not remove its Firestore data. Settings > Clear personal data clears the synced workspace, not the authentication account.
- Existing legal checklists remain unverified statutory guidance (121 entries require verification); no automatic legal updates or fabricated deadlines. UI is partially bilingual; detailed content English. Do not store bank credentials or confidential corporate documents.

## 7. Maintenance and cost

GitHub/Vercel deploy the app; Firebase Spark provides free quotas subject to its current terms. Vercel Hobby is for eligible personal/non-commercial use; commercial deployment needs an appropriate plan. See https://firebase.google.com/pricing and https://vercel.com/pricing. The SDK requires internet access to Google CDN/Firebase services. Update the root JSON checklist files when you verify legal changes. Keep a backup before deployment updates.

## 8. Local test

`npm install`, `npm test`, `npm run build`, `npm run dev`, then open http://localhost:4173 (add localhost in Firebase Authorized domains for auth if necessary). Do not double-click index.html. See TESTING.md for automated tests and the manual live acceptance checklist.

Official setup references: https://firebase.google.com/docs/web/setup ; https://firebase.google.com/docs/auth/web/password-auth ; https://firebase.google.com/docs/firestore/security/get-started
