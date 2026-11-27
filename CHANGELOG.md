# Changelog

All notable changes to Health & Fitness OS are documented in this file.

The format is based on Keep a Changelog.

## [Unreleased]

### Added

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
