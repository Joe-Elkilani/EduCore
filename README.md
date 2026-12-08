# EduCore

A web platform for organizing and managing tutoring centers. Built as a graduation project for a Full Stack Diploma by a team of three.

> **Status:** in progress. The front end is being built first with static data, and will be connected to the ASP.NET API once it is ready.

<!-- Add 2-3 screenshots here, e.g. ![Dashboard](docs/dashboard.png) -->

## The problem

Tutoring centers usually run on paper, WhatsApp groups and spreadsheets. EduCore gives each center one place to manage teachers, students, groups, payments and parent communication.

## Roles

| Role | What they can do |
|---|---|
| **Center manager** | Manage the center, add or remove teachers, enroll students |
| **Teacher** | Manage their own groups and students |
| **Student** | View their schedule and progress |
| **Parent** | Follow their child's progress |

## Features

- Four roles with separate permissions
- Multi-center support
- Payments tracking
- Arabic and English with full RTL support
- Responsive layout built with Tailwind CSS

## Tech stack

| Layer | Technology |
|---|---|
| Front end | Angular, TypeScript, Tailwind CSS |
| Back end | ASP.NET Core Web API, Entity Framework Core |
| Database | SQL Server |

## Project structure

```
EduCore/
├── frontend/   # Angular app
└── backend/    # ASP.NET Core API
```

## Getting started

```bash
git clone https://github.com/Joe-Elkilani/EduCore.git
cd EduCore/frontend
npm install
ng serve
```

Open `http://localhost:4200`.

## Branches

`main` (stable) · `develop` (integration) · `feature/*` (new work)

## Team

- Yousef Elkilani, Angular front end ([@Joe-Elkilani](https://github.com/Joe-Elkilani))
- ADD TEAMMATE 2
- ADD TEAMMATE 3
