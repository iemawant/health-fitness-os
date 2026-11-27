# Health & Fitness OS

<p align="center">
  <strong>A personal operating system for sustainable health, nutrition, and fitness progress.</strong>
  <br />
  Built around recurring 15-day cycles, lightweight automation, and evidence-informed planning.
</p>

<p align="center">
  <a href="docs/PROJECT_OVERVIEW.md">Project Overview</a> ·
  <a href="docs/ARCHITECTURE.md">Architecture</a> ·
  <a href="docs/DATABASE_SCHEMA.md">Database Schema</a> ·
  <a href="docs/DEVELOPMENT_PLAN.md">Development Plan</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

---

## What is Health & Fitness OS?

Health & Fitness OS is a personal health and fitness management system designed to turn day-to-day habits into measurable, long-term progress.

Instead of treating nutrition and exercise as isolated plans, the system follows a continuous improvement loop:

**Plan → Execute → Track → Review → Improve**

The system brings together a Telegram bot for daily interaction, Google Sheets for structured records, Google Apps Script for automation, Google Calendar for scheduling, and a dedicated ChatGPT project for periodic analysis and plan preparation.

> **Project stage:** Foundation and technical validation. The repository currently contains project documentation and structure; the application modules are not yet implemented.

## Core Workflow

The system is organized into recurring **15-day cycles**.

1. **Prepare a plan** — Create a personalized nutrition and workout plan for the next cycle.
2. **Import the plan** — Validate and load the plan into the system.
3. **Follow daily guidance** — Receive meal, workout, and reminder messages through Telegram.
4. **Record progress** — Submit lightweight check-ins and track relevant health and activity metrics.
5. **Review the cycle** — Close the cycle and export its data as an Excel report.
6. **Improve the next cycle** — Analyze the report and historical progress in the dedicated ChatGPT project, then prepare the next plan.

ChatGPT is an external analysis and planning layer. It is **not** part of the live application backend, and AI-generated plans are reviewed before being imported.

## Main Components

| Component | Purpose | Planned technology |
|---|---|---|
| Daily interface | Plans, check-ins, and reminders | Telegram Bot |
| Management interface | Cycle management, progress, plan import, and reports | Telegram Mini App |
| Application backend | Webhook handling, business logic, automation, and integrations | Google Apps Script |
| Data storage | Profile, plans, logs, measurements, and system records | Google Sheets |
| Scheduling | Workout and reminder events | Google Calendar |
| Analysis and planning | Review cycle reports and prepare the next plan | Dedicated ChatGPT Project |
| Source control | Documentation and application source | GitHub |

The proposed Mini App hosting approach is Google Apps Script HTML Service. Its compatibility with Telegram WebView, Telegram initData validation, and required client-side functionality must be proven before it is treated as final.

## Design Principles

- **Sustainable by design:** Keep daily interactions short and practical.
- **Low operating cost:** Prefer free or near-zero-cost services.
- **Access-aware:** Evaluate service availability and connectivity constraints relevant to Iran.
- **Privacy first:** Keep personal health records and credentials out of the public repository.
- **Simple architecture:** Avoid unnecessary infrastructure and premature complexity.
- **Reliable records:** Preserve historical cycle data and validate imports before activation.
- **Evidence-informed planning:** Use sound health, nutrition, and exercise principles.

## Repository Structure

```text
health-fitness-os/
├── README.md
├── CHANGELOG.md
├── .gitignore
├── docs/
│   ├── PROJECT_OVERVIEW.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   └── DEVELOPMENT_PLAN.md
├── apps-script/       # Planned Apps Script source modules
├── webapp/            # Planned Mini App interface
├── database/          # Database-related assets and schema resources
├── tests/             # Test plans and test cases
└── reports/           # Report templates and non-sensitive examples
```

Directories may contain only a placeholder until implementation begins. The live Google Sheet and Apps Script project are maintained separately; their private identifiers and personal data must not be committed here.

## Documentation

| Document | Description |
|---|---|
| [Project Overview](docs/PROJECT_OVERVIEW.md) | Vision, goals, operating model, scope, and project principles |
| [System Architecture](docs/ARCHITECTURE.md) | Components, integrations, data flows, security, and technical decisions |
| [Database Schema](docs/DATABASE_SCHEMA.md) | Initial worksheet model, fields, relationships, and known limitations |
| [Development Plan](docs/DEVELOPMENT_PLAN.md) | MVP scope, implementation phases, testing, and completion criteria |
| [Changelog](CHANGELOG.md) | Project milestones and notable changes |

The database schema is provisional and must be reconciled with the actual Google Sheets worksheets before production implementation.

## Development Roadmap

The planned implementation sequence is:

- [ ] Complete project foundation and documentation review
- [ ] Validate Apps Script, Telegram webhook, Sheets, and Calendar connectivity
- [ ] Prove or replace the proposed Telegram Mini App hosting approach
- [ ] Finalize and verify the database schema
- [ ] Implement cycle, plan-import, and daily-tracking modules
- [ ] Implement Telegram bot interactions and reminders
- [ ] Build the management interface
- [ ] Implement Calendar synchronization and Excel reporting
- [ ] Test a complete 15-day cycle end to end

See the [Development Plan](docs/DEVELOPMENT_PLAN.md) for phase details and acceptance criteria.

## Security & Privacy

This repository is intended for project source code and documentation—not personal health records.

- Never commit Telegram bot tokens, API keys, OAuth credentials, or other secrets.
- Store runtime secrets in Google Apps Script Script Properties or an appropriate secret store.
- Do not commit Google Sheets IDs, private user identifiers, or exported reports containing personal data.
- Validate Telegram Mini App initData on the server; never trust client-supplied identity data.
- Restrict bot and management access to the authorized user.
- Review every file before pushing changes to this public repository.

## Current Status

The repository foundation is in place: project documentation and the planned directory structure are present. The implementation and external integration tests remain outstanding.

For the authoritative list of completed changes, see the [Changelog](CHANGELOG.md).

---

<p align="center">
  <sub>Personal project · Single-user MVP · Built incrementally</sub>
</p>
