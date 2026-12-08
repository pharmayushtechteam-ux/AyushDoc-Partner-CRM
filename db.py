"""
SQLite Database, Migrations, Password Security, RBAC & Activity Logging
for AyushDoc+ Partner CRM — User Management Module.
"""

import base64
import hashlib
import hmac
import os
import secrets
import sqlite3
from datetime import datetime, timedelta, timezone

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DEFAULT_DB_PATH = os.environ.get("AYUSH_CRM_DB", os.path.join(BASE_DIR, "crm.db"))
SECRET_KEY_PATH = os.path.join(BASE_DIR, ".crm_secret_key")
ENV_FILE_PATH = os.path.join(BASE_DIR, ".env")


def _load_local_env_file(env_path: str | None = None) -> None:
    """Load simple KEY=VALUE pairs from a local .env file without overriding existing env vars."""
    path = env_path or ENV_FILE_PATH
    if not os.path.isfile(path):
        return
    try:
        with open(path, "r", encoding="utf-8") as f:
            for raw_line in f:
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                if line.startswith("export "):
                    line = line[7:].strip()
                key, value = line.split("=", 1)
                key = key.strip()
                value = value.strip()
                if not key:
                    continue
                if len(value) >= 2 and value[0] == value[-1] and value[0] in ('"', "'"):
                    value = value[1:-1]
                os.environ.setdefault(key, value)
    except OSError:
        pass


def _get_encryption_key() -> bytes:
    """Load or create a local 32-byte key for sealing stored API credentials."""
    env_key = os.environ.get("AYUSH_CRM_SECRET_KEY", "").strip()
    if env_key:
        return hashlib.sha256(env_key.encode("utf-8")).digest()
    if os.path.exists(SECRET_KEY_PATH):
        with open(SECRET_KEY_PATH, "rb") as f:
            raw = f.read().strip()
            if len(raw) >= 32:
                return hashlib.sha256(raw).digest()
    new_key = secrets.token_bytes(32)
    try:
        with open(SECRET_KEY_PATH, "wb") as f:
            f.write(new_key)
    except OSError:
        pass
    return hashlib.sha256(new_key).digest()


def seal_secret(plaintext: str) -> str:
    """Encrypt/authenticate a secret string before storing in SQLite (no plain-text storage)."""
    if not plaintext:
        return ""
    key = _get_encryption_key()
    nonce = secrets.token_bytes(16)
    data = plaintext.encode("utf-8")
    stream = bytearray()
    counter = 0
    while len(stream) < len(data):
        block = hashlib.sha256(key + nonce + counter.to_bytes(4, "big")).digest()
        stream.extend(block)
        counter += 1
    cipher = bytes(a ^ b for a, b in zip(data, stream[: len(data)]))
    mac = hmac.new(key, nonce + cipher, hashlib.sha256).digest()
    return "enc1:" + base64.urlsafe_b64encode(nonce + mac + cipher).decode("ascii")


def unseal_secret(sealed: str) -> str:
    """Decrypt and verify a sealed secret from SQLite."""
    if not sealed or not sealed.startswith("enc1:"):
        return ""
    try:
        raw = base64.urlsafe_b64decode(sealed[5:].encode("ascii"))
        nonce, mac, cipher = raw[:16], raw[16:48], raw[48:]
        key = _get_encryption_key()
        expected_mac = hmac.new(key, nonce + cipher, hashlib.sha256).digest()
        if not hmac.compare_digest(mac, expected_mac):
            return ""
        stream = bytearray()
        counter = 0
        while len(stream) < len(cipher):
            block = hashlib.sha256(key + nonce + counter.to_bytes(4, "big")).digest()
            stream.extend(block)
            counter += 1
        plain = bytes(a ^ b for a, b in zip(cipher, stream[: len(cipher)]))
        return plain.decode("utf-8")
    except Exception:
        return ""


def mask_secret(plaintext: str) -> str:
    if not plaintext:
        return ""
    if len(plaintext) <= 4:
        return "••••"
    return "••••••••" + plaintext[-4:]

PERMISSION_MODULES = [
    ("dashboard", "Dashboard"),
    ("partners", "Partners"),
    ("doctors", "Doctors"),
    ("clinics", "Clinics"),
    ("hospitals", "Hospitals"),
    ("leads", "Leads & Status"),
    ("leads_upload", "Leads Upload"),
    ("settlements", "Settlement Tracking"),
    ("leads_reports", "All Leads Reports"),
    ("followups", "Follow-ups"),
    ("campaigns", "WhatsApp Campaigns"),
    ("campaign_reports", "Campaign Reports"),
    ("automation", "Automation"),
    ("user_management", "User Management"),
    ("team_roles", "Team & Roles"),
    ("settings", "Settings"),
]

PERMISSION_ACTIONS = ["view", "create", "edit", "delete", "export", "assign"]

def _p(v=0, c=0, e=0, d=0, x=0, a=0):
    return {"view": v, "create": c, "edit": e, "delete": d, "export": x, "assign": a}

SYSTEM_ROLES = [
    {
        "name": "Super Admin",
        "slug": "super_admin",
        "description": "Complete CRM access: manage administrators, users, roles, permissions, and all settings.",
        "is_system": 1,
        "perms": {m: _p(1, 1, 1, 1, 1, 1) for m, _ in PERMISSION_MODULES},
    },
    {
        "name": "Admin",
        "slug": "admin",
        "description": "Manage authorized CRM users, partner records, leads, campaigns, and reports (cannot alter Super Admin).",
        "is_system": 1,
        "perms": {m: _p(1, 1, 1, 1, 1, 1) for m, _ in PERMISSION_MODULES},
    },
    {
        "name": "Manager",
        "slug": "manager",
        "description": "View team information, assign leads and tasks, monitor team performance, and view authorized reports.",
        "is_system": 1,
        "perms": {m: _p(1, 1, 1, 1, 1, 1) for m, _ in PERMISSION_MODULES},
    },
    {
        "name": "Sales Executive",
        "slug": "sales_executive",
        "description": "Manage assigned leads, update partner details within access, manage follow-ups, and track sales.",
        "is_system": 1,
        "perms": {m: _p(1, 1, 1, 1, 1, 1) for m, _ in PERMISSION_MODULES},
    },
    {
        "name": "Support Executive",
        "slug": "support_executive",
        "description": "Handle customer queries, manage authorized support records, and update support follow-ups.",
        "is_system": 1,
        "perms": {m: _p(1, 1, 1, 1, 1, 1) for m, _ in PERMISSION_MODULES},
    },
]


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def utc_future_iso(hours: int) -> str:
    return (datetime.now(timezone.utc) + timedelta(hours=hours)).strftime("%Y-%m-%dT%H:%M:%SZ")


