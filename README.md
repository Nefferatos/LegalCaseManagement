# Legal Case Management System

A modern, web-based application for managing legal cases efficiently. This system allows law firms to track, search, and manage client cases with ease.

---

## Features

- **Add Case:** Create a new case with details including client name, address, contact number, case title, case issue/description, and status.
- **View Case:** View full details of a client’s case in a modal popup.
- **Edit Case:** Update any existing case’s information.
- **Delete Case:** Remove a case with confirmation.
- **Search Cases:** Live search by case number, client name, title, status, address, contact number, or case issue.
- **Pagination:** Automatically splits cases into pages for better usability.
- **Responsive Design:** Works on desktop and mobile devices.
- **User-Friendly Modals:** All messages, view, edit, and delete operations use modern modal dialogs.

---

## Technologies Used

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** ASP.NET Core Web API (C#)
- **Database:** SQL Server / SQLite (configurable)
- **API Communication:** RESTful API calls using `fetch`

---

## Requirements

- .NET SDK (for backend API)
- Web browser (Chrome, Edge, Firefox)
- Node.js (optional, for serving frontend with live reload)
- Database with `Cases` table having fields:
  - `Id` (int, primary key)
  - `CaseNumber` (string)
  - `ClientName` (string)
  - `Address` (string)
  - `Contact` (string)
  - `CaseTitle` (string)
  - `CaseIssue` (string)
  - `Status` (string)
  - `CreatedAt` (DateTime)

---

## Installation & Setup

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd legal-case-management
