# Backend – Legal Case Management System

This is the REST API backend for the Legal Case Management System, built with **ASP.NET Core**.

## Technologies Used
- ASP.NET Core Web API (C#)
- Entity Framework Core
- SQL Server / SQLite (or your configured database)

## API Endpoints

| Method | Endpoint           | Description           |
|--------|------------------|---------------------|
| GET    | /api/cases        | Get all cases       |
| GET    | /api/cases/:id    | Get case by ID      |
| POST   | /api/cases        | Create a new case   |
| PUT    | /api/cases/:id    | Update a case       |
| DELETE | /api/cases/:id    | Delete a case       |

### Case Model
Each case contains the following fields:

- `Id` (int) – Case identifier
- `CaseNumber` (string) – Auto-generated case number
- `ClientName` (string) – Name of the client
- `Address` (string) – Client address
- `Contact` (string) – Client contact number
- `CaseTitle` (string) – Title of the case
- `CaseIssue` (string) – Description of the case
- `Status` (string) – Current status of the case
- `CreatedAt` (DateTime) – Case creation timestamp

## How to Run

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd backend