def hash_password(password: str, salt: str | None = None) -> tuple[str, str]:
    """Hash password using scrypt with a 16-byte random salt. Never stores plain text."""
    if not salt:
        salt = secrets.token_hex(16)
    dk = hashlib.scrypt(
        password.encode("utf-8"),
        salt=salt.encode("utf-8"),
        n=16384,
        r=8,
        p=1,
        dklen=64,
    )
    return dk.hex(), salt


def verify_password(password: str, stored_hash: str, salt: str) -> bool:
    if not password or not stored_hash or not salt:
        return False
    computed, _ = hash_password(password, salt)
    return hmac.compare_digest(computed, stored_hash)


def hash_token(raw_token: str) -> str:
    return hashlib.sha256(raw_token.encode("utf-8")).hexdigest()


def generate_secure_token() -> tuple[str, str]:
    raw = secrets.token_urlsafe(32)
    return raw, hash_token(raw)


def get_connection(db_path: str | None = None) -> sqlite3.Connection:
    path = db_path or DEFAULT_DB_PATH
    conn = sqlite3.connect(path, timeout=15)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.execute("PRAGMA journal_mode = WAL;")
    return conn


def init_db(db_path: str | None = None) -> None:
    """Run idempotent schema migrations, seed system roles, and sync optional env Super Admin."""
    _load_local_env_file()
    conn = get_connection(db_path)
    try:
        with conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS schema_migrations (
                    version TEXT PRIMARY KEY,
                    applied_at TEXT NOT NULL
                )
                """
            )
            applied = {
                row["version"]
                for row in conn.execute("SELECT version FROM schema_migrations").fetchall()
            }

            if "001_user_management_core" not in applied:
                conn.executescript(
                    """
                    CREATE TABLE IF NOT EXISTS roles (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        name TEXT NOT NULL UNIQUE,
                        slug TEXT NOT NULL UNIQUE,
                        description TEXT DEFAULT '',
                        is_system INTEGER NOT NULL DEFAULT 0,
                        is_active INTEGER NOT NULL DEFAULT 1,
                        created_at TEXT NOT NULL,
                        updated_at TEXT NOT NULL
                    );

                    CREATE TABLE IF NOT EXISTS role_permissions (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        role_id INTEGER NOT NULL,
                        module TEXT NOT NULL,
                        can_view INTEGER NOT NULL DEFAULT 0,
                        can_create INTEGER NOT NULL DEFAULT 0,
                        can_edit INTEGER NOT NULL DEFAULT 0,
                        can_delete INTEGER NOT NULL DEFAULT 0,
                        can_export INTEGER NOT NULL DEFAULT 0,
                        can_assign INTEGER NOT NULL DEFAULT 0,
                        UNIQUE(role_id, module),
                        FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
                    );

                    CREATE TABLE IF NOT EXISTS departments (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        name TEXT NOT NULL UNIQUE,
                        code TEXT NOT NULL UNIQUE,
                        description TEXT DEFAULT '',
                        head_user_id INTEGER NULL,
                        created_at TEXT NOT NULL,
                        updated_at TEXT NOT NULL
                    );

                    CREATE TABLE IF NOT EXISTS teams (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        name TEXT NOT NULL UNIQUE,
                        department_id INTEGER NULL,
                        manager_user_id INTEGER NULL,
                        description TEXT DEFAULT '',
                        created_at TEXT NOT NULL,
                        updated_at TEXT NOT NULL,
                        FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
                    );

                    CREATE TABLE IF NOT EXISTS users (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        full_name TEXT NOT NULL,
                        email TEXT NOT NULL UNIQUE COLLATE NOCASE,
                        mobile TEXT DEFAULT '',
                        employee_id TEXT NOT NULL UNIQUE COLLATE NOCASE,
                        avatar_url TEXT DEFAULT '',
                        department_id INTEGER NULL,
                        designation TEXT DEFAULT '',
                        role_id INTEGER NOT NULL,
                        team_id INTEGER NULL,
                        reporting_manager_id INTEGER NULL,
                        status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Active', 'Inactive', 'Pending')),
                        password_hash TEXT DEFAULT '',
                        password_salt TEXT DEFAULT '',
                        invite_token_hash TEXT DEFAULT '',
                        invite_expires_at TEXT DEFAULT '',
                        reset_token_hash TEXT DEFAULT '',
                        reset_expires_at TEXT DEFAULT '',
                        created_at TEXT NOT NULL,
                        updated_at TEXT NOT NULL,
                        last_login_at TEXT DEFAULT '',
                        FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL,
                        FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT,
                        FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE SET NULL,
                        FOREIGN KEY (reporting_manager_id) REFERENCES users(id) ON DELETE SET NULL
                    );

                    CREATE TABLE IF NOT EXISTS sessions (
                        token_hash TEXT PRIMARY KEY,
                        user_id INTEGER NOT NULL,
                        ip_address TEXT DEFAULT '',
                        user_agent TEXT DEFAULT '',
                        created_at TEXT NOT NULL,
                        expires_at TEXT NOT NULL,
                        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
                    );

                    CREATE TABLE IF NOT EXISTS activity_logs (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        actor_user_id INTEGER NULL,
                        actor_name TEXT NOT NULL,
                        action TEXT NOT NULL,
                        module TEXT NOT NULL,
                        record_id TEXT DEFAULT '',
                        details TEXT DEFAULT '',
                        ip_address TEXT DEFAULT '',
                        created_at TEXT NOT NULL
                    );

                    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
                    CREATE INDEX IF NOT EXISTS idx_users_employee_id ON users(employee_id);
                    CREATE INDEX IF NOT EXISTS idx_users_role_id ON users(role_id);
                    CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);
                    CREATE INDEX IF NOT EXISTS idx_activity_created ON activity_logs(created_at DESC);
                    """
                )

                now = utc_now_iso()
                for role in SYSTEM_ROLES:
                    existing = conn.execute(
                        "SELECT id FROM roles WHERE slug = ? OR lower(name) = lower(?)",
                        (role["slug"], role["name"]),
                    ).fetchone()
                    if existing:
                        role_id = existing["id"]
                    else:
                        cur = conn.execute(
                            """
                            INSERT INTO roles (name, slug, description, is_system, is_active, created_at, updated_at)
                            VALUES (?, ?, ?, ?, 1, ?, ?)
                            """,
                            (role["name"], role["slug"], role["description"], role["is_system"], now, now),
                        )
                        role_id = cur.lastrowid

                    for mod_key, _ in PERMISSION_MODULES:
                        p = role["perms"].get(mod_key, {})
                        conn.execute(
                            """
                            INSERT OR IGNORE INTO role_permissions
                            (role_id, module, can_view, can_create, can_edit, can_delete, can_export, can_assign)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                            """,
                            (
                                role_id,
                                mod_key,
                                int(p.get("view", 0)),
                                int(p.get("create", 0)),
                                int(p.get("edit", 0)),
                                int(p.get("delete", 0)),
                                int(p.get("export", 0)),
                                int(p.get("assign", 0)),
                            ),
                        )

                conn.execute(
                    "INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)",
                    ("001_user_management_core", now),
                )

            if "002_system_state_and_crm_modules" not in applied:
                now2 = utc_now_iso()
                conn.execute(
                    """
                    CREATE TABLE IF NOT EXISTS system_settings (
                        key TEXT PRIMARY KEY,
                        value TEXT NOT NULL,
                        updated_at TEXT NOT NULL
                    )
                    """
                )
                # Ensure all 16 CRM sidebar modules exist in role_permissions for all system roles
                for role in SYSTEM_ROLES:
                    r_row = conn.execute("SELECT id FROM roles WHERE slug = ?", (role["slug"],)).fetchone()
                    if not r_row:
                        continue
                    rid = r_row["id"]
                    for mod_key, _ in PERMISSION_MODULES:
                        p = role["perms"].get(mod_key, {})
                        conn.execute(
                            """
                            INSERT OR IGNORE INTO role_permissions
                            (role_id, module, can_view, can_create, can_edit, can_delete, can_export, can_assign)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                            """,
                            (
                                rid,
                                mod_key,
                                int(p.get("view", 0)),
                                int(p.get("create", 0)),
                                int(p.get("edit", 0)),
                                int(p.get("delete", 0)),
                                int(p.get("export", 0)),
                                int(p.get("assign", 0)),
                            ),
                        )

                # Sync setup completion state if a Super Admin already exists
                sa_exists = count_active_super_admins(conn) > 0
                conn.execute(
                    """
                    INSERT OR IGNORE INTO system_settings (key, value, updated_at)
                    VALUES ('initial_setup_completed', ?, ?)
                    """,
                    ("true" if sa_exists else "false", now2),
                )
                conn.execute(
                    "INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)",
                    ("002_system_state_and_crm_modules", now2),
                )

            if "003_default_departments_and_teams" not in applied:
                now3 = utc_now_iso()
                default_depts = [
                    ("Partner Onboarding", "ONB", "Doctor, clinic, and hospital onboarding operations"),
                    ("Sales & Partnerships", "SLS", "Partner acquisition, field sales, and tie-ups"),
                    ("Partner Support", "SUP", "Post-onboarding partner support and issue resolution"),
                    ("Operations & Accounts", "OPS", "Settlement tracking, billing, and compliance"),
                    ("Marketing & Campaigns", "MKT", "WhatsApp campaigns, outreach, and lead generation"),
                ]
                for name, code, desc in default_depts:
                    conn.execute(
                        """
                        INSERT OR IGNORE INTO departments (name, code, description, created_at, updated_at)
                        VALUES (?, ?, ?, ?, ?)
                        """,
                        (name, code, desc, now3, now3),
                    )

                dept_map = {
                    row["code"]: row["id"]
                    for row in conn.execute("SELECT id, code FROM departments").fetchall()
                }
                default_teams = [
                    ("South Zone Team", dept_map.get("SLS"), "Trivandrum, Kollam, and Pathanamthitta territory"),
                    ("Central Zone Team", dept_map.get("ONB"), "Kochi, Thrissur, Kottayam, and Alappuzha territory"),
                    ("North Zone Team", dept_map.get("SLS"), "Kozhikode, Malappuram, Kannur, Wayanad, and Kasaragod territory"),
                    ("Clinic & Hospital Support", dept_map.get("SUP"), "Dedicated support desk for onboarded clinics and hospitals"),
                    ("Settlement & Finance Team", dept_map.get("OPS"), "Partner payouts, UTR verification, and settlement reconciliation"),
                ]
                for t_name, d_id, t_desc in default_teams:
                    conn.execute(
                        """
                        INSERT OR IGNORE INTO teams (name, department_id, description, created_at, updated_at)
                        VALUES (?, ?, ?, ?, ?)
                        """,
                        (t_name, d_id, t_desc, now3, now3),
                    )

                conn.execute(
                    "INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)",
                    ("003_default_departments_and_teams", now3),
                )

            if "004_crm_waba_settings" not in applied:
                now4 = utc_now_iso()
                conn.executescript(
                    """
                    CREATE TABLE IF NOT EXISTS waba_settings (
                        id INTEGER PRIMARY KEY CHECK (id = 1),
                        org_name TEXT NOT NULL DEFAULT 'AyushDoc+ Partner CRM',
                        org_email TEXT DEFAULT '',
                        org_phone TEXT DEFAULT '',
                        org_timezone TEXT DEFAULT 'Asia/Kolkata',
                        org_address TEXT DEFAULT '',
                        waba_id TEXT DEFAULT '',
                        phone_number_id TEXT DEFAULT '',
                        display_phone TEXT DEFAULT '',
                        api_version TEXT NOT NULL DEFAULT 'v21.0',
                        access_token_sealed TEXT DEFAULT '',
                        access_token_hint TEXT DEFAULT '',
                        webhook_url TEXT DEFAULT '',
                        webhook_verify_token_hash TEXT DEFAULT '',
                        webhook_verify_token_sealed TEXT DEFAULT '',
                        webhook_secret_sealed TEXT DEFAULT '',
                        webhook_verified INTEGER NOT NULL DEFAULT 0,
                        webhook_last_verified_at TEXT DEFAULT '',
                        connection_status TEXT NOT NULL DEFAULT 'Disconnected' CHECK (connection_status IN ('Connected', 'Disconnected', 'Error')),
                        connection_message TEXT DEFAULT 'Not configured yet. Enter your Phone Number ID and Access Token, then click Test Connection.',
                        verified_business_name TEXT DEFAULT '',
                        last_checked_at TEXT DEFAULT '',
                        updated_at TEXT NOT NULL
                    );

                    CREATE TABLE IF NOT EXISTS waba_templates (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        name TEXT NOT NULL UNIQUE COLLATE NOCASE,
                        category TEXT NOT NULL DEFAULT 'UTILITY' CHECK (category IN ('MARKETING', 'UTILITY', 'AUTHENTICATION')),
                        language TEXT NOT NULL DEFAULT 'en',
                        header_text TEXT DEFAULT '',
                        body TEXT NOT NULL,
                        footer_text TEXT DEFAULT '',
                        status TEXT NOT NULL DEFAULT 'Draft' CHECK (status IN ('Draft', 'Approved', 'Paused')),
                        created_at TEXT NOT NULL,
                        updated_at TEXT NOT NULL
                    );
                    """
                )
                conn.execute(
                    "INSERT OR IGNORE INTO waba_settings (id, org_name, updated_at) VALUES (1, 'AyushDoc+ Partner CRM', ?)",
                    (now4,),
                )
                conn.execute(
                    "INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)",
                    ("004_crm_waba_settings", now4),
                )

        # Migration 005: Webhook Verification, Signature Security, Deduplication & Event Processing
        m005 = conn.execute(
            "SELECT 1 FROM schema_migrations WHERE version = '005_webhook_processing_and_events'"
        ).fetchone()
        if not m005:
            now5 = utc_now_iso()
            with conn:
                conn.executescript(
                    """
                    -- Idempotency table: tracks processed event IDs (wamids or hash keys)
                    CREATE TABLE IF NOT EXISTS waba_processed_events (
                        event_id TEXT PRIMARY KEY,
                        event_type TEXT NOT NULL,
                        sender_or_target TEXT DEFAULT '',
                        received_at TEXT NOT NULL,
                        status TEXT NOT NULL DEFAULT 'processed'
                    );

                    -- Webhook raw & parsed event audit log
                    CREATE TABLE IF NOT EXISTS waba_webhook_events (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        event_id TEXT,
                        event_type TEXT NOT NULL,
                        sender TEXT DEFAULT '',
                        recipient TEXT DEFAULT '',
                        message_body TEXT DEFAULT '',
                        delivery_status TEXT DEFAULT '',
                        signature_valid INTEGER DEFAULT 1,
                        is_duplicate INTEGER DEFAULT 0,
                        raw_payload TEXT DEFAULT '',
                        created_at TEXT NOT NULL
                    );

                    -- Inbound WhatsApp messages from doctors/leads
                    CREATE TABLE IF NOT EXISTS waba_inbound_messages (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        wamid TEXT UNIQUE,
                        sender_phone TEXT NOT NULL,
                        sender_name TEXT DEFAULT '',
                        message_type TEXT DEFAULT 'text',
                        message_body TEXT DEFAULT '',
                        matched_lead_id INTEGER,
                        matched_lead_name TEXT DEFAULT '',
                        lead_status_updated_to TEXT DEFAULT '',
                        created_at TEXT NOT NULL
                    );

                    -- Server-side CRM Leads table
                    CREATE TABLE IF NOT EXISTS crm_leads (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        name TEXT NOT NULL,
                        type TEXT NOT NULL DEFAULT 'Doctors',
                        specialty TEXT DEFAULT '',
                        city TEXT DEFAULT '',
                        phone TEXT NOT NULL UNIQUE,
                        status TEXT NOT NULL DEFAULT 'New Lead',
                        badge TEXT DEFAULT 'badge-newlead',
                        lead_source TEXT DEFAULT 'WhatsApp Inbound',
                        followup TEXT DEFAULT 'Pending Review',
                        notes TEXT DEFAULT '',
                        last_message_at TEXT DEFAULT '',
                        created_at TEXT NOT NULL,
                        updated_at TEXT NOT NULL
                    );
                    """
                )
                # Add telemetry columns to waba_settings if missing
                cur = conn.cursor()
                cur.execute("PRAGMA table_info(waba_settings)")
                existing_cols = {row[1] for row in cur.fetchall()}
                for col_name, col_type in [
                    ("webhook_events_count", "INTEGER DEFAULT 0"),
                    ("webhook_messages_count", "INTEGER DEFAULT 0"),
                    ("webhook_statuses_count", "INTEGER DEFAULT 0"),
                    ("webhook_duplicates_count", "INTEGER DEFAULT 0"),
                    ("last_webhook_event_at", "TEXT DEFAULT ''"),
                    ("last_webhook_event_type", "TEXT DEFAULT ''"),
                    ("last_webhook_event_sender", "TEXT DEFAULT ''"),
                ]:
                    if col_name not in existing_cols:
                        conn.execute(f"ALTER TABLE waba_settings ADD COLUMN {col_name} {col_type}")

                # Start fresh with 0 dummy leads by default
                conn.execute(
                    "INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)",
                    ("005_webhook_processing_and_events", now5),
                )

        # Migration 006: Per-Salesperson Lead Ownership & Assignment Isolation
        m006 = conn.execute(
            "SELECT 1 FROM schema_migrations WHERE version = '006_lead_assignment_isolation'"
        ).fetchone()
        if not m006:
            now6 = utc_now_iso()
            with conn:
                cur = conn.cursor()
                cur.execute("PRAGMA table_info(crm_leads)")
                existing_lead_cols = {row[1] for row in cur.fetchall()}
                for col_name, col_type in [
                    ("email", "TEXT DEFAULT ''"),
                    ("assigned_user_id", "INTEGER"),
                    ("assigned_to", "TEXT DEFAULT ''"),
                    ("upload_batch", "TEXT DEFAULT ''"),
                    ("deal_value", "REAL DEFAULT 25000"),
                    ("paid_amount", "REAL DEFAULT 0"),
                    ("commission_pct", "REAL DEFAULT 12"),
                    ("settlement_json", "TEXT DEFAULT '{}'"),
                    ("status_history_json", "TEXT DEFAULT '[]'"),
                    ("created_date", "TEXT DEFAULT ''"),
                ]:
                    if col_name not in existing_lead_cols:
                        conn.execute(f"ALTER TABLE crm_leads ADD COLUMN {col_name} {col_type}")

                conn.execute("CREATE INDEX IF NOT EXISTS idx_crm_leads_assigned_user ON crm_leads(assigned_user_id)")
                conn.execute(
                    """
                    CREATE TABLE IF NOT EXISTS crm_upload_history (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        date_label TEXT NOT NULL,
                        file_name TEXT NOT NULL,
                        source TEXT NOT NULL DEFAULT 'CSV Upload',
                        assigned_user_id INTEGER,
                        assigned_to TEXT DEFAULT '',
                        imported INTEGER NOT NULL DEFAULT 0,
                        skipped INTEGER NOT NULL DEFAULT 0,
                        uploaded_by_user_id INTEGER,
                        created_at TEXT NOT NULL
                    )
                    """
                )
                conn.execute(
                    "INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)",
                    ("006_lead_assignment_isolation", now6),
                )

        # Migration 007: Per-Salesperson Campaign & Reports Isolation
        m007 = conn.execute(
            "SELECT 1 FROM schema_migrations WHERE version = '007_per_user_campaigns'"
        ).fetchone()
        if not m007:
            now7 = utc_now_iso()
            with conn:
                conn.execute(
                    """
                    CREATE TABLE IF NOT EXISTS crm_campaigns (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        owner_user_id INTEGER,
                        owner_name TEXT DEFAULT '',
                        title TEXT NOT NULL,
                        segment TEXT NOT NULL DEFAULT 'Doctors',
                        date_label TEXT NOT NULL,
                        status TEXT NOT NULL DEFAULT 'Completed',
                        sent INTEGER NOT NULL DEFAULT 0,
                        delivered INTEGER NOT NULL DEFAULT 0,
                        read_count INTEGER NOT NULL DEFAULT 0,
                        replied INTEGER NOT NULL DEFAULT 0,
                        template_text TEXT DEFAULT '',
                        created_at TEXT NOT NULL
                    )
                    """
                )
                conn.execute("CREATE INDEX IF NOT EXISTS idx_crm_campaigns_owner ON crm_campaigns(owner_user_id)")
                conn.execute(
                    "INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)",
                    ("007_per_user_campaigns", now7),
                )

        # Migration 008: WhatsApp Website Enquiries Fields & Indexing
        m008 = conn.execute(
            "SELECT 1 FROM schema_migrations WHERE version = '008_whatsapp_enquiries_fields'"
        ).fetchone()
        if not m008:
            now8 = utc_now_iso()
            with conn:
                cur = conn.cursor()
                cur.execute("PRAGMA table_info(waba_inbound_messages)")
                existing_inb_cols = {row[1] for row in cur.fetchall()}
                for col_name, col_type in [
                    ("source", "TEXT DEFAULT 'WhatsApp Business'"),
                    ("partner_type", "TEXT DEFAULT 'Doctors'"),
                    ("email", "TEXT DEFAULT ''"),
                    ("enquiry_status", "TEXT DEFAULT 'New'"),
                    ("assigned_user_id", "INTEGER"),
                    ("assigned_to_name", "TEXT DEFAULT ''"),
                    ("whatsapp_number", "TEXT DEFAULT ''"),
                ]:
                    if col_name not in existing_inb_cols:
                        conn.execute(f"ALTER TABLE waba_inbound_messages ADD COLUMN {col_name} {col_type}")
                conn.execute("CREATE INDEX IF NOT EXISTS idx_waba_inbound_created ON waba_inbound_messages(created_at DESC)")
                conn.execute("CREATE INDEX IF NOT EXISTS idx_waba_inbound_status ON waba_inbound_messages(enquiry_status)")
                conn.execute(
                    "INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)",
                    ("008_whatsapp_enquiries_fields", now8),
                )

        # Seed default WABA message templates if waba_templates is empty
        with conn:
            tpl_cnt = conn.execute("SELECT COUNT(*) AS c FROM waba_templates").fetchone()
            if tpl_cnt and tpl_cnt["c"] == 0:
                now_tpl = utc_now_iso()
                default_templates = [
                    (
                        "doctor_onboarding_welcome",
                        "MARKETING",
                        "en",
                        "AyushDoc+ Partner Network",
                        "Namaste Dr. {{1}}, welcome to AyushDoc+! Your profile has been activated on our partner portal. You can now manage digital appointments, verified e-prescriptions, and seamless patient referrals directly. Reply HELP if you need assistance from our onboarding team.",
                        "AyushDoc+ Onboarding Desk",
                        "Approved",
                    ),
                    (
                        "clinic_partnership_outreach",
                        "MARKETING",
                        "en",
                        "Grow Your Clinic with AyushDoc+",
                        "Greetings from AyushDoc+! We would love to partner with {{1}} in {{2}} to list your Panchakarma & AYUSH wellness services. Join over 250+ partnered clinics in Kerala and boost your patient bookings. Reply YES to connect with our partnerships manager.",
                        "AyushDoc+ Partnerships",
                        "Approved",
                    ),
                    (
                        "hospital_collaboration_drive",
                        "MARKETING",
                        "en",
                        "Hospital Integration Program",
                        "Dear Management of {{1}}, AyushDoc+ is expanding its multi-specialty AYUSH hospital network. We facilitate IPD/OPD patient referrals and cashless insurance claim processing. Reply DEMO to schedule an institutional presentation.",
                        "AyushDoc+ Institutional Network",
                        "Approved",
                    ),
                    (
                        "meeting_followup_reminder",
                        "UTILITY",
                        "en",
                        "Upcoming Meeting Reminder",
                        "Namaste {{1}}, this is a friendly reminder for our scheduled meeting regarding your AyushDoc+ partnership on {{2}}. Our executive {{3}} will connect with you. Please reply RESCHEDULE if you wish to adjust the timing.",
                        "AyushDoc+ Operations",
                        "Approved",
                    ),
                    (
                        "settlement_payment_receipt",
                        "UTILITY",
                        "en",
                        "Settlement Advice",
                        "Dear {{1}}, your AyushDoc+ partnership settlement of {{2}} has been successfully processed. Reference UTR: {{3}}. Thank you for your continued partnership with AyushDoc+!",
                        "AyushDoc+ Finance Desk",
                        "Approved",
                    ),
                    (
                        "quick_whatsapp_share",
                        "UTILITY",
                        "en",
                        "Official Onboarding Contact",
                        "Namaste {{1}}, greetings from AyushDoc+! You can reach our dedicated onboarding desk directly on WhatsApp at {{2}} for quick verification, document submission, and portal access.",
                        "AyushDoc+ Partner Support",
                        "Approved",
                    ),
                ]
                for name, cat, lang, hdr, bdy, ftr, st in default_templates:
                    conn.execute(
                        """
                        INSERT OR IGNORE INTO waba_templates (name, category, language, header_text, body, footer_text, status, created_at, updated_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (name, cat, lang, hdr, bdy, ftr, st, now_tpl, now_tpl),
                    )

            sync_env_super_admin(conn)
    finally:
        conn.close()


