# Accountant360 BD 2.0 — test report

## Verified locally
- `npm run build` succeeds, copies the flat frontend and cloud modules into dist, retains 681 unique templates across 11 modules.
- `npm test`: 12 tests pass (7 existing accounting/recurrence/calendar/backup/template checks and 5 new cloud-model checks: Unicode chunk round trip, byte limit, checksum, changed/deleted chunk plan and metadata/conflict error validation).
- `node --check` validates application and cloud JavaScript syntax.
- Source comparison: all public accounting checklist JSON files retained unchanged.

## Not verified in a live Firebase project
Actual email delivery, registration, verification, password reset, Firebase SDK network loading, Firestore writes/reads/listeners, published security rules, and deployed Vercel UI have not been tested against your project. The supplied public web configuration is now embedded; live Firebase access and deployed UI have not been verified. Unit tests for snapshot logic are not evidence of actual security-rule enforcement. Run the following acceptance tests before sharing publicly.

## Manual acceptance checklist
1. This configured package should display the login page after deployment. Confirm the Firebase SDK loads and no setup error is displayed.
2. Register Account A, verify email via Firebase link, open workspace. Unverified user must not access private records. Test bad password and forgot-password flow.
3. Create and complete a task, create a custom checklist, enable a reminder, edit settings, and wait for Cloud synced. Sign out; no prior personal records should be visible. Sign in on another browser/device; verify all changes.
4. Register independent Account B and verify. Account B should start empty and must not see Account A's data. In Firebase Rules Playground/emulator test unauthenticated reads and writes, unverified user reads/writes, Account B attempting to read/write Account A's UID, and Account A reading/writing its own UID. Use test docs matching the shape in firestore.rules and server timestamp for writes. Confirm denied cases; never leave test-mode rules active.
5. Simultaneous changes: use A in two browsers. Edit different tasks nearly simultaneously before the other browser refreshes. At least one stale write should be rejected if both start from same revision; cloud data must not be silently overwritten. Save a local JSON backup of unsaved changes, reload and resolve manually.
6. Network disconnect while signed in: change a task, check unsaved/error status. Reconnect, retry and wait for synced; do not close while changes are pending. Confirm reload preserves last confirmed cloud version.
7. Restore an old valid backup using Merge/Replace and verify counts, dates, notes and settings. Try invalid backup, ensure it does not replace data. Check recurrence, calendar export and reports.
8. Try larger generated checklist batches. Check Usage in Firestore. Confirm the 6 MiB app cap warns without replacing existing cloud data.
9. Confirm the new Vercel production URL loads, the mobile layout is usable, and the latest commit was deployed. Do not expose publicly until authentication and rule isolation are verified.
