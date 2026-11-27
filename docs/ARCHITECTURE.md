# System Architecture

## 1. Architecture Overview

Health & Fitness OS uses a lightweight, serverless-oriented architecture.

The initial implementation is based on Google Apps Script, Google Sheets, Telegram Bot API, and Google Calendar.

The architecture is designed to minimize infrastructure costs and simplify deployment and maintenance.

## 2. High-Level Components

### 2.1 Google Apps Script

The central application backend.

Responsibilities:

- Handle Telegram webhook requests.
- Process user messages and callback queries.
- Read and write Google Sheets data.
- Manage cycles and plans.
- Schedule reminders.
- Synchronize events with Google Calendar.
- Generate reports.
- Serve the management interface if the Web App approach passes validation.

### 2.2 Google Sheets

The initial data storage layer.

Responsibilities:

- Store user profile information.
- Store cycle information.
- Store nutrition and workout plans.
- Store daily logs and body measurements.
- Store reminder settings and execution logs.
- Store import and synchronization records.

Google Sheets is suitable for the initial single-user MVP, but its performance and operational limits must be monitored.

### 2.3 Telegram Bot

The primary daily user interface.

Communication flow:

1. Telegram sends an update to the webhook.
2. Google Apps Script receives the request.
3. The application identifies the user and message type.
4. The relevant business logic is executed.
5. Data is read or written in Google Sheets.
6. A response is sent through Telegram Bot API.

### 2.4 Telegram Mini App

The administrative interface embedded in Telegram.

Planned responsibilities:

- Display cycle information.
- Display progress dashboards.
- Import new plans.
- Record body measurements.
- Review logs.
- Configure reminders.
- Export reports.

The initial hosting approach is Google Apps Script HTML Service.

**Important:** Compatibility between Google Apps Script Web Apps and Telegram Mini Apps must be validated before this architecture is considered final.

Validation must cover:

- Opening the Web App inside Telegram WebView.
- External JavaScript and CSS loading.
- Telegram Web App JavaScript SDK availability.
- Telegram `initData` retrieval and validation.
- Authentication and session handling.
- `google.script.run` functionality inside the WebView.
- Cross-origin and browser security restrictions.
- Google account authentication requirements.

If this approach proves unreliable, an alternative hosting strategy must be evaluated without compromising the low-cost requirement.

## 3. External Integrations

### 3.1 Telegram Bot API

Used for:

- Receiving updates through webhooks.
- Sending text messages.
- Sending reminders.
- Handling inline keyboards.
- Managing user interactions.

### 3.2 Google Calendar

Used for:

- Creating scheduled workout events.
- Creating reminder events when appropriate.
- Synchronizing cycle schedules.
- Managing calendar event updates and deletions.

The initial implementation uses the default calendar of the connected personal Google account.

Calendar synchronization must be idempotent to prevent duplicate events.

### 3.3 ChatGPT

ChatGPT is not part of the runtime backend.

It operates as an external planning and analysis layer.

The interaction is file-based:

1. Export cycle data.
2. Import the Excel report into the dedicated ChatGPT project.
3. Analyze historical and current data.
4. Generate the next plan.
5. Import the plan into the application.

## 4. Main Data Flow

### Plan Creation

ChatGPT → Excel/Plan File → Plan Validation → Google Sheets → Telegram Bot

### Daily Tracking

User → Telegram Bot → Apps Script → Google Sheets

### Notifications

Apps Script Scheduler → Reminder Logic → Telegram Bot API

### Calendar Synchronization

Apps Script → Google Calendar API → Calendar Sync Log

### Cycle Reporting

Google Sheets → Report Generator → Excel Export → ChatGPT

## 5. Suggested Backend Modules

| Module | Responsibility |
|---|---|
| Code.gs | Entry points and request routing |
| Config.gs | Application configuration |
| Database.gs | Google Sheets data access |
| Telegram.gs | Telegram API integration |
| Cycles.gs | Cycle management |
| Plans.gs | Nutrition and workout plan management |
| Logs.gs | Daily logs and measurements |
| Reminders.gs | Scheduled notifications |
| Calendar.gs | Google Calendar integration |
| Reports.gs | Excel report generation |
| Validation.gs | Input and plan validation |
| WebApp.gs | Mini App delivery and backend handlers |

The module structure is a proposed organization and may be adjusted during implementation.

## 6. Security Principles

- Never commit bot tokens or secrets to GitHub.
- Store secrets in Google Apps Script Script Properties.
- Validate Telegram Web App `initData` on the server.
- Never trust user identity values received from the client without verification.
- Restrict access to the authorized Telegram user.
- Validate all imported plan data.
- Validate incoming Telegram webhook requests.
- Avoid exposing Google Sheets IDs and sensitive identifiers publicly.
- Keep personal health data out of the public GitHub repository.

## 7. Reliability and Performance

- Avoid unnecessary Google Sheets reads and writes.
- Prefer batch operations when possible.
- Use LockService when concurrent execution could cause data conflicts.
- Record important operations in logs.
- Handle Telegram API errors.
- Make scheduled jobs safe against duplicate execution.
- Implement backup and export procedures.

## 8. Architectural Constraints

The initial system targets a single user and low operating cost.

Google Apps Script execution quotas, Google Sheets limitations, Telegram WebView compatibility, and Google service accessibility must be considered throughout development.

Architecture decisions should be revisited if these constraints prevent reliable operation.

## 9. Open Technical Decisions

- Final validation of Apps Script Web App hosting.
- Telegram Mini App authentication implementation.
- Final plan import format and schema versioning.
- Excel export implementation.
- Backup and recovery strategy.
- Handling Google Apps Script execution limits.
