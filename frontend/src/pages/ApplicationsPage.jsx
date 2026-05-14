import { useEffect, useState } from "react";
import StudentLayout from "../layouts/StudentLayout.jsx";
import api from "../api/axios";

const badge = {
  Applied: "bg-slate-100 text-slate-800",
  Shortlisted: "bg-indigo-100 text-indigo-800",
  Rejected: "bg-red-100 text-red-800",
  Selected: "bg-emerald-100 text-emerald-800",
};

export default function ApplicationsPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get("/applications/me");
        if (!cancelled) setRows(data);
      } catch (e) {
        if (!cancelled) setErr(e.response?.data?.message || "Could not load applications");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <StudentLayout title="Application tracker">
      {loading && <p className="text-slate-500 mb-4">Loading…</p>}
      {err && (
        <p className="text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3 text-sm mb-4">{err}</p>
      )}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-600">
            <tr>
              <th className="px-6 py-3 font-medium">Company</th>
              <th className="px-6 py-3 font-medium">Role</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium">Applied</th>
            </tr>
          </thead>
          <tbody>
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                  No applications yet.
                </td>
              </tr>
            )}
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-slate-100">
                <td className="px-6 py-4 font-medium text-slate-900">{r.company_name}</td>
                <td className="px-6 py-4 text-slate-600">{r.title}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${badge[r.status] || "bg-slate-100"}`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-500">
                  {r.applied_at ? String(r.applied_at).slice(0, 10) : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </StudentLayout>
  );
}
