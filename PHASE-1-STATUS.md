# TeaBiz AI — Phase 1 implementation status

## Implemented in this build
- Existing Friends Tea Kadai POS interface and workflows retained.
- IndexedDB database (`teabiz-ai-local`) stores products, sales, settings, the legacy Sheets queue, and a durable sync outbox.
- Existing localStorage data is migrated into IndexedDB on first launch.
- Bill records and their pending-sync outbox entry are written in one IndexedDB read/write transaction.
- Each new bill receives a UUID where supported, with a timestamp/random fallback.
- Connection indicator shows online/offline state and pending outbox count.
- PWA manifest and service worker cache the app shell for repeat visits while offline.
- localStorage fallback remains for browsers where IndexedDB is unavailable.

## Important limits (not yet complete)
- The sync outbox is durable, but it is not connected to a cloud API yet. Phase 2 will implement verified upload, server acknowledgement, retry/backoff, and server-side idempotency.
- The old Google Apps Script integration uses `no-cors`, so the browser cannot read a server acknowledgement. It must not be treated as verified cloud sync; a safer acknowledged endpoint is planned.
- Service workers require HTTPS or localhost. Opening `index.html` directly as a `file://` URL does not install the offline app shell. IndexedDB persistence still works in supported browsers.
- Browser storage can be cleared by the user or browser settings. This is device-local persistence, not a backup.

## Manual acceptance test
1. Serve this folder on localhost or HTTPS and open `index.html`.
2. Allow the service worker to install, then reload once while online.
3. Disconnect internet and reload the app.
4. Create five test bills using cash, UPI, and split payment.
5. Add/edit a menu item and change a setting while offline.
6. Refresh the page while offline; verify bills, items, reports, and settings remain.
7. Reconnect internet; verify the connection indicator updates and the five bills remain in the pending sync count.
8. Do not mark cloud sync complete until Phase 2's acknowledged API test passes.

## Validation performed for this build
- Inline JavaScript syntax check with Node.js.
- Service worker JavaScript syntax check with Node.js.
- Manifest and output file presence check.
- Real browser/offline acceptance test still required.
