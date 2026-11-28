/**
 * Health & Fitness OS
 * Database Migration v1.0.0
 *
 * PURPOSE
 * Append only the approved v1.0.0 columns to the BACKUP spreadsheet.
 *
 * SAFETY
 * - This migration ONLY runs when the active spreadsheet name exactly matches
 *   Health_Fitness_OS_BACKUP_2026-11-28.
 * - Never run this migration from the production spreadsheet.
 * - It validates ALL baseline headers before making the first change.
 * - It never deletes, renames, reorders, or overwrites existing columns/data.
 * - It is idempotent: rerunning it does not append duplicate headers.
 *
 * RUN
 * 1. Open the BACKUP spreadsheet.
 * 2. Extensions > Apps Script.
 * 3. Add this code as Migration.gs.
 * 4. Run migrateDatabaseV1OnBackup().
 * 5. Review the execution log and returned report.
 */

const HFO_MIGRATION_V1 = Object.freeze({
  TARGET_SPREADSHEET_NAME: 'Health_Fitness_OS_BACKUP_2026-11-28',
  CONTRACT_VERSION: '1.0.0',
  SHEETS: [
    {
      name: 'Profile',
      baseline: ['profile_key', 'profile_value', 'unit', 'updated_at'],
      append: []
    },
    {
      name: 'Cycles',
      baseline: ['cycle_id', 'cycle_number', 'start_date', 'end_date', 'status', 'created_at', 'closed_at', 'notes'],
      append: []
    },
    {
      name: 'Meal_Plan',
      baseline: ['cycle_id', 'day', 'meal_type', 'time', 'title', 'portion', 'calories', 'protein_g', 'alternatives', 'notes'],
      append: ['meal_item_id', 'plan_revision', 'status']
    },
    {
      name: 'Workout_Plan',
      baseline: ['cycle_id', 'day', 'date', 'start_time', 'duration_minutes', 'type', 'exercise_order', 'exercise_name', 'sets', 'reps', 'rest_seconds', 'notes'],
      append: ['exercise_item_id', 'plan_revision', 'status', 'calendar_event_id']
    },
    {
      name: 'Daily_Logs',
      baseline: ['cycle_id', 'log_date', 'entry_time', 'water_liters', 'calories', 'protein_g', 'steps', 'sleep_hours', 'energy_level', 'mood', 'adherence_notes', 'general_notes'],
      append: ['daily_log_id', 'meal_status_json', 'workout_status', 'checkin_count', 'updated_at']
    },
    {
      name: 'Body_Metrics',
      baseline: ['cycle_id', 'measured_at', 'weight_kg', 'waist_cm', 'chest_cm', 'hips_cm', 'thigh_cm', 'arm_cm', 'body_fat_pct', 'notes'],
      append: ['metric_id']
    },
    {
      name: 'Reminder_Settings',
      baseline: ['setting_key', 'setting_value', 'enabled', 'updated_at'],
      append: []
    },
    {
      name: 'Reminder_Log',
      baseline: ['reminder_id', 'cycle_id', 'scheduled_at', 'sent_at', 'channel', 'status', 'message', 'error'],
      append: ['idempotency_key', 'reference_id']
    },
    {
      name: 'Calendar_Sync_Log',
      baseline: ['sync_id', 'cycle_id', 'event_id', 'action', 'event_start', 'event_end', 'status', 'synced_at', 'error'],
      append: ['reference_id', 'idempotency_key']
    },
    {
      name: 'Plan_Import_Log',
      baseline: ['import_id', 'cycle_id', 'file_name', 'schema_version', 'imported_at', 'status', 'validation_errors'],
      append: ['file_fingerprint']
    }
  ]
});

/**
 * Execute ONLY on the named backup spreadsheet.
 * Returns a structured report and writes a concise report to the execution log.
 */
function migrateDatabaseV1OnBackup() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    throw new Error('Migration stopped: another script execution holds the lock.');
  }

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) {
      throw new Error('Migration stopped: no active spreadsheet is available.');
    }

    const actualName = ss.getName();
    if (actualName !== HFO_MIGRATION_V1.TARGET_SPREADSHEET_NAME) {
      throw new Error(
        'SAFETY STOP: wrong spreadsheet. Expected "' +
        HFO_MIGRATION_V1.TARGET_SPREADSHEET_NAME +
        '" but found "' + actualName + '". No changes were made.'
      );
    }

    // Phase 1: preflight every worksheet before writing anything.
    const plans = [];
    const errors = [];

    HFO_MIGRATION_V1.SHEETS.forEach(function(spec) {
      const sheet = ss.getSheetByName(spec.name);
      if (!sheet) {
        errors.push('Missing worksheet: ' + spec.name);
        return;
      }

      const lastColumn = sheet.getLastColumn();
      if (lastColumn < spec.baseline.length) {
        errors.push(
          spec.name + ': expected at least ' + spec.baseline.length +
          ' baseline columns, found ' + lastColumn
        );
        return;
      }

      const headers = sheet
        .getRange(1, 1, 1, lastColumn)
        .getDisplayValues()[0]
        .map(function(value) { return String(value).trim(); });

      const actualBaseline = headers.slice(0, spec.baseline.length);
      const baselineMatches = spec.baseline.every(function(expected, index) {
        return actualBaseline[index] === expected;
      });

      if (!baselineMatches) {
        errors.push(
          spec.name + ': baseline header mismatch. Expected [' +
          spec.baseline.join(', ') + '] but found [' +
          actualBaseline.join(', ') + ']'
        );
        return;
      }

      const nonEmptyHeaders = headers.filter(function(h) { return h !== ''; });
      const duplicateHeaders = nonEmptyHeaders.filter(function(h, index) {
        return nonEmptyHeaders.indexOf(h) !== index;
      });
      if (duplicateHeaders.length) {
        errors.push(
          spec.name + ': duplicate header(s): ' +
          Array.from(new Set(duplicateHeaders)).join(', ')
        );
        return;
      }

      const missing = spec.append.filter(function(header) {
        return headers.indexOf(header) === -1;
      });

      plans.push({
        sheet: sheet,
        name: spec.name,
        currentLastColumn: lastColumn,
        headers: headers,
        missing: missing
      });
    });

    if (errors.length) {
      throw new Error(
        'Preflight failed. No worksheet was changed.\n- ' +
        errors.join('\n- ')
      );
    }

    // Phase 2: append only missing approved headers.
    const changes = [];
    plans.forEach(function(plan) {
      if (plan.missing.length === 0) {
        changes.push({
          sheet: plan.name,
          appended: [],
          result: 'ALREADY_UP_TO_DATE'
        });
        return;
      }

      const startColumn = plan.sheet.getLastColumn() + 1;
      plan.sheet
        .getRange(1, startColumn, 1, plan.missing.length)
        .setValues([plan.missing]);

      changes.push({
        sheet: plan.name,
        appended: plan.missing,
        result: 'APPENDED'
      });
    });

    SpreadsheetApp.flush();

    const report = {
      success: true,
      migration: 'HFO_DATABASE_MIGRATION_V1',
      contractVersion: HFO_MIGRATION_V1.CONTRACT_VERSION,
      spreadsheetName: ss.getName(),
      spreadsheetId: ss.getId(),
      executedAt: new Date().toISOString(),
      changes: changes
    };

    console.log(JSON.stringify(report, null, 2));
    return report;

  } finally {
    lock.releaseLock();
  }
}
