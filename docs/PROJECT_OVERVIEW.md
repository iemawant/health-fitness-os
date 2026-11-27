# Project Overview

## 1. Project Name

**Health & Fitness OS**

A personal health and fitness management system built around structured 15-day cycles.

## 2. Vision

Health & Fitness OS is a personal operating system for managing health, nutrition, exercise, body metrics, and long-term fitness progress.

The system combines structured health data, scheduled plans, daily check-ins, automated reminders, and AI-assisted analysis.

Its primary objective is to create a continuous improvement loop rather than provide a one-time workout or diet program.

## 3. Core Concept

The system operates in recurring 15-day cycles.

Each cycle includes:

1. A personalized nutrition plan.
2. A personalized workout plan.
3. Daily reminders and interactions.
4. Daily health and activity tracking.
5. Periodic body measurements.
6. Data collection and progress monitoring.
7. A final cycle report.

At the end of each cycle, the system generates an Excel report containing the collected data and performance metrics.

The report is imported into a dedicated ChatGPT project, where AI analyzes current and historical progress and helps prepare the next 15-day plan.

The resulting plan is then imported into the system for the next cycle.

## 4. Main Objectives

- Track body weight and body measurements.
- Manage nutrition and workout plans.
- Track daily adherence and activity.
- Monitor sleep, hydration, energy, and mood.
- Automate reminders and scheduled notifications.
- Maintain historical health and fitness records.
- Generate structured Excel reports.
- Support AI-assisted analysis and plan generation.
- Provide visual progress monitoring through an administrative interface.

## 5. Main User Interfaces

### 5.1 Telegram Bot

The primary daily interaction interface.

Responsibilities:

- Deliver daily meal plans.
- Deliver daily workout plans.
- Send scheduled reminders.
- Collect short daily check-ins.
- Record user responses.
- Provide basic progress information.

### 5.2 Telegram Mini App

The management and monitoring interface.

Responsibilities:

- Display dashboards and progress charts.
- Manage 15-day cycles.
- Import new nutrition and workout plans.
- Review daily logs.
- Record body measurements.
- Configure reminders.
- Generate and export reports.

### 5.3 ChatGPT Project

The AI analysis and planning layer.

Responsibilities:

- Analyze current cycle data.
- Compare historical cycles.
- Evaluate adherence and progress.
- Identify possible problems and improvement opportunities.
- Prepare the next 15-day nutrition and workout plans.
- Use evidence-based health, nutrition, and exercise principles.

AI-generated plans must be reviewed before being imported into the application.

## 6. Technology Stack

| Component | Planned Technology |
|---|---|
| Backend | Google Apps Script |
| Database | Google Sheets |
| Daily Interface | Telegram Bot |
| Management Interface | Telegram Mini App |
| Web App Hosting | Google Apps Script Web App (subject to validation) |
| Notifications | Telegram Bot API |
| Calendar Integration | Google Calendar |
| Reports | Excel (.xlsx) |
| AI Analysis | Dedicated ChatGPT Project |
| Source Control | GitHub |

## 7. Operating Model

The project follows a recurring workflow:

1. Collect user information and measurements.
2. Create a 15-day plan.
3. Import the plan into the system.
4. Execute the plan through Telegram.
5. Collect daily data.
6. Monitor progress.
7. Export the cycle report.
8. Analyze the report using ChatGPT.
9. Prepare and import the next cycle.

## 8. Project Principles

- Free or near-zero operating cost.
- Compatibility with the user's access constraints in Iran.
- Simple and maintainable architecture.
- Data consistency and reliability.
- Minimal daily reporting burden.
- Privacy and protection of personal health information.
- Evidence-based nutrition and exercise recommendations.
- Incremental development and testing.
- Avoid unnecessary infrastructure and overengineering.

## 9. Current Development Status

- GitHub repository created.
- Google Drive project folder created.
- Google Sheets database created.
- Initial database tabs created.
- Apps Script project initialized.
- GitHub repository access verified.

The Telegram integration, Mini App, Calendar synchronization, plan import, and reporting workflows still require implementation and testing.

## 10. Scope Limitations

The initial version is designed for one user.

Multi-user support, subscription management, public deployment, advanced analytics, and complex AI automation are outside the initial MVP scope.
