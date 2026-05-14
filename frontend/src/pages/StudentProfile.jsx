import { useEffect, useState } from "react";
import StudentLayout from "../layouts/StudentLayout.jsx";
import api from "../api/axios";

export default function StudentProfile() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({
    branch: "",
    cgpa: "",
    skills: "",
    projects: "",
  });
  const [resumePath, setResumePath] = useState("");
  const [completion, setCompletion] = useState(0);
  const [queryText, setQueryText] = useState("");
  const [queryMsg, setQueryMsg] = useState("");

  async function load() {
    setErr("");
    try {
      const { data } = await api.get("/students/me");
      setForm({
        branch: data.branch || "",
        cgpa: data.cgpa != null ? String(data.cgpa) : "",
        skills: data.skills || "",
        projects: data.projects || "",
      });
      setResumePath(data.resume_path || "");
      setCompletion(data.profile_completion_percent ?? 0);
    } catch (e) {
      setErr(e.response?.data?.message || "Could not load profile");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function saveProfile(e) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    setErr("");
    try {
      const { data } = await api.patch("/students/me", {
        branch: form.branch || null,
        cgpa: form.cgpa === "" ? 0 : Number(form.cgpa),
        skills: form.skills,
        projects: form.projects,
      });
      setCompletion(data.profile_completion_percent ?? 0);
      setMsg("Profile saved.");
    } catch (e) {
      setErr(e.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function onResumeChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr("");
    setMsg("");
    const fd = new FormData();
    fd.append("resume", file);
    try {
      const { data } = await api.post("/students/me/resume", fd);
      setResumePath(data.resume_path);
      setCompletion(data.profile_completion_percent ?? completion);
      setMsg("Resume uploaded.");
    } catch (e) {
      setErr(e.response?.data?.message || "Upload failed");
    } finally {
      e.target.value = "";
    }
  }

  async function submitQuery(e) {
    e.preventDefault();
    setQueryMsg("");
    setErr("");
    try {
      await api.post("/students/me/query", { message: queryText });
      setQueryText("");
      setQueryMsg("Query sent to department coordinator.");
    } catch (e) {
      setErr(e.response?.data?.message || "Could not send query");
    }
  }

  return (
    <StudentLayout title="My profile">
      {loading && <p className="text-slate-500">Loading…</p>}
      {err && (
        <p className="text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3 text-sm mb-4">{err}</p>
      )}
      {msg && (
        <p className="text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-lg px-4 py-3 text-sm mb-4">
          {msg}
        </p>
      )}

      {!loading && (
        <div className="max-w-2xl space-y-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Profile completion</p>
            <p className="text-3xl font-bold text-slate-900 mt-1">{completion}%</p>
            <div className="mt-3 h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-indigo-600 transition-all"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>

          <form onSubmit={saveProfile} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <h2 className="font-semibold text-slate-900">Academic & skills</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Branch</label>
                <input
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  value={form.branch}
                  onChange={(e) => setForm((f) => ({ ...f, branch: e.target.value }))}
                  placeholder="e.g. CSE"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">CGPA</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  value={form.cgpa}
                  onChange={(e) => setForm((f) => ({ ...f, cgpa: e.target.value }))}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Skills</label>
              <textarea
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm min-h-[88px]"
                value={form.skills}
                onChange={(e) => setForm((f) => ({ ...f, skills: e.target.value }))}
                placeholder="Comma-separated or free text"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Projects</label>
              <textarea
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm min-h-[88px]"
                value={form.projects}
                onChange={(e) => setForm((f) => ({ ...f, projects: e.target.value }))}
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save profile"}
            </button>
          </form>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-slate-900 mb-2">Resume (PDF recommended)</h2>
            <input type="file" accept=".pdf,application/pdf" onChange={onResumeChange} className="text-sm" />
            {resumePath && (
              <p className="mt-3 text-sm">
                Current file:{" "}
                <a className="text-indigo-600 underline" href={resumePath} target="_blank" rel="noreferrer">
                  Open resume
                </a>
              </p>
            )}
          </div>

          <form
            onSubmit={submitQuery}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3"
          >
            <h2 className="font-semibold text-slate-900">Ask department coordinator</h2>
            <p className="text-xs text-slate-500">
              Creates a row in <code className="bg-slate-100 px-1 rounded">student_queries</code>.
            </p>
            <textarea
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm min-h-[72px]"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Describe your question…"
              required
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800"
            >
              Submit query
            </button>
            {queryMsg && <p className="text-sm text-emerald-700">{queryMsg}</p>}
          </form>
        </div>
      )}
    </StudentLayout>
  );
}
