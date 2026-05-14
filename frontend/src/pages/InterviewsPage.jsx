import { useEffect, useState } from "react";
import StudentLayout from "../layouts/StudentLayout.jsx";
import api from "../api/axios";

export default function InterviewsPage() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get("/interviews/me");
        if (!cancelled) setSlots(data);
      } catch (e) {
        if (!cancelled) setErr(e.response?.data?.message || "Could not load interviews");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <StudentLayout title="Interview scheduler">
      {loading && <p className="text-slate-500 mb-4">Loading…</p>}
      {err && (
        <p className="text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3 text-sm mb-4">{err}</p>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        {!loading && slots.length === 0 && (
          <p className="text-slate-500 text-sm">No upcoming interviews scheduled.</p>
        )}
        {slots.map((s) => (
          <div key={s.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs uppercase tracking-wide text-indigo-600 font-semibold">{s.company_name}</p>
            <h3 className="text-lg font-bold text-slate-900 mt-1">{s.round_name}</h3>
            <p className="text-sm text-slate-500 mt-1">{s.job_title}</p>
            <dl className="mt-4 space-y-2 text-sm text-slate-600">
              <div className="flex justify-between">
                <dt>Date</dt>
                <dd className="font-medium text-slate-900">
                  {s.interview_date ? String(s.interview_date).slice(0, 10) : "TBD"}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>Slot</dt>
                <dd className="font-medium text-slate-900">{s.slot || "—"}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </StudentLayout>
  );
}
