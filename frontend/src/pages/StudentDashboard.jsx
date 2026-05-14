import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StudentLayout from "../layouts/StudentLayout.jsx";
import api from "../api/axios";

function StatCard({ label, value, hint, tone = "indigo" }) {
  const tones = {
    indigo: "from-indigo-500 to-violet-600",
    emerald: "from-emerald-500 to-teal-600",
    amber: "from-amber-500 to-orange-600",
    rose: "from-rose-500 to-pink-600",
  };
  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
      <div className={`h-1 bg-gradient-to-r ${tones[tone]}`} />
      <div className="p-5">
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
        {hint && <p className="text-xs text-slate-500 mt-2">{hint}</p>}
      </div>
    </div>
  );
}

export default function StudentDashboard() {
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [completion, setCompletion] = useState(0);
  const [appliedCount, setAppliedCount] = useState(0);
  const [interviewCount, setInterviewCount] = useState(0);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const [nextInterview, setNextInterview] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setErr("");
      try {
        const [me, apps, ints, notes] = await Promise.all([
          api.get("/students/me"),
          api.get("/applications/me"),
          api.get("/interviews/me"),
          api.get("/notifications/me"),
        ]);
        if (cancelled) return;
        const meData = me.data;
        setCompletion(meData.profile_completion_percent ?? 0);
        setBlocked(Boolean(meData.blocked));
        setAppliedCount(apps.data?.length ?? 0);
        setInterviewCount(ints.data?.length ?? 0);
        const unread = (notes.data || []).filter((n) => !n.read_at).length;
        setUnreadNotifications(unread);
        const first = ints.data?.[0];
        setNextInterview(
          first
            ? `${first.company_name} — ${first.round_name}${first.interview_date ? ` (${String(first.interview_date).slice(0, 10)})` : ""}`
            : null
        );
      } catch (e) {
        if (!cancelled) setErr(e.response?.data?.message || "Could not load dashboard");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <StudentLayout title="Student dashboard">
      {blocked && (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Your account is blocked from applying to new roles. Contact the TPO office.
        </div>
      )}
      {err && (
        <p className="text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3 text-sm mb-6">{err}</p>
      )}
      {loading && <p className="text-slate-500 mb-6">Loading…</p>}

      {!loading && (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Profile completion"
            value={`${completion}%`}
            hint={
              <Link to="/student/profile" className="text-indigo-600 hover:underline">
                Update profile
              </Link>
            }
            tone="indigo"
          />
          <StatCard label="Applied jobs" value={String(appliedCount)} hint="All time" tone="emerald" />
          <StatCard
            label="Upcoming interviews"
            value={String(interviewCount)}
            hint={nextInterview || "None scheduled"}
            tone="amber"
          />
          <StatCard
            label="Unread notifications"
            value={String(unreadNotifications)}
            hint="From TPO and recruiters"
            tone="rose"
          />
        </div>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
          <h2 className="font-semibold text-slate-900 mb-4">Quick actions</h2>
          <ul className="space-y-3 text-sm text-slate-600">
            <li>
              <Link to="/student/profile" className="text-indigo-600 hover:underline">
                Complete profile
              </Link>{" "}
              — CGPA, branch, skills, resume.
            </li>
            <li>
              <Link to="/student/jobs" className="text-indigo-600 hover:underline">
                Browse eligible jobs
              </Link>{" "}
              filtered by the backend.
            </li>
            <li>
              <Link to="/student/applications" className="text-indigo-600 hover:underline">
                Track applications
              </Link>{" "}
              and interview rounds.
            </li>
          </ul>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
          <h2 className="font-semibold text-slate-900 mb-4">Documentation tip</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Capture screenshots of this dashboard, job listings, and application tracker for your report. Data
            is live from MySQL via the Express API.
          </p>
        </div>
      </div>
    </StudentLayout>
  );
}