def sync_env_super_admin(conn: sqlite3.Connection) -> None:
    """
    Optionally bootstrap or update a Super Admin account from environment variables
    (ADMIN_EMAIL and ADMIN_PASSWORD, plus optional ADMIN_NAME / ADMIN_MOBILE / ADMIN_EMPLOYEE_ID).
    Safe & idempotent: does nothing if env vars are unset or already match.
    """
    admin_email = (os.environ.get("ADMIN_EMAIL") or "").strip().lower()
    admin_password = os.environ.get("ADMIN_PASSWORD") or ""
    if not admin_email or not admin_password:
        return
    if len(admin_password) < 8:
        print("Warning: ADMIN_PASSWORD must be at least 8 characters long; skipping env Super Admin sync.")
        return

    role_row = conn.execute("SELECT id FROM roles WHERE slug = 'super_admin'").fetchone()
    if not role_row:
        return
    super_admin_role_id = int(role_row["id"])
    now = utc_now_iso()

    existing = conn.execute(
        "SELECT id, full_name, email, role_id, status, password_hash, password_salt FROM users WHERE lower(email) = ?",
        (admin_email,),
    ).fetchone()

    if existing:
        pw_matches = verify_password(admin_password, existing["password_hash"], existing["password_salt"])
        if pw_matches and existing["status"] == "Active" and int(existing["role_id"]) == super_admin_role_id:
            if not is_initial_setup_completed(conn):
                mark_initial_setup_completed(conn, int(existing["id"]))
            return

        pw_hash, pw_salt = hash_password(admin_password)
        conn.execute(
            """
            UPDATE users
            SET role_id = ?, status = 'Active', password_hash = ?, password_salt = ?,
                reset_token_hash = '', reset_expires_at = '', updated_at = ?
            WHERE id = ?
            """,
            (super_admin_role_id, pw_hash, pw_salt, now, existing["id"]),
        )
        conn.execute("DELETE FROM sessions WHERE user_id = ?", (existing["id"],))
        mark_initial_setup_completed(conn, int(existing["id"]))
        log_activity(
            conn,
            int(existing["id"]),
            existing["full_name"],
            "ADMIN_ENV_SYNC",
            "auth",
            str(existing["id"]),
            f"Super Admin credentials synced from environment for {existing['email']}",
            "127.0.0.1",
        )
        return

    admin_name = (os.environ.get("ADMIN_NAME") or "Super Admin").strip() or "Super Admin"
    admin_mobile = (os.environ.get("ADMIN_MOBILE") or "").strip()
    emp_id = (os.environ.get("ADMIN_EMPLOYEE_ID") or "ADMIN-001").strip() or "ADMIN-001"
    if conn.execute("SELECT 1 FROM users WHERE lower(employee_id) = lower(?)", (emp_id,)).fetchone():
        emp_id = f"ADMIN-{secrets.token_hex(3).upper()}"

    pw_hash, pw_salt = hash_password(admin_password)
    cur = conn.execute(
        """
        INSERT INTO users (
            full_name, email, mobile, employee_id, designation, role_id,
            status, password_hash, password_salt, created_at, updated_at
        )
        VALUES (?, ?, ?, ?, 'System Super Administrator', ?, 'Active', ?, ?, ?, ?)
        """,
        (admin_name, admin_email, admin_mobile, emp_id, super_admin_role_id, pw_hash, pw_salt, now, now),
    )
    new_user_id = int(cur.lastrowid)
    mark_initial_setup_completed(conn, new_user_id)
    log_activity(
        conn,
        new_user_id,
        admin_name,
        "ADMIN_ENV_BOOTSTRAP",
        "auth",
        str(new_user_id),
        f"Super Admin bootstrapped from environment for {admin_email}",
        "127.0.0.1",
    )


