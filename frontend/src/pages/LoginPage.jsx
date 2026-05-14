import { useState } from "react";
import { useNavigate, useLocation, Link, Navigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const { login, isAuthenticated, user, getDashboardPath } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname;

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={from || getDashboardPath(user.role)} replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "signup") {
        await api.post("/auth/signup", { name, email, password, role });
        const { data } = await api.post("/auth/login", { email, password });
        const path = login(data);
        navigate(path, { replace: true });
      } else {
        const { data } = await api.post("/auth/login", { email, password });
        const path = login(data);
        navigate(from || path, { replace: true });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <p className="text-indigo-300 text-sm font-medium tracking-wide uppercase">
            Campus Placement
          </p>
          <h1 className="text-3xl font-bold text-white mt-1">Sign in to continue</h1>
          <p className="text-slate-400 mt-2 text-sm">
            Students, TPO, HR, and coordinators use one secure portal.
          </p>
        </div>

        <div className="bg-white/95 backdrop-blur rounded-2xl shadow-xl border border-white/10 p-8">
          <div className="flex rounded-lg bg-slate-100 p-1 mb-6">
            <button
              type="button"
              className={`flex-1 py-2 text-sm font-medium rounded-md transition ${
                mode === "login" ? "bg-white shadow text-slate-900" : "text-slate-600"
              }`}
              onClick={() => setMode("login")}
            >
              Login
            </button>
            <button
              type="button"
              className={`flex-1 py-2 text-sm font-medium rounded-md transition ${
                mode === "signup" ? "bg-white shadow text-slate-900" : "text-slate-600"
              }`}
              onClick={() => setMode("signup")}
            >
              Sign up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full name</label>
                <input
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}
            {mode === "signup" && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                <select
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="student">Student</option>
                  <option value="tpo">TPO</option>
                  <option value="hr">HR</option>
                  <option value="coordinator">Coordinator</option>
                </select>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email"
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input
                type="password"
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition disabled:opacity-60"
            >
              {loading ? "Please wait…" : mode === "login" ? "Login" : "Create account"}
            </button>
          </form>

          <p className="text-center text-xs text-slate-500 mt-6">
            JWT auth · bcrypt passwords · role-based redirect after login
          </p>
        </div>

        <p className="text-center text-slate-500 text-xs mt-6">
          <Link to="/" className="text-indigo-300 hover:text-indigo-200">
            Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
