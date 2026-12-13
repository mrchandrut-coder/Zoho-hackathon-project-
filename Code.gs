/**
 * TeaBiz AI — Google Sheets Sync Endpoint (Phase 2)
 *
 * Install as a script bound to the target Google Sheet:
 * Extensions → Apps Script → replace Code.gs → Save.
 * Deploy as Web app, Execute as: Me, Who has access: Anyone.
 * The app sends saleId with each bill. This endpoint uses a script lock and
 * checks the Sale ID column before appending, making retries idempotent.
 *
 * NOTE: The current browser client uses fetch(mode: "no-cors"), so it cannot
 * read this endpoint's JSON response. Server-side duplicate prevention is
 * implemented, but the client must not claim a verified acknowledgement.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ status: 'error', message: 'Missing request body' });
    }

    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (!sheet) throw new Error('No active sheet found');

    var headers = ['Date', 'Time', 'Items', 'Total', 'Payment Method', 'Cash', 'UPI', 'Sale ID'];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
    } else {
      // Preserve existing seven-column sheets and add the idempotency column.
      var existingHeader = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0];
      if (existingHeader.indexOf('Sale ID') === -1) {
        sheet.getRange(1, 8).setValue('Sale ID');
      }
    }

    var saleId = data.saleId ? String(data.saleId) : '';
    if (saleId && sheet.getLastRow() > 1) {
      var idRange = sheet.getRange(2, 8, sheet.getLastRow() - 1, 1);
      var match = idRange.createTextFinder(saleId).matchEntireCell(true).findNext();
      if (match) {
        return jsonResponse({ status: 'success', duplicate: true, saleId: saleId });
      }
    }

    sheet.appendRow([
      data.date || '',
      data.time || '',
      data.items || '',
      Number(data.total || 0),
      data.method || '',
      Number(data.cash || 0),
      Number(data.upi || 0),
      saleId
    ]);

    return jsonResponse({ status: 'success', duplicate: false, saleId: saleId });
  } catch (err) {
    return jsonResponse({ status: 'error', message: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
