# AyushDoc+ Partner CRM

A lightweight, SQLite-backed Partner Relationship Management (CRM) web application built for managing **AYUSH healthcare partners** (Doctors, Clinics, and Hospitals), salesperson lead pipelines, reporting, verified WhatsApp Business API (WABA) campaigns, and fine-grained Role-Based Access Control (RBAC).

---

## Key Features

- **Dashboard & Live Analytics**
  - Real-time partner KPIs (`Total Partners`, `Doctors`, `Clinics`, `Hospitals`) and onboarding stage pipeline (`New Lead` → `Contacted` → `Interested` → `Meeting` → `Onboarded`).
  - Dynamic **Partner Growth** 6-month chart synced automatically from uploaded/assigned leads.
- **Leads & Status Pipeline (`#leads`)**
  - Inline stage updates with 5-step progress indicator, quick follow-up scheduling, 1-click onboarding activation, and direct WhatsApp outreach.
  - Integrated **Report Status** column (`Submitted` / `Pending`, submission date, remarks) and quick `Report` modal.
  - Admin inline reassignment dropdown to assign leads to specific sales accounts.
- **Admin-Only Leads Upload (`#leads-upload`)**
  - Supports **CSV / Excel (`.csv`, `.xlsx`, `.xls`)** bulk upload with a 5-column template:
    `Name, Email ID, Contact Number, Doctor / Clinic or Hospital, Status of the Lead`.
  - Admin assigns every uploaded batch directly to a target salesperson account with upload history tracking.
- **Strict Per-Salesperson Lead & Campaign Isolation**
  - Non-admin accounts (Sales Executives, Support Executives, Managers, custom roles) only see leads assigned to their own account and campaigns launched by themselves — never other salespeople's leads.
  - Newly created sales accounts start clean with `0` leads until an Admin assigns fresh leads.
- **Sales Person Reporting (`#settlements`)**
  - Simplified reporting tracker (`All`, `Submitted`, `Pending`) with **Report Status**, **Submitted Date**, **Remarks / Notes**, 1-click **Submit**, and CSV export.
- **WhatsApp Campaigns & Message Templates (`#campaigns`, `#settings`)**
  - Pre-seeded standard WABA templates stored in SQLite with Copy, Edit, Delete, and 1-click template launch.
  - Meta WhatsApp Business API (WABA) configuration and Webhook settings in **Settings**.
- **Campaign & Uploaded Leads Reports (`#reports`)**
  - Dual-mode interactive analytics (**Uploaded Leads Analytics** & **WhatsApp Campaigns**) featuring vertical Funnel bar charts, **Audience Share** donut ring (`Doctors`, `Clinics`, `Hospitals`), breakdown tables, and CSV export.
- **User Management, Team & Roles, and RBAC (`#user-management`, `#team`)**
  - Full CRUD for users, custom roles, departments, teams, and audit activity logs.
  - Granular per-module permission matrix (`view`, `create`, `edit`, `delete`, `export`, `assign`) enforced on both backend APIs (`403`) and frontend navigation — restricted modules are automatically hidden from the sidebar, profile dropdown, and direct hash routes.
- **Responsive Full-Screen Sign-In (`login.html`)**
  - Adapts cleanly across desktops, smart displays, tablets, foldables, and mobile phones (`100dvh` full-screen split view on tablets/desktops; sign-in-first stacked view on phones).

---

## Tech Stack

- **Backend:** Python 3 standard library (`http.server.ThreadingHTTPServer`, `sqlite3`, `hashlib`, `hmac`, `secrets`) — zero external Python dependencies required.
- **Database:** Local SQLite (`crm.db`) with automatic schema migrations (`db.py`).
- **Frontend:** Vanilla HTML5, CSS3 (`styles.css`), Modular JavaScript (`script.js`, `user-management.js`), SheetJS (`xlsx`) for Excel parsing, and Tailwind CSS CDN on `login.html`.

---

## Project Structure

```text
AyushDoc-Partner-CRM/
├── server.py            # Python HTTP server + REST APIs (Auth, RBAC, Leads, Campaigns, WABA Settings)
├── db.py                # SQLite schema, migrations, password hashing, and query helpers
├── index.html           # Main CRM Single-Page Application shell
├── login.html           # Responsive full-screen Sign-In page
├── script.js            # Core CRM UI views, charts, CSV upload, reporting, and RBAC navigation
├── user-management.js   # User Management, Roles & Permissions matrix, Departments, Teams, Audit Logs
├── styles.css           # Application layout, tables, modals, charts, and responsive styling
├── .gitignore           # Excludes local SQLite DB, secret key, uploads, and caches
└── README.md            # Project documentation
```

---

## Getting Started (Local Development)

### Prerequisites

- **Python 3.10+**

### Run Locally

1. Clone the repository and switch to the feature branch:
   ```bash
   git clone https://github.com/pharmayushtechteam-ux/AyushDoc-Partner-CRM.git
   cd AyushDoc-Partner-CRM
   git checkout feature/leads-settlement-user-management
   ```

2. Start the local CRM server:
   ```bash
   python server.py
   ```
   *(Optional: override the default port using the `PORT` environment variable, e.g. `PORT=8080 python server.py`.)*

3. Open the app in your browser:
   - **CRM Dashboard:** `http://127.0.0.1:8000/` (or `http://localhost:8000/`)
   - **Sign-In Page:** `http://localhost:8000/login`

4. **First-Time Setup & Environment-Based Admin Credentials:**
   - On a fresh database (`crm.db` is created automatically on first run), initialize your **Super Admin** account via the Sign-In / Setup Admin screen, **or** configure `ADMIN_EMAIL` and `ADMIN_PASSWORD` (minimum 8 characters) in a local gitignored `.env` file (see `.env.example`) or your deployment environment variables.
   - When `ADMIN_EMAIL` and `ADMIN_PASSWORD` are set, `db.init_db()` automatically creates or syncs that Super Admin account on startup without storing passwords in GitHub.
   - Optional variables when creating a new Super Admin: `ADMIN_NAME`, `ADMIN_MOBILE`, `ADMIN_EMPLOYEE_ID`.

---

## Security Notes

- Session tokens and passwords are stored salted/hashed in SQLite (`crm.db` and `.crm_secret_key` are gitignored and never committed).
- All CRM API endpoints enforce server-side authentication and per-module RBAC checks.
