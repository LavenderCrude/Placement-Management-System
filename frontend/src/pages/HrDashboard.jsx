import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios";

export default function HrDashboard() {
  const { user, logout } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get("/hr/resumes");
        if (!cancelled) setRows(data);
      } catch (e) {
        if (!cancelled) setErr(e.response?.data?.message || "Could not load resumes");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center">
        <div>
          <p className="text-xs uppercase text-emerald-600 font-semibold">HR</p>
          <h1 className="text-xl font-bold text-slate-900">Company portal</h1>
        </div>
        <button type="button" onClick={logout} className="text-sm px-3 py-1.5 rounded-lg bg-slate-900 text-white">
          Log out
        </button>
      </header>
      <main className="p-8 max-w-4xl mx-auto space-y-6">
        <p className="text-slate-600 text-sm">Signed in as {user?.email}</p>

        <div className="grid sm:grid-cols-2 gap-4">
          {["Post jobs (TPO or extended HR API)", "Interview rounds", "Offers & PDF letters"].map((x) => (
            <div key={x} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="font-semibold text-slate-900">{x}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-slate-900 mb-2">Student resumes</h2>
          <p className="text-sm text-slate-500 mb-4">
            From <code className="text-xs bg-slate-100 px-1 rounded">GET /api/hr/resumes</code> — opens files
            stored by multer under <code className="text-xs bg-slate-100 px-1 rounded">/uploads</code>.
          </p>
          {loading && <p className="text-slate-500 text-sm">Loading…</p>}
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {!loading && !err && rows.length === 0 && (
            <p className="text-slate-500 text-sm">No resumes uploaded yet.</p>
          )}
          <ul className="divide-y divide-slate-100 mt-2">
            {rows.map((r) => (
              <li key={r.id} className="py-3 flex flex-wrap justify-between gap-2 text-sm">
                <div>
                  <p className="font-medium text-slate-900">{r.name}</p>
                  <p className="text-slate-500">{r.email}</p>
                  <p className="text-xs text-slate-400">{r.branch || "Branch n/a"}</p>
                </div>
                <a
                  href={r.resume_path}
                  target="_blank"
                  rel="noreferrer"
                  className="text-indigo-600 font-medium hover:underline self-center"
                >
                  Download
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
