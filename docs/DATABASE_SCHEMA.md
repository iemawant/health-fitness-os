# Database Schema

## 1. Overview

The initial database is implemented using Google Sheets.

Each worksheet represents a logical data entity.

The current database contains 10 worksheets.

The schema documented here reflects the initial database initialization. It is not yet considered the final production schema.

## 2. Worksheets

### 2.1 Profile

Stores personal profile information and application-level settings.

| Column | Description |
|---|---|
| profile_key | Unique profile property name |
| profile_value | Property value |
| unit | Measurement unit, if applicable |
| updated_at | Last update timestamp |

### 2.2 Cycles

Stores 15-day cycle information.

| Column | Description |
|---|---|
| cycle_id | Unique cycle identifier |
| cycle_number | Sequential cycle number |
| start_date | Cycle start date |
| end_date | Cycle end date |
| status | Cycle status |
| created_at | Creation timestamp |
| closed_at | Cycle closing timestamp |
| notes | Additional notes |

### 2.3 Meal_Plan

Stores nutrition plan entries.

| Column | Description |
|---|---|
| cycle_id | Related cycle identifier |
| day | Day number within the cycle |
| meal_type | Meal category |
| time | Planned meal time |
| title | Meal title |
| portion | Portion description |
| calories | Estimated calories |
| protein_g | Estimated protein in grams |
| alternatives | Alternative meal options |
| notes | Additional instructions |

### 2.4 Workout_Plan

Stores workout plan exercises.

| Column | Description |
|---|---|
| cycle_id | Related cycle identifier |
| day | Day number within the cycle |
| date | Scheduled workout date |
| start_time | Workout start time |
| duration_minutes | Planned duration |
| type | Workout type |
| exercise_order | Exercise sequence |
| exercise_name | Exercise name |
| sets | Number of sets |
| reps | Number of repetitions |
| rest_seconds | Rest between sets |
| notes | Exercise instructions |

### 2.5 Daily_Logs

Stores daily health and activity information.

| Column | Description |
|---|---|
| cycle_id | Related cycle identifier |
| log_date | Log date |
| entry_time | Entry timestamp |
| water_liters | Daily water intake |
| calories | Estimated daily calories |
| protein_g | Estimated daily protein |
| steps | Daily step count |
| sleep_hours | Sleep duration |
| energy_level | Subjective energy level |
| mood | Subjective mood |
| adherence_notes | Plan adherence notes |
| general_notes | Additional notes |

### 2.6 Body_Metrics

Stores body measurements.

| Column | Description |
|---|---|
| cycle_id | Related cycle identifier |
| measured_at | Measurement timestamp |
| weight_kg | Body weight |
| waist_cm | Waist circumference |
| chest_cm | Chest circumference |
| hips_cm | Hip circumference |
| thigh_cm | Thigh circumference |
| arm_cm | Arm circumference |
| body_fat_pct | Estimated body fat percentage |
| notes | Additional notes |

### 2.7 Reminder_Settings

Stores reminder configuration.

| Column | Description |
|---|---|
| setting_key | Setting name |
| setting_value | Setting value |
| enabled | Whether the setting is active |
| updated_at | Last update timestamp |

### 2.8 Reminder_Log

Stores reminder execution history.

| Column | Description |
|---|---|
| reminder_id | Reminder identifier |
| cycle_id | Related cycle |
| scheduled_at | Scheduled timestamp |
| sent_at | Actual sending timestamp |
| channel | Delivery channel |
| status | Execution status |
| message | Reminder content |
| error | Error details |

### 2.9 Calendar_Sync_Log

Stores Google Calendar synchronization history.

| Column | Description |
|---|---|
| sync_id | Synchronization identifier |
| cycle_id | Related cycle |
| event_id | Google Calendar event identifier |
| action | Synchronization operation |
| event_start | Event start time |
| event_end | Event end time |
| status | Synchronization status |
| synced_at | Synchronization timestamp |
| error | Error details |

### 2.10 Plan_Import_Log

Stores plan import history.

| Column | Description |
|---|---|
| import_id | Import identifier |
| cycle_id | Related cycle |
| file_name | Imported file name |
| schema_version | Plan schema version |
| imported_at | Import timestamp |
| status | Import result |
| validation_errors | Validation error details |

## 3. Data Relationships

The logical relationships are:

- One cycle can have multiple meal plan entries.
- One cycle can have multiple workout plan entries.
- One cycle can have multiple daily logs.
- One cycle can have multiple body measurements.
- One cycle can have multiple reminder records.
- One cycle can have multiple calendar synchronization records.
- One cycle can have multiple plan import records.

The `cycle_id` field is used as the logical relationship key.

## 4. Data Conventions

- Dates should use a consistent format.
- Application timezone: `Asia/Tehran`.
- Weight is stored in kilograms.
- Body measurements are stored in centimeters.
- Water intake is stored in liters.
- Calories are stored in kilocalories.
- Protein is stored in grams.
- Durations are stored in minutes or seconds as indicated by column names.
- Timestamps should be stored consistently and converted for display when necessary.

## 5. Known Schema Limitations

The initial schema requires further review before production implementation.

### Daily Logs

The current structure is designed around daily summaries.

It may not be sufficient for recording individual meal completion, workout completion, or multiple check-ins per day.

A more structured event or adherence tracking model may be required.

### Meal Plan

Additional fields may be needed for:

- Unique meal entry identifiers.
- Plan version identifiers.
- Meal completion status.
- Date-specific entries.

### Workout Plan

Additional fields may be needed for:

- Unique exercise entry identifiers.
- Plan version identifiers.
- Workout completion status.
- Actual performance values.

### Cycles

Cycle statuses and transitions must be formally defined.

Possible statuses include:

- draft
- active
- completed
- archived

### Plan Import

Imports should be validated before writing data.

The system should prevent duplicate imports and support schema versioning.

## 6. Future Schema Improvements

Potential additions:

- Plan_Import_Details
- Meal_Logs
- Workout_Logs
- Exercise_Performance
- Audit_Log

These additions should only be implemented when required by the actual application workflow.

## 7. Data Integrity Rules

- Every operational record must reference a valid cycle when applicable.
- Cycle identifiers must be unique.
- A cycle must have a valid start and end date.
- A cycle must not contain more than 15 calendar days in the intended operating model.
- Imported plans must pass validation before activation.
- Historical cycle data must not be overwritten when creating a new cycle.
- Sensitive personal health data must never be committed to GitHub.


## 8. Contract reference

The operational data rules, primary keys, logical uniqueness constraints, enumerations, cycle lifecycle, import/export rules, and migration policy are defined in [`DATABASE_CONTRACT.md`](DATABASE_CONTRACT.md). That contract is the normative specification; this file remains the worksheet/header reference.

## 9. Workbook Inspection — 2026-11-27

The uploaded `Health_Fitness_OS.xlsx` workbook was opened and inspected directly.

- All 10 worksheet names match the worksheet names documented above.
- Every column header and its order match the documented schema.
- The workbook currently contains only the header row in each worksheet; there are no data records.
- No Excel Tables, data validation rules, or formulas were found.
- This confirms the uploaded workbook template only. It does not independently confirm that the live Google Sheets document is synchronized with this file.

The schema remains provisional. Header alignment does not establish production readiness. Primary keys, uniqueness constraints, foreign-key validation, allowed status values, duplicate prevention, plan versioning, and detailed adherence logging still require design before implementation.