def is_initial_setup_completed(conn: sqlite3.Connection) -> bool:
    """Backend source of truth: True if setup flag is completed OR any Super Admin exists."""
    flag = conn.execute(
        "SELECT value FROM system_settings WHERE key = 'initial_setup_completed'"
    ).fetchone()
    if flag and str(flag["value"]).lower() == "true":
        return True
    sa_row = conn.execute(
        """
        SELECT COUNT(*) AS cnt FROM users u
        JOIN roles r ON r.id = u.role_id
        WHERE r.slug = 'super_admin'
        """
    ).fetchone()
    return bool(sa_row and int(sa_row["cnt"]) > 0)


def mark_initial_setup_completed(conn: sqlite3.Connection, super_admin_id: int) -> None:
    now = utc_now_iso()
    for k, v in (
        ("initial_setup_completed", "true"),
        ("initial_setup_completed_at", now),
        ("initial_super_admin_id", str(super_admin_id)),
    ):
        conn.execute(
            """
            INSERT INTO system_settings (key, value, updated_at)
            VALUES (?, ?, ?)
            ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
            """,
            (k, v, now),
        )


def get_role_permissions_map(conn: sqlite3.Connection, role_id: int) -> dict:
    rows = conn.execute(
        """
        SELECT module, can_view, can_create, can_edit, can_delete, can_export, can_assign
        FROM role_permissions WHERE role_id = ?
        """,
        (role_id,),
    ).fetchall()
    result = {
        mod_key: {a: False for a in PERMISSION_ACTIONS}
        for mod_key, _ in PERMISSION_MODULES
    }
    for r in rows:
        mod = r["module"]
        if mod in result:
            result[mod] = {
                "view": bool(r["can_view"]),
                "create": bool(r["can_create"]),
                "edit": bool(r["can_edit"]),
                "delete": bool(r["can_delete"]),
                "export": bool(r["can_export"]),
                "assign": bool(r["can_assign"]),
            }
    return result


