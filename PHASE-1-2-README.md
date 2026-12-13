# TeaBiz AI — Phase 1 & 2 Interface Rebuild

This package rebuilds the application shell and dashboard using the Modern SaaS Light design direction while retaining the existing POS screens and Phase 2 Google Sheets sync code.

## Included

- Responsive desktop sidebar and mobile bottom navigation
- TeaBiz AI branding and modern light design tokens
- Dashboard KPI cards for today's revenue, order count, menu item count, and pending sync queue
- Seven-day sales chart based on locally stored sales
- Recent transactions list based on locally stored sales
- Quick actions for billing, products, and reports
- Existing billing, payment, reports, product management, PIN, settings, offline queue, service worker, and Apps Script files retained
- Existing stable Sale ID / duplicate-prevention Apps Script implementation retained

## Files

- `index.html` — updated interface and dashboard, with existing application logic
- `Code.gs` — existing Phase 2 Apps Script duplicate-prevention handler
- `manifest.json` — updated TeaBiz AI app metadata and theme colors
- `service-worker.js` — existing offline cache worker

## Safe update instructions

1. Back up your current GitHub repository and Google Sheet.
2. Extract this ZIP.
3. Replace `index.html`, `manifest.json`, and `service-worker.js` in the GitHub repository.
4. If you have not yet installed the Phase 2 Apps Script code, use the included `Code.gs` in your bound Google Sheet Apps Script project. If already installed, compare before replacing it; the current file is retained from Phase 2.
5. Commit and push the GitHub changes.
6. Open the published site and hard-refresh it. If the old layout remains cached, close the installed app/browser tab and reopen after the service worker updates.
7. Test on desktop and mobile: dashboard, billing, cash/UPI/split payment, reports, PIN-protected product/settings screens, offline billing, and pending sync display.

## Important notes

- This package is a UI rebuild of Phases 1 and 2; it does not deploy itself to GitHub or Google Apps Script.
- The dashboard chart and recent transactions use data already stored on the device. No sample business figures are hard-coded.
- The app's existing `no-cors` Apps Script request behavior is retained. The browser still cannot read a verified Apps Script acknowledgement from that request; manually confirm test rows in Google Sheets.
- The Google Sheets URL and enable-sync setting are retained in the existing app storage. Do not clear browser storage during the update.
- Back up local sales data before testing or clearing site data. Do not clear browser storage as part of this update.
- This is not yet the FastAPI/PostgreSQL or Zoho integration stage.
