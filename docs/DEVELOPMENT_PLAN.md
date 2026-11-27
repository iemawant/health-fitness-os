# Development Plan

## 1. Development Strategy

The project will be developed incrementally.

The first objective is to deliver a reliable single-user MVP with a complete 15-day operating cycle.

The development process prioritizes core functionality, low operating costs, and early validation of technical risks.

## 2. MVP Scope

The MVP must support:

- One authorized user.
- 15-day cycle management.
- Nutrition plan import.
- Workout plan import.
- Telegram bot interactions.
- Daily check-ins.
- Basic health and activity tracking.
- Scheduled Telegram reminders.
- Google Calendar integration.
- Basic management dashboard.
- Excel cycle report export.

## 3. Development Phases

### Phase 0 — Project Foundation

Objectives:

- Establish GitHub repository structure.
- Create project documentation.
- Finalize initial architecture.
- Review database schema.
- Configure Apps Script.
- Define configuration and secret management.

Deliverables:

- Documentation files.
- Initial source code structure.
- Validated database schema.
- Development checklist.

### Phase 1 — Technical Validation

Objectives:

- Test Telegram webhook connectivity.
- Test Apps Script deployment.
- Test Google Sheets read/write operations.
- Test Google Calendar access.
- Validate Telegram Mini App compatibility.
- Test HTML, CSS, and JavaScript loading inside Telegram WebView.
- Test authentication and Telegram `initData` validation.

Deliverables:

- Working Telegram-to-Apps-Script connection.
- Successful database operations.
- Confirmed Calendar access.
- Mini App hosting decision.

### Phase 2 — Core Backend

Objectives:

- Implement database access functions.
- Implement cycle management.
- Implement plan import and validation.
- Implement daily log handling.
- Implement body measurement handling.

Deliverables:

- Functional backend modules.
- Validated plan import workflow.
- Reliable data storage.

### Phase 3 — Telegram Bot

Objectives:

- Implement user authorization.
- Implement daily plan delivery.
- Implement check-in conversations.
- Implement meal and workout reminders.
- Implement basic progress commands.

Deliverables:

- Functional daily interaction workflow.
- Stored daily logs.
- Error handling and logging.

### Phase 4 — Management Interface

Objectives:

- Implement Mini App dashboard.
- Display active cycle information.
- Display charts and progress.
- Implement plan import interface.
- Implement measurement forms.
- Implement reminder settings.

Deliverables:

- Usable administrative interface inside Telegram.

### Phase 5 — Automation and Reporting

Objectives:

- Implement scheduled reminders.
- Implement Google Calendar synchronization.
- Implement cycle closing workflow.
- Generate Excel reports.
- Validate report contents and structure.

Deliverables:

- Automated reminders.
- Calendar integration.
- Exportable cycle reports.

### Phase 6 — End-to-End Testing

Objectives:

- Test a complete 15-day workflow.
- Test plan import and validation.
- Test daily check-ins.
- Test missed reminders and retry handling.
- Test Calendar synchronization.
- Test report generation.
- Verify data consistency.

Deliverables:

- Stable MVP.
- Documented known limitations.
- Deployment checklist.

## 4. Suggested Initial Schedule

The first implementation target is approximately 7–10 days.

This is an initial target, not a guaranteed delivery deadline.

| Period | Priority |
|---|---|
| Days 1–2 | Documentation, schema review, technical validation |
| Days 3–4 | Backend and plan import |
| Days 5–6 | Telegram bot and daily tracking |
| Days 7–8 | Mini App and reporting |
| Days 9–10 | Integration testing and fixes |

If a critical technical validation fails, the schedule and hosting strategy must be adjusted.

## 5. Development Priorities

Priority 1:
- Reliable data storage.
- Telegram bot connectivity.
- Cycle and plan management.
- Daily check-ins.

Priority 2:
- Mini App dashboard.
- Excel reports.
- Scheduled reminders.

Priority 3:
- Google Calendar synchronization.
- Advanced analytics.
- Additional automation.

## 6. Out of Scope for Initial MVP

- Multi-user account management.
- Subscription and payment systems.
- Native Android or iOS applications.
- Complex AI agents inside the runtime backend.
- Advanced predictive analytics.
- Public commercial deployment.
- Large-scale infrastructure.

## 7. Testing Strategy

Each module must be tested independently before integration.

Required test areas:

- Database read/write operations.
- Date and timezone handling.
- Cycle boundary calculations.
- Plan import validation.
- Duplicate import prevention.
- Telegram message handling.
- Reminder scheduling.
- Calendar event creation and updates.
- Report generation.
- Access control.

## 8. Definition of Done

The MVP is considered operational when:

1. A 15-day cycle can be created.
2. A nutrition and workout plan can be imported.
3. The Telegram bot can deliver daily plans.
4. Daily check-ins can be stored.
5. Body measurements can be recorded.
6. Reminders can be delivered.
7. Calendar events can be synchronized.
8. The management interface can display progress.
9. An Excel report can be exported.
10. The next cycle can be prepared using historical data.

## 9. Change Management

Changes to architecture, database structure, or project scope must be documented.

Important decisions should be recorded in `docs/DECISIONS.md` when that file is introduced.

Every meaningful implementation milestone should be recorded in `CHANGELOG.md`.