def log_activity(
    conn: sqlite3.Connection,
    actor_user_id: int | None,
    actor_name: str,
    action: str,
    module: str,
    record_id: str = "",
    details: str = "",
    ip_address: str = "",
) -> None:
    conn.execute(
        """
        INSERT INTO activity_logs (actor_user_id, actor_name, action, module, record_id, details, ip_address, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            actor_user_id,
            actor_name or "System",
            action,
            module,
            str(record_id or ""),
            details or "",
            ip_address or "",
            utc_now_iso(),
        ),
    )


def count_active_super_admins(conn: sqlite3.Connection, exclude_user_id: int | None = None) -> int:
    if exclude_user_id is not None:
        row = conn.execute(
            """
            SELECT COUNT(*) AS cnt
            FROM users u
            JOIN roles r ON r.id = u.role_id
            WHERE r.slug = 'super_admin' AND u.status = 'Active' AND u.id != ?
            """,
            (exclude_user_id,),
        ).fetchone()
    else:
        row = conn.execute(
            """
            SELECT COUNT(*) AS cnt
            FROM users u
            JOIN roles r ON r.id = u.role_id
            WHERE r.slug = 'super_admin' AND u.status = 'Active'
            """
        ).fetchone()
    return int(row["cnt"]) if row else 0


def serialize_user_row(row: sqlite3.Row) -> dict:
    """Safe user serializer — NEVER exposes password_hash, salt, or token hashes."""
    return {
        "id": row["id"],
        "full_name": row["full_name"],
        "email": row["email"],
        "mobile": row["mobile"] or "",
        "employee_id": row["employee_id"],
        "avatar_url": row["avatar_url"] or "",
        "department_id": row["department_id"],
        "department_name": row["department_name"] or "",
        "designation": row["designation"] or "",
        "role_id": row["role_id"],
        "role_name": row["role_name"] or "",
        "role_slug": row["role_slug"] or "",
        "team_id": row["team_id"],
        "team_name": row["team_name"] or "",
        "reporting_manager_id": row["reporting_manager_id"],
        "reporting_manager_name": row["reporting_manager_name"] or "",
        "status": row["status"],
        "created_at": row["created_at"],
        "updated_at": row["updated_at"],
        "last_login_at": row["last_login_at"] or "",
    }


# ---------------- WEBHOOK PROCESSING, IDEMPOTENCY & TELEMETRY HELPERS ----------------

def clean_phone_number(raw: str) -> str:
    """Normalize phone string into pure digits with standard length for matching."""
    s = "".join(ch for ch in str(raw or "") if ch.isdigit())
    if len(s) > 10 and s.startswith("91"):
        s = s[2:]
    return s


def find_lead_by_phone(conn: sqlite3.Connection, phone: str):
    """Locate CRM lead by exact or normalized phone match."""
    cleaned = clean_phone_number(phone)
    if not cleaned:
        return None
    rows = conn.execute("SELECT * FROM crm_leads").fetchall()
    for r in rows:
        lead_cleaned = clean_phone_number(r["phone"])
        if lead_cleaned and (lead_cleaned == cleaned or cleaned.endswith(lead_cleaned) or lead_cleaned.endswith(cleaned)):
            return r
    return None


def is_duplicate_webhook_event(conn: sqlite3.Connection, event_id: str) -> bool:
    """Check idempotency table: returns True if event_id has already been processed."""
    if not event_id:
        return False
    row = conn.execute(
        "SELECT 1 FROM waba_processed_events WHERE event_id = ?",
        (event_id,),
    ).fetchone()
    return bool(row)


def record_processed_event(
    conn: sqlite3.Connection,
    event_id: str,
    event_type: str,
    sender_or_target: str = "",
    status: str = "processed",
) -> None:
    """Record event_id in idempotency table to prevent future duplicate processing."""
    if not event_id:
        return
    now = utc_now_iso()
    conn.execute(
        """
        INSERT OR IGNORE INTO waba_processed_events (event_id, event_type, sender_or_target, received_at, status)
        VALUES (?, ?, ?, ?, ?)
        """,
        (event_id, event_type, sender_or_target or "", now, status),
    )


def record_webhook_event(
    conn: sqlite3.Connection,
    event_id: str,
    event_type: str,
    sender: str = "",
    recipient: str = "",
    message_body: str = "",
    delivery_status: str = "",
    signature_valid: int = 1,
    is_duplicate: int = 0,
    raw_payload: str = "",
) -> int:
    """Record raw/parsed webhook event for audit trail, telemetry, and live UI log."""
    now = utc_now_iso()
    cur = conn.execute(
        """
        INSERT INTO waba_webhook_events
            (event_id, event_type, sender, recipient, message_body, delivery_status, signature_valid, is_duplicate, raw_payload, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            event_id or "",
            event_type or "unknown",
            sender or "",
            recipient or "",
            message_body or "",
            delivery_status or "",
            1 if signature_valid else 0,
            1 if is_duplicate else 0,
            raw_payload or "",
            now,
        ),
    )
    return cur.lastrowid or 0


