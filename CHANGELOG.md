# Changelog

All notable changes to Health & Fitness OS are documented in this file.

The format is based on Keep a Changelog.

## [Unreleased]

### Added

- Added `apps-script/DatabaseTest.gs` with `testBackupControlledReadWrite()`: a guarded function that performs a non-personal write/read/delete test exclusively on the backup spreadsheet `Health_Fitness_OS_BACKUP_2026-11-28`.

- Verified the uploaded Excel database template: all 10 worksheet names and column headers match `docs/DATABASE_SCHEMA.md`; workbook is header-only with no records, tables, validations, or formulas.

- Added a dedicated development journal at `development-log/` with append-oriented activity logging, task statuses, user-reported completion tracking, verification evidence, and session handoff rules.

### Planned

- Finalize the database schema.
- Validate Google Apps Script Web App compatibility with Telegram Mini App.
- Implement Telegram webhook integration.
- Implement core backend modules.
- Implement plan import and validation.
- Implement daily tracking.
- Implement Excel reporting.
- Implement reminder automation.
- Implement Google Calendar synchronization.

## [0.1.0] - 2026-11-27

### Added

- Created the GitHub repository.
- Created the Google Drive project folder.
- Created the Google Sheets database.
- Initialized the Google Apps Script project.
- Created the initial 10 database worksheets:
  - Profile
  - Cycles
  - Meal_Plan
  - Workout_Plan
  - Daily_Logs
  - Body_Metrics
  - Reminder_Settings
  - Reminder_Log
  - Calendar_Sync_Log
  - Plan_Import_Log
- Added initial project documentation:
  - PROJECT_OVERVIEW.md
  - ARCHITECTURE.md
  - DATABASE_SCHEMA.md
  - DEVELOPMENT_PLAN.md
- Added the living development handoff at `development-plan/README.md`.
- Linked the living development handoff from the main README.

### Notes

- The initial database schema is provisional.
- Telegram Mini App hosting through Google Apps Script requires technical validation.
- No production credentials or personal health records should be stored in the public repository.
- The living development handoff records verified progress, unresolved validation items, and the next recommended development step.

## [Unreleased] — 2026-11-28

### Validated
- کاربر تأیید کرد پروژه Google Apps Script از مسیر Extensions در فایل Google Sheets پروژه باز می‌شود و کد مقداردهی اولیه ۱۰ شیت در آن وجود دارد.
- کد فعلی به‌عنوان ابزار راه‌اندازی دیتابیس شناسایی شد؛ حفظ آن الزامی است و هنوز آزمون مستقل خواندن/نوشتن داده انجام نشده است.

### Next
- نهایی‌سازی قرارداد داده v1.0 پیش از توسعه منطق اجرایی و نسخه‌بندی کد Apps Script در GitHub.


### Added — 2026-11-28
- Added `docs/DATABASE_CONTRACT.md` defining the proposed v1.0 data contract, identifiers, relationships, lifecycle states, validation, import/export, and safe migration rules.
- Clarified that the existing Apps Script `Code.gs` initializer and live spreadsheet remain unchanged pending user approval and backup.


### Progress — 2026-11-28
- User reported creating a backup copy named `Health_Fitness_OS_BACKUP_2026-11-28` and an empty Apps Script file named `Database.gs`.
- Verified that `database/Health_Fitness_OS_BACKUP_2026-11-28.xlsx` exists in the public GitHub repository (blob SHA: `b2efd95b2331c5c371a6253daaa8aefa311b9923`). Workbook contents have not yet been validated.
- Migration remains blocked pending explicit approval of the proposed database contract and confirmation that the backup is safely stored outside the public repository.


### Database Contract v1.0.0 — 2026-11-28
- User explicitly approved the database contract.
- Added `apps-script/Migration.gs`: guarded, append-only, idempotent schema migration restricted to the named backup spreadsheet.
- Migration has not yet been executed in Google Apps Script; no spreadsheet has been modified by it.


### 2026-11-28 — Migration test review
- The submitted execution log was from `setupHealthFitnessDatabase()`, not the migration function.
- Inspected the newly attached backup workbook: all 10 baseline tabs exist, but no v1 appended columns are present.
- Migration status remains blocked/pending; production spreadsheet must remain untouched.


### Migration v1.0.0 — execution reported successful — 2026-11-28
- User executed `migrateDatabaseV1OnBackup()` on `Health_Fitness_OS_BACKUP_2026-11-28`.
- Execution log reports `success: true`, migration `HFO_DATABASE_MIGRATION_V1`, contract version `1.0.0`.
- According to the log, 18 approved columns were appended across 7 worksheets; `Profile`, `Cycles`, and `Reminder_Settings` were already up to date.
- Independent inspection of a fresh post-migration XLSX export remains pending.


### Database migration verification — 2026-11-28
- Retrieved all 10 post-migration CSV exports from `database/` in GitHub.
- Verified that all 10 header rows match the Database Contract v1.0.0, including the approved appended columns.
- Confirmed all exports are header-only (zero data rows); no personal health records were present in these CSVs.
- Backup Migration execution was reported successful by the user. Idempotency and controlled Apps Script read/write tests remain pending; live spreadsheet migration is not authorized by these results alone.


### Idempotency verification — 2026-11-28
- User re-ran `migrateDatabaseV1OnBackup()` on the private backup spreadsheet.
- Execution log reported `success: true`; all 10 worksheets returned `ALREADY_UP_TO_DATE` with empty `appended` arrays.
- Confirmed that the migration did not create duplicate columns. Controlled read/write testing remains the next validation step.


### 2026-12-05 — Controlled read/write test code ready
- Added `apps-script/DatabaseTest.gs` containing `testBackupControlledReadWrite()`.
- Function is restricted to spreadsheet name `Health_Fitness_OS_BACKUP_2026-11-28`, writes a unique non-personal test row to Profile, verifies read-back, and deletes it.
- Ready for user execution on the backup; live spreadsheet remains untouched.
