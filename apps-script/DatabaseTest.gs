/**
 * Health & Fitness OS
 * Controlled read/write test for the BACKUP spreadsheet only.
 *
 * PURPOSE
 * Validate that Apps Script can safely write, read, and delete a non-personal
 * experimental row on the backup spreadsheet after Migration v1.0.0.
 *
 * SAFETY
 * - Runs ONLY when the active spreadsheet name is exactly
 *   Health_Fitness_OS_BACKUP_2026-11-28.
 * - Uses a unique test key that cannot collide with real data.
 * - Writes only to the Profile sheet with clearly fake, non-health values.
 * - Always attempts cleanup (delete) even if verification fails.
 * - Never touches the production spreadsheet.
 *
 * RUN
 * 1. Open the BACKUP spreadsheet (Health_Fitness_OS_BACKUP_2026-11-28).
 * 2. Extensions > Apps Script.
 * 3. Add this code as DatabaseTest.gs (or paste into an existing test file).
 * 4. Run testBackupControlledReadWrite().
 * 5. Review the execution log and the returned report object.
 */

const HFO_TEST_TARGET_NAME = 'Health_Fitness_OS_BACKUP_2026-11-28';
const HFO_TEST_SHEET_NAME = 'Profile';
const HFO_TEST_KEY_PREFIX = 'HFO_TEST_READWRITE_';

/**
 * Controlled write / read / delete test on the named backup only.
 * Returns a structured report and logs it.
 */
function testBackupControlledReadWrite() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    throw new Error('Test stopped: another execution holds the script lock.');
  }

  const report = {
    success: false,
    test: 'HFO_BACKUP_READWRITE_TEST',
    contractVersion: '1.0.0',
    spreadsheetName: null,
    spreadsheetId: null,
    executedAt: new Date().toISOString(),
    sheet: HFO_TEST_SHEET_NAME,
    testKey: null,
    wrote: false,
    readMatched: false,
    deleted: false,
    cleanupAttempted: false,
    errors: [],
    details: {}
  };

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) {
      throw new Error('No active spreadsheet.');
    }

    report.spreadsheetName = ss.getName();
    report.spreadsheetId = ss.getId();

    if (ss.getName() !== HFO_TEST_TARGET_NAME) {
      throw new Error(
        'SAFETY STOP: wrong spreadsheet. Expected "' + HFO_TEST_TARGET_NAME +
        '" but found "' + ss.getName() + '". No changes were made.'
      );
    }

    const sheet = ss.getSheetByName(HFO_TEST_SHEET_NAME);
    if (!sheet) {
      throw new Error('Profile sheet not found.');
    }

    // Confirm expected headers (baseline of Profile).
    const lastCol = sheet.getLastColumn();
    const headers = sheet.getRange(1, 1, 1, lastCol).getDisplayValues()[0]
      .map(function(v) { return String(v).trim(); });
    const expectedStart = ['profile_key', 'profile_value', 'unit', 'updated_at'];
    if (headers.length < expectedStart.length ||
        expectedStart.some(function(h, i) { return headers[i] !== h; })) {
      throw new Error('Profile baseline headers do not match expected: ' + expectedStart.join(', '));
    }

    // Unique non-personal test key.
    const testKey = HFO_TEST_KEY_PREFIX + Utilities.getUuid().replace(/-/g, '').slice(0, 12);
    const testValue = 'TEST_NON_PERSONAL_VALUE';
    const testUnit = 'test';
    const testTimestamp = new Date().toISOString();

    report.testKey = testKey;
    report.details.writtenRow = [testKey, testValue, testUnit, testTimestamp];

    // Write at the next empty row.
    const writeRow = sheet.getLastRow() + 1;
    sheet.getRange(writeRow, 1, 1, 4).setValues([[testKey, testValue, testUnit, testTimestamp]]);
    SpreadsheetApp.flush();
    report.wrote = true;
    report.details.writeRowNumber = writeRow;

    // Read back and verify.
    const lastRow = sheet.getLastRow();
    const data = sheet.getRange(2, 1, lastRow - 1, 4).getValues(); // skip header
    let foundRow = -1;
    let readValues = null;

    for (let i = 0; i < data.length; i++) {
      if (String(data[i][0]).trim() === testKey) {
        foundRow = i + 2; // 1-based, + header offset
        readValues = data[i];
        break;
      }
    }

    if (foundRow === -1) {
      throw new Error('Written row could not be found on read-back.');
    }

    const matched =
      String(readValues[0]).trim() === testKey &&
      String(readValues[1]).trim() === testValue &&
      String(readValues[2]).trim() === testUnit &&
      String(readValues[3]).trim() === testTimestamp;

    report.readMatched = matched;
    report.details.foundRowNumber = foundRow;
    report.details.readValues = readValues.map(String);

    if (!matched) {
      throw new Error('Read-back values did not match written values.');
    }

    // Cleanup: delete the test row.
    report.cleanupAttempted = true;
    sheet.deleteRow(foundRow);
    SpreadsheetApp.flush();

    // Verify deletion.
    const afterLast = sheet.getLastRow();
    const afterData = afterLast > 1
      ? sheet.getRange(2, 1, afterLast - 1, 1).getValues()
      : [];
    const stillPresent = afterData.some(function(row) {
      return String(row[0]).trim() === testKey;
    });

    report.deleted = !stillPresent;
    if (stillPresent) {
      throw new Error('Test row was not deleted successfully.');
    }

    report.success = true;
    report.details.message = 'Write, read-back match, and delete all succeeded.';

  } catch (err) {
    report.errors.push(err.message || String(err));
    // Best-effort cleanup if we know the key.
    if (report.testKey && !report.deleted) {
      try {
        const ss = SpreadsheetApp.getActiveSpreadsheet();
        const sheet = ss && ss.getSheetByName(HFO_TEST_SHEET_NAME);
        if (sheet && sheet.getLastRow() > 1) {
          const data = sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues();
          for (let i = 0; i < data.length; i++) {
            if (String(data[i][0]).trim() === report.testKey) {
              sheet.deleteRow(i + 2);
              SpreadsheetApp.flush();
              report.cleanupAttempted = true;
              report.deleted = true;
              break;
            }
          }
        }
      } catch (cleanupErr) {
        report.errors.push('Cleanup failed: ' + (cleanupErr.message || cleanupErr));
      }
    }
  } finally {
    lock.releaseLock();
    console.log(JSON.stringify(report, null, 2));
    return report;
  }
}