def process_inbound_whatsapp_message(
    conn: sqlite3.Connection,
    wamid: str,
    sender_phone: str,
    sender_name: str,
    message_type: str,
    message_body: str,
    source: str = "WhatsApp Business",
    partner_type: str = "",
    email: str = "",
    whatsapp_number: str = "",
) -> dict:
    """
    Process inbound WhatsApp message / website WhatsApp enquiry:
    1. Match sender phone to existing CRM lead (or auto-create prospective lead).
    2. Auto-detect partner category (Doctors / Clinics / Hospitals) when not explicitly given.
    3. Auto-promote lead status based on enquiry intent.
    4. Save enquiry in waba_inbound_messages so it automatically appears in the WhatsApp Enquiries table.
    """
    now = utc_now_iso()
    matched = find_lead_by_phone(conn, sender_phone)
    lead_id = None
    lead_name = ""
    status_updated_to = ""
    assigned_user_id = None
    assigned_to_name = ""

    body_lower = (message_body or "").lower()
    inferred_type = (partner_type or "").strip()
    if inferred_type not in ("Doctors", "Clinics", "Hospitals"):
        if "hospital" in body_lower or "ipd" in body_lower:
            inferred_type = "Hospitals"
        elif "clinic" in body_lower or "panchakarma" in body_lower:
            inferred_type = "Clinics"
        else:
            inferred_type = "Doctors"

    if matched:
        lead_id = matched["id"]
        lead_name = matched["name"]
        inferred_type = matched["type"] or inferred_type
        assigned_user_id = matched["assigned_user_id"] if "assigned_user_id" in matched.keys() else None
        assigned_to_name = (matched["assigned_to"] or "") if "assigned_to" in matched.keys() else ""
        curr_status = matched["status"]
        new_status = curr_status

        if curr_status in ("New Lead", "Contacted"):
            new_status = "Interested"
        if any(w in body_lower for w in ("demo", "meeting", "call", "schedule", "appointment", "walkthrough")):
            new_status = "Meeting"
        elif any(w in body_lower for w in ("onboard", "sign up", "register", "join")):
            new_status = "Interested"

        status_updated_to = new_status
        badge = "badge-meeting" if new_status == "Meeting" else "badge-interested" if new_status == "Interested" else matched["badge"]

        note_entry = f"[{now[:16].replace('T', ' ')}] {source} enquiry: \"{message_body}\""
        existing_notes = (matched["notes"] or "").strip()
        updated_notes = (existing_notes + "\n" + note_entry).strip() if existing_notes else note_entry

        conn.execute(
            """
            UPDATE crm_leads
            SET status = ?, badge = ?, notes = ?, last_message_at = ?, updated_at = ?
            WHERE id = ?
            """,
            (new_status, badge, updated_notes, now, now, lead_id),
        )
    else:
        lead_name = sender_name.strip() or f"WhatsApp Lead (+{clean_phone_number(sender_phone)})"
        new_status = "Interested" if any(w in body_lower for w in ("yes", "demo", "join", "hi", "hello", "enquir", "inquir")) else "New Lead"
        badge = "badge-interested" if new_status == "Interested" else "badge-newlead"
        status_updated_to = new_status
        cur = conn.execute(
            """
            INSERT INTO crm_leads
                (name, email, type, specialty, city, phone, status, badge, lead_source, followup, notes, last_message_at, created_date, created_at, updated_at)
            VALUES (?, ?, ?, 'Ayurveda / AYUSH', 'Website / WhatsApp', ?, ?, ?, ?, 'Review Enquiry', ?, ?, ?, ?, ?)
            """,
            (lead_name, (email or "").strip(), inferred_type, sender_phone, new_status, badge, source, f"Initial enquiry: {message_body}", now, now[:10], now, now),
        )
        lead_id = cur.lastrowid

    # Deduplicate: if an enquiry already exists for the same phone (last 10 digits) or same (name + email), update it instead of creating a duplicate row
    clean_p = clean_phone_number(sender_phone)
    phone_suffix = clean_p[-10:] if len(clean_p) >= 10 else clean_p
    existing_enq = None
    if phone_suffix:
        existing_enq = conn.execute(
            """
            SELECT id FROM waba_inbound_messages
            WHERE replace(replace(replace(replace(replace(COALESCE(sender_phone, ''), ' ', ''), '-', ''), '+', ''), '(', ''), ')', '') LIKE ?
            ORDER BY id DESC LIMIT 1
            """,
            (f"%{phone_suffix}",),
        ).fetchone()
    if not existing_enq and (sender_name or "").strip() and (email or "").strip():
        existing_enq = conn.execute(
            """
            SELECT id FROM waba_inbound_messages
            WHERE lower(trim(COALESCE(sender_name, ''))) = lower(trim(?))
              AND lower(trim(COALESCE(email, ''))) = lower(trim(?))
            ORDER BY id DESC LIMIT 1
            """,
            (sender_name, email),
        ).fetchone()

    if existing_enq:
        enquiry_id = existing_enq["id"]
        conn.execute(
            """
            UPDATE waba_inbound_messages
            SET sender_phone = ?, sender_name = ?, message_type = ?, message_body = ?,
                matched_lead_id = ?, matched_lead_name = ?, lead_status_updated_to = ?,
                source = ?, partner_type = ?, email = COALESCE(NULLIF(?, ''), email),
                assigned_user_id = COALESCE(?, assigned_user_id),
                assigned_to_name = COALESCE(NULLIF(?, ''), assigned_to_name),
                whatsapp_number = COALESCE(NULLIF(?, ''), whatsapp_number),
                created_at = ?
            WHERE id = ?
            """,
            (
                sender_phone,
                sender_name or lead_name,
                message_type or "text",
                message_body or "",
                lead_id,
                lead_name,
                status_updated_to,
                source or "WhatsApp Business",
                inferred_type,
                (email or "").strip(),
                assigned_user_id,
                assigned_to_name,
                (whatsapp_number or "").strip(),
                now,
                enquiry_id,
            ),
        )
    else:
        cur_enq = conn.execute(
            """
            INSERT OR IGNORE INTO waba_inbound_messages
                (wamid, sender_phone, sender_name, message_type, message_body, matched_lead_id, matched_lead_name,
                 lead_status_updated_to, source, partner_type, email, enquiry_status, assigned_user_id, assigned_to_name, whatsapp_number, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', ?, ?, ?, ?)
            """,
            (
                wamid,
                sender_phone,
                sender_name or lead_name,
                message_type or "text",
                message_body or "",
                lead_id,
                lead_name,
                status_updated_to,
                source or "WhatsApp Business",
                inferred_type,
                (email or "").strip(),
                assigned_user_id,
                assigned_to_name,
                (whatsapp_number or "").strip(),
                now,
            ),
        )
        enquiry_id = cur_enq.lastrowid

    # Update telemetry in waba_settings
    conn.execute(
        """
        UPDATE waba_settings
        SET webhook_events_count = COALESCE(webhook_events_count, 0) + 1,
            webhook_messages_count = COALESCE(webhook_messages_count, 0) + 1,
            last_webhook_event_at = ?,
            last_webhook_event_type = 'message',
            last_webhook_event_sender = ?,
            updated_at = ?
        WHERE id = 1
        """,
        (now, sender_phone, now),
    )

    return {
        "enquiry_id": enquiry_id,
        "matched_lead_id": lead_id,
        "matched_lead_name": lead_name,
        "partner_type": inferred_type,
        "status_updated_to": status_updated_to,
    }


