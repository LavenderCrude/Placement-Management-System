import { useEffect, useState } from "react";
import StudentLayout from "../layouts/StudentLayout.jsx";
import api from "../api/axios";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [applyMsg, setApplyMsg] = useState({});
  const [applyingId, setApplyingId] = useState(null);

  async function load() {
    setErr("");
    try {
      const { data } = await api.get("/jobs/eligible");
      setJobs(data);
    } catch (e) {
      setErr(e.response?.data?.message || "Could not load jobs");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function apply(jobId) {
    setApplyingId(jobId);
    setApplyMsg((m) => ({ ...m, [jobId]: "" }));
    try {
      await api.post("/applications", { job_id: jobId });
      setApplyMsg((m) => ({ ...m, [jobId]: "Applied successfully." }));
    } catch (e) {
      setApplyMsg((m) => ({
        ...m,
        [jobId]: e.response?.data?.message || "Could not apply",
      }));
    } finally {
      setApplyingId(null);
    }
  }

  return (
    <StudentLayout title="Eligible jobs">
      <p className="text-slate-600 mb-6 max-w-2xl">
        Jobs are loaded from{" "}
        <code className="text-indigo-700 bg-indigo-50 px-1 rounded">GET /api/jobs/eligible</code>. Apply calls{" "}
        <code className="text-indigo-700 bg-indigo-50 px-1 rounded">POST /api/applications</code>.
      </p>

      {loading && <p className="text-slate-500">Loading…</p>}
      {err && (
        <p className="text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3 text-sm">{err}</p>
      )}

      {!loading && !err && (
        <div className="grid gap-4 md:grid-cols-2">
          {jobs.length === 0 && (
            <p className="text-slate-500 text-sm">
              No eligible jobs. Set your branch/CGPA under Profile and run{" "}
              <code className="text-xs bg-slate-100 px-1 rounded">database/seed.sql</code>.
            </p>
          )}
          {jobs.map((j) => (
            <article
              key={j.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition"
            >
              <h3 className="font-semibold text-lg text-slate-900">{j.title}</h3>
              <p className="text-xs text-slate-500 mt-1">
                {j.company_name || "Company"} · Job #{j.id}
              </p>
              <p className="text-sm text-slate-600 mt-3 line-clamp-3">{j.description || "No description."}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700">
                  Min CGPA: {j.min_cgpa}
                </span>
                <span className="px-2 py-1 rounded-full bg-indigo-50 text-indigo-800">
                  Branch: {j.branch || "Any"}
                </span>
                {j.deadline && (
                  <span className="px-2 py-1 rounded-full bg-amber-50 text-amber-900">
                    Deadline: {String(j.deadline).slice(0, 10)}
                  </span>
                )}
              </div>
              {applyMsg[j.id] && (
                <p
                  className={`mt-3 text-xs ${
                    applyMsg[j.id].includes("success") ? "text-emerald-700" : "text-red-600"
                  }`}
                >
                  {applyMsg[j.id]}
                </p>
              )}
              <button
                type="button"
                disabled={applyingId === j.id}
                onClick={() => apply(j.id)}
                className="mt-4 w-full py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-60"
              >
                {applyingId === j.id ? "Applying…" : "Apply"}
              </button>
            </article>
          ))}
        </div>
      )}
    </StudentLayout>
  );
}
