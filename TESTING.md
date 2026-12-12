# Test record
- `node --check src/app.js` — passed (syntax).
- `npm run build` — passed; verified 681 unique checklist IDs across 11 modules.
- `npm test` — seven automated tests covering month-end/leap-year recurrence, independent completed records and duplicate prevention, missed recurrence catch-up, dashboard/overdue math, backup validation/merge, calendar UTC and CSV escaping, and unverified statutory dates.
- Local HTTP server returned the index successfully using curl. Chromium navigation was blocked by administrator policy in this environment; full UI testing was not performed. Vercel deployment, external calendar app imports, browser notification permission and PWA behavior have not been verified.

## Manual smoke test after deployment
1. Dashboard initially zero; navigate all 18 main sections. Open Month-End Closing > Cash & Bank, expand a guidance item, generate the 10-task subcategory for a chosen month. Verify dashboard total is 10.
2. Complete, edit, duplicate and archive a task; reload and check persistence. Restore archived task. Filter by status and priority, test CSV and print.
3. Create a custom checklist and new task; duplicate it to a new period. Verify originals remain. Select Fixed Asset Purchase in Transaction Verification and generate a separate record.
4. Add monthly repeating task with 31 January due date, complete it, confirm next date is end of February; complete again and confirm March 31. Check no duplicates on reload.
5. Open Calendar and check day/week/month/agenda navigation, select a date in 2026 or 2027, edit a scheduled task and export .ics. Open the file in a calendar and check timezone and alarm.
6. Add a reminder due now, confirm in-app notice; test snooze and browser permission. Configure a calendar notification independently for reminders when closed.
7. Export backup, create additional task, merge backup (existing records remain), then replace from backup with confirmation. Try invalid JSON and confirm rejection.
8. Switch dark mode, Bangla navigation, narrow viewport; test keyboard focus and offline reload after service worker activation. Check legal templates display Requires Verification and no statutory deadlines by default.
