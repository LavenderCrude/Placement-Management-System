import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios";

export default function TpoDashboard() {
  const { user, logout } = useAuth();
  const [companies, setCompanies] = useState([]);
  const [students, setStudents] = useState([]);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const [coName, setCoName] = useState("");
  const [coHr, setCoHr] = useState("");
  const [coEmail, setCoEmail] = useState("");

  const [jobCompanyId, setJobCompanyId] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [jobCgpa, setJobCgpa] = useState("6.5");
  const [jobBranch, setJobBranch] = useState("CSE");
  const [jobDeadline, setJobDeadline] = useState("");

  async function refresh() {
    setErr("");
    try {
      const [c, s] = await Promise.all([api.get("/tpo/companies"), api.get("/tpo/students")]);
      setCompanies(c.data);
      setStudents(s.data);
      if (!jobCompanyId && c.data?.length) {
        setJobCompanyId(String(c.data[0].id));
      }
    } catch (e) {
      setErr(e.response?.data?.message || "Could not load TPO data");
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function addCompany(e) {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      await api.post("/tpo/companies", {
        company_name: coName,
        hr_name: coHr,
        email: coEmail,
      });
      setCoName("");
      setCoHr("");
      setCoEmail("");
      setMsg("Company added.");
      await refresh();
    } catch (e) {
      setErr(e.response?.data?.message || "Failed to add company");
    }
  }

  async function addJob(e) {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      await api.post("/tpo/jobs", {
        company_id: Number(jobCompanyId),
        title: jobTitle,
        description: jobDesc,
        min_cgpa: Number(jobCgpa),
        branch: jobBranch || null,
        deadline: jobDeadline || null,
      });
      setJobTitle("");
      setJobDesc("");
      setMsg("Job posted.");
    } catch (e) {
      setErr(e.response?.data?.message || "Failed to post job");
    }
  }

  async function toggleStudent(studentId, field, value) {
    setErr("");
    try {
      const body = field === "verified" ? { verified: value } : { blocked: value };
      await api.patch(`/tpo/students/${studentId}`, body);
      setMsg("Student updated.");
      await refresh();
    } catch (e) {
      setErr(e.response?.data?.message || "Update failed");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="text-xs uppercase text-indigo-600 font-semibold">TPO</p>
          <h1 className="text-xl font-bold text-slate-900">Training & Placement</h1>
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-sm text-slate-600">{user?.name}</span>
          <Link to="/tpo/reports" className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
            Reports
          </Link>
          <Link to="/tpo/powerbi" className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
            Power BI
          </Link>
          <button
            type="button"
            onClick={logout}
            className="text-sm px-3 py-1.5 rounded-lg bg-slate-900 text-white"
          >
            Log out
          </button>
        </div>
      </header>

      <main className="p-8 max-w-6xl mx-auto space-y-8">
        {msg && (
          <p className="text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-lg px-4 py-2 text-sm">
            {msg}
          </p>
        )}
        {err && (
          <p className="text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-2 text-sm">{err}</p>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          <form
            onSubmit={addCompany}
            className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4"
          >
            <h2 className="font-semibold text-slate-900">Add company</h2>
            <div>
              <label className="block text-sm text-slate-600 mb-1">Company name</label>
              <input
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                value={coName}
                onChange={(e) => setCoName(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-1">HR name</label>
              <input
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                value={coHr}
                onChange={(e) => setCoHr(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-1">Email</label>
              <input
                type="email"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                value={coEmail}
                onChange={(e) => setCoEmail(e.target.value)}
              />
            </div>
            <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium">
              Save company
            </button>
          </form>

          <form onSubmit={addJob} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="font-semibold text-slate-900">Add job posting</h2>
            <div>
              <label className="block text-sm text-slate-600 mb-1">Company</label>
              <select
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                value={jobCompanyId}
                onChange={(e) => setJobCompanyId(e.target.value)}
              >
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.company_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-1">Title</label>
              <input
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-1">Description</label>
              <textarea
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm min-h-[80px]"
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-slate-600 mb-1">Min CGPA</label>
                <input
                  type="number"
                  step="0.01"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  value={jobCgpa}
                  onChange={(e) => setJobCgpa(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm text-slate-600 mb-1">Branch filter</label>
                <input
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  value={jobBranch}
                  onChange={(e) => setJobBranch(e.target.value)}
                  placeholder="Empty = any branch"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-1">Deadline</label>
              <input
                type="date"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                value={jobDeadline}
                onChange={(e) => setJobDeadline(e.target.value)}
              />
            </div>
            <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium">
              Publish job
            </button>
          </form>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm overflow-x-auto">
          <h2 className="font-semibold text-slate-900 mb-4">Students — verify / block</h2>
          <table className="min-w-full text-sm">
            <thead className="text-left text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Email</th>
                <th className="py-2 pr-4">Branch</th>
                <th className="py-2 pr-4">CGPA</th>
                <th className="py-2 pr-4">Verified</th>
                <th className="py-2 pr-4">Blocked</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} className="border-b border-slate-100">
                  <td className="py-3 pr-4 font-medium text-slate-900">{s.name}</td>
                  <td className="py-3 pr-4 text-slate-600">{s.email}</td>
                  <td className="py-3 pr-4">{s.branch || "—"}</td>
                  <td className="py-3 pr-4">{s.cgpa}</td>
                  <td className="py-3 pr-4">
                    <button
                      type="button"
                      className="text-indigo-600 hover:underline"
                      onClick={() => toggleStudent(s.id, "verified", !s.verified)}
                    >
                      {s.verified ? "Unverify" : "Verify"}
                    </button>
                  </td>
                  <td className="py-3 pr-4">
                    <button
                      type="button"
                      className="text-rose-600 hover:underline"
                      onClick={() => toggleStudent(s.id, "blocked", !s.blocked)}
                    >
                      {s.blocked ? "Unblock" : "Block"}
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
