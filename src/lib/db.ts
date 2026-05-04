import { createClient, type Client } from "@libsql/client";

let client: Client;

function getDb(): Client {
  if (!client) {
    client = createClient({
      url: (process.env.TURSO_DATABASE_URL || "file:leads.db").trim(),
      authToken: process.env.TURSO_AUTH_TOKEN?.trim(),
    });
  }
  return client;
}

async function ensureTable() {
  const db = getDb();
  await db.execute(`
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      address TEXT,
      service_needed TEXT NOT NULL,
      message TEXT,
      source TEXT DEFAULT 'website',
      status TEXT DEFAULT 'new',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      notified INTEGER DEFAULT 0
    )
  `);
}

let tableReady: Promise<void> | null = null;
function initTable() {
  if (!tableReady) {
    tableReady = ensureTable();
  }
  return tableReady;
}

export interface Lead {
  id?: number;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  service_needed: string;
  message?: string;
  source?: string;
  status?: string;
  created_at?: string;
  notified?: number;
}

export async function insertLead(lead: Lead): Promise<Lead> {
  await initTable();
  const db = getDb();
  const result = await db.execute({
    sql: `INSERT INTO leads (name, phone, email, address, service_needed, message, source)
          VALUES (?, ?, ?, ?, ?, ?, ?)`,
    args: [
      lead.name,
      lead.phone,
      lead.email || null,
      lead.address || null,
      lead.service_needed,
      lead.message || null,
      lead.source || "website",
    ],
  });
  return { ...lead, id: Number(result.lastInsertRowid) };
}

export async function getAllLeads(): Promise<Lead[]> {
  await initTable();
  const db = getDb();
  const result = await db.execute("SELECT * FROM leads ORDER BY created_at DESC");
  return result.rows as unknown as Lead[];
}

export async function getLeadById(id: number): Promise<Lead | undefined> {
  await initTable();
  const db = getDb();
  const result = await db.execute({ sql: "SELECT * FROM leads WHERE id = ?", args: [id] });
  return result.rows[0] as unknown as Lead | undefined;
}

export async function updateLeadStatus(id: number, status: string): Promise<void> {
  await initTable();
  const db = getDb();
  await db.execute({ sql: "UPDATE leads SET status = ? WHERE id = ?", args: [status, id] });
}

export async function markLeadNotified(id: number): Promise<void> {
  await initTable();
  const db = getDb();
  await db.execute({ sql: "UPDATE leads SET notified = 1 WHERE id = ?", args: [id] });
}

export async function getStats() {
  await initTable();
  const db = getDb();
  const [total, newLeads, contacted, notified, today, thisWeek, bySource, byService] = await Promise.all([
    db.execute("SELECT COUNT(*) as count FROM leads"),
    db.execute("SELECT COUNT(*) as count FROM leads WHERE status = 'new'"),
    db.execute("SELECT COUNT(*) as count FROM leads WHERE status = 'contacted'"),
    db.execute("SELECT COUNT(*) as count FROM leads WHERE notified = 1"),
    db.execute("SELECT COUNT(*) as count FROM leads WHERE date(created_at) = date('now')"),
    db.execute("SELECT COUNT(*) as count FROM leads WHERE created_at >= datetime('now', '-7 days')"),
    db.execute("SELECT source, COUNT(*) as count FROM leads GROUP BY source ORDER BY count DESC"),
    db.execute("SELECT service_needed, COUNT(*) as count FROM leads GROUP BY service_needed ORDER BY count DESC"),
  ]);
  return {
    total: total.rows[0].count as number,
    new: newLeads.rows[0].count as number,
    contacted: contacted.rows[0].count as number,
    notified: notified.rows[0].count as number,
    today: today.rows[0].count as number,
    thisWeek: thisWeek.rows[0].count as number,
    bySource: bySource.rows,
    byService: byService.rows,
  };
}
