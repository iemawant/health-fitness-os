# Testing

This directory contains test plans, test cases, fixtures, and validation notes for Health & Fitness OS.

## Planned test coverage

- Google Sheets read/write operations and schema consistency
- 15-day cycle creation, boundaries, and status transitions
- Nutrition and workout plan import validation
- Duplicate import prevention and historical data preservation
- Telegram webhook authorization and message handling
- Telegram Mini App authentication and server-side initData validation
- Reminder scheduling, retries, and duplicate prevention
- Google Calendar event creation, updates, and idempotent synchronization
- Excel report generation and data completeness
- Access control, error handling, and privacy safeguards

## Test data policy

- Use synthetic or anonymized test data only.
- Never commit real health records, Telegram identifiers, bot tokens, API keys, or Google credentials.
- Keep secrets outside the repository and load them through the appropriate local or Apps Script configuration.

## Current status

No automated test suite has been implemented yet. Add test cases as the corresponding application modules are developed.
