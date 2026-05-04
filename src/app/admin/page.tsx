"use client";

import { useState, useEffect } from "react";

interface Lead {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  service_needed: string;
  message: string;
  source: string;
  status: string;
  created_at: string;
  notified: number;
}

interface Stats {
  total: number;
  new: number;
  contacted: number;
  notified: number;
  today: number;
  thisWeek: number;
  bySource: { source: string; count: number }[];
  byService: { service_needed: string; count: number }[];
}

export default function AdminPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [apiKey, setApiKey] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [genResult, setGenResult] = useState("");

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/leads?key=${apiKey}`);
      if (!res.ok) throw new Error("Unauthorized");
      const data = await res.json();
      setLeads(data.leads);
      setAuthenticated(true);
    } catch {
      alert("Invalid API key");
    }
    setLoading(false);
  };

  const fetchStats = async () => {
    try {
      const res = await fetch(`/api/leads/stats?key=${apiKey}`);
      if (res.ok) {
        setStats(await res.json());
      }
    } catch {
      // Stats are optional
    }
  };

  const generateLeads = async () => {
    setGenerating(true);
    setGenResult("");
    try {
      const res = await fetch(`/api/generate-leads?key=${apiKey}`, { method: "POST" });
      const data = await res.json();
      setGenResult(data.message || data.error);
      fetchLeads();
      fetchStats();
    } catch {
      setGenResult("Lead generation failed");
    }
    setGenerating(false);
  };

  useEffect(() => {
    if (authenticated) {
      fetchStats();
    }
  }, [authenticated]);

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">aiLead Admin</h1>
          <p className="text-gray-500 mb-6">ELCO Plumbing Lead Management Dashboard</p>
          <input
            type="password"
            placeholder="Enter API Key"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchLeads()}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 text-gray-900"
          />
          <button
            onClick={fetchLeads}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Login"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">aiLead Dashboard</h1>
            <p className="text-sm text-gray-500">ELCO Plumbing</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={generateLeads}
              disabled={generating}
              className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 disabled:opacity-50"
            >
              {generating ? "Generating..." : "Generate Leads"}
            </button>
            <button
              onClick={() => { fetchLeads(); fetchStats(); }}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
            >
              Refresh
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {genResult && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-6">
            {genResult}
          </div>
        )}

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 shadow-sm border">
              <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
              <div className="text-sm text-gray-500">Total Leads</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border">
              <div className="text-2xl font-bold text-green-600">{stats.new}</div>
              <div className="text-sm text-gray-500">New Leads</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border">
              <div className="text-2xl font-bold text-yellow-600">{stats.contacted}</div>
              <div className="text-sm text-gray-500">Contacted</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border">
              <div className="text-2xl font-bold text-purple-600">{stats.notified}</div>
              <div className="text-sm text-gray-500">SMS Sent</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border">
              <div className="text-2xl font-bold text-teal-600">{stats.today}</div>
              <div className="text-sm text-gray-500">Today</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border">
              <div className="text-2xl font-bold text-indigo-600">{stats.thisWeek}</div>
              <div className="text-sm text-gray-500">This Week</div>
            </div>
          </div>
        )}

        {/* Leads Table */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="text-lg font-bold text-gray-900">All Leads ({leads.length})</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-medium text-gray-600">Name</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Phone</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Email</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Service</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Source</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Status</th>
                  <th className="px-4 py-3 font-medium text-gray-600">SMS</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{lead.name}</td>
                    <td className="px-4 py-3">
                      <a href={`tel:${lead.phone}`} className="text-blue-600 hover:underline">
                        {lead.phone}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{lead.email || "—"}</td>
                    <td className="px-4 py-3 text-gray-600">{lead.service_needed}</td>
                    <td className="px-4 py-3">
                      <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {lead.source}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        lead.status === "new" ? "bg-green-100 text-green-700" :
                        lead.status === "contacted" ? "bg-blue-100 text-blue-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {lead.notified ? (
                        <span className="text-green-600 font-medium">Sent</span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs">
                      {lead.created_at ? new Date(lead.created_at).toLocaleDateString() : "—"}
                    </td>
                  </tr>
                ))}
                {leads.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-12 text-center text-gray-400">
                      No leads yet. Use the &quot;Generate Leads&quot; button or wait for form submissions.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
