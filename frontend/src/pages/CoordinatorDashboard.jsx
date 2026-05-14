import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios";

export default function CoordinatorDashboard() {
  const { user, logout } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  async function load() {
    setErr("");
    try {
      const { data } = await api.get("/coordinator/queries");
      setRows(data);
    } catch (e) {
      setErr(e.response?.data?.message || "Could not load queries");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function setStatus(id, status) {
    setErr("");
    try {
      await api.patch(`/coordinator/queries/${id}`, { status });
      await load();
    } catch (e) {
      setErr(e.response?.data?.message || "Update failed");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center">
        <div>
          <p className="text-xs uppercase text-amber-600 font-semibold">Coordinator</p>
          <h1 className="text-xl font-bold text-slate-900">Department</h1>
        </div>
        <button type="button" onClick={logout} className="text-sm px-3 py-1.5 rounded-lg bg-slate-900 text-white">
          Log out
        </button>
      </header>
      <main className="p-8 max-w-5xl mx-auto space-y-4">
        <p className="text-slate-600 text-sm">
          {user?.name} — student queries from <code className="text-xs bg-slate-100 px-1 rounded">student_queries</code>.
        </p>
        {loading && <p className="text-slate-500 text-sm">Loading…</p>}
        {err && <p className="text-red-600 text-sm bg-red-50 border border-red-100 rounded-lg px-3 py-2">{err}</p>}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-left text-slate-600">
              <tr>
                <th className="px-4 py-3 font-medium">Student</th>
                <th className="px-4 py-3 font-medium">Branch</th>
                <th className="px-4 py-3 font-medium">Message</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {!loading && rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    No queries yet.
                  </td>
                </tr>
              )}
              {rows.map((q) => (
                <tr key={q.id} className="border-t border-slate-100 align-top">
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">{q.name}</p>
                    <p className="text-xs text-slate-500">{q.email}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{q.branch || "—"}</td>
                  <td className="px-4 py-3 text-slate-700 max-w-md">{q.message}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                      {q.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 space-y-1">
                    <button
                      type="button"
                      className="block text-xs text-indigo-600 hover:underline"
                      onClick={() => setStatus(q.id, "in_progress")}
                    >
                      In progress
                    </button>
                    <button
                      type="button"
                      className="block text-xs text-slate-600 hover:underline"
                      onClick={() => setStatus(q.id, "closed")}
                    >
                      Close
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