def process_whatsapp_delivery_status(
    conn: sqlite3.Connection,
    wamid: str,
    recipient_phone: str,
    status: str,
    timestamp: str,
    error_details: str = "",
) -> dict:
    """Process message delivery receipt (sent, delivered, read, failed)."""
    now = utc_now_iso()
    # Update telemetry in waba_settings
    conn.execute(
        """
        UPDATE waba_settings
        SET webhook_events_count = COALESCE(webhook_events_count, 0) + 1,
            webhook_statuses_count = COALESCE(webhook_statuses_count, 0) + 1,
            last_webhook_event_at = ?,
            last_webhook_event_type = ?,
            last_webhook_event_sender = ?,
            updated_at = ?
        WHERE id = 1
        """,
        (now, f"status:{status}", recipient_phone or "", now),
    )
    return {
        "wamid": wamid,
        "recipient": recipient_phone,
        "status": status,
        "error": error_details,
    }


def get_recent_webhook_events(conn: sqlite3.Connection, limit: int = 15) -> list[dict]:
    """Retrieve the most recent webhook events for the Settings live event monitor."""
    rows = conn.execute(
        """
        SELECT id, event_id, event_type, sender, recipient, message_body, delivery_status, signature_valid, is_duplicate, created_at
        FROM waba_webhook_events
        ORDER BY id DESC
        LIMIT ?
        """,
        (limit,),
    ).fetchall()
    return [dict(r) for r in rows]


def get_webhook_telemetry(conn: sqlite3.Connection) -> dict:
    """Retrieve real-time webhook health metrics, verification state, and counter summary."""
    row = conn.execute(
        """
        SELECT webhook_verified, webhook_last_verified_at, webhook_secret_sealed,
               webhook_events_count, webhook_messages_count, webhook_statuses_count, webhook_duplicates_count,
               last_webhook_event_at, last_webhook_event_type, last_webhook_event_sender
        FROM waba_settings WHERE id = 1
        """
    ).fetchone()
    if not row:
        return {}
    return {
        "webhook_verified": bool(row["webhook_verified"]),
        "webhook_last_verified_at": row["webhook_last_verified_at"] or "",
        "has_webhook_secret": bool(row["webhook_secret_sealed"]),
        "events_count": int(row["webhook_events_count"] or 0),
        "messages_count": int(row["webhook_messages_count"] or 0),
        "statuses_count": int(row["webhook_statuses_count"] or 0),
        "duplicates_count": int(row["webhook_duplicates_count"] or 0),
        "last_event_at": row["last_webhook_event_at"] or "",
        "last_event_type": row["last_webhook_event_type"] or "",
        "last_event_sender": row["last_webhook_event_sender"] or "",
    }
