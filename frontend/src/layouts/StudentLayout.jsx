import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const studentLinks = [
  { to: "/student/dashboard", label: "Dashboard" },
  { to: "/student/profile", label: "Profile" },
  { to: "/student/jobs", label: "Jobs" },
  { to: "/student/applications", label: "Applications" },
  { to: "/student/interviews", label: "Interviews" },
  { to: "/student/notifications", label: "Notifications" },
];

export default function StudentLayout({ title, children }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="w-64 shrink-0 bg-slate-900 text-slate-100 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <p className="text-xs uppercase tracking-widest text-indigo-300">Student</p>
          <p className="font-semibold text-lg mt-1">{user?.name}</p>
          <p className="text-xs text-slate-400 truncate">{user?.email}</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {studentLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button
            type="button"
            onClick={logout}
            className="w-full py-2 rounded-lg text-sm font-medium bg-slate-800 hover:bg-slate-700"
          >
            Log out
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <header className="bg-white border-b border-slate-200 px-8 py-6">
          <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        </header>
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
