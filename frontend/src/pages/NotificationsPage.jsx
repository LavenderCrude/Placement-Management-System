import { useEffect, useState } from "react";
import StudentLayout from "../layouts/StudentLayout.jsx";
import api from "../api/axios";

export default function NotificationsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get("/notifications/me");
        if (!cancelled) setItems(data);
      } catch (e) {
        if (!cancelled) setErr(e.response?.data?.message || "Could not load notifications");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <StudentLayout title="Notifications">
      {loading && <p className="text-slate-500 mb-4">Loading…</p>}
      {err && (
        <p className="text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3 text-sm mb-4">{err}</p>
      )}
      <ul className="space-y-3">
        {!loading && items.length === 0 && <li className="text-slate-500 text-sm">No notifications yet.</li>}
        {items.map((n) => (
          <li
            key={n.id}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm"
          >
            <p>{n.message}</p>
            <p className="text-xs text-slate-400 mt-2">
              {n.created_at ? new Date(n.created_at).toLocaleString() : ""}
            </p>
          </li>
        ))}
      </ul>
    </StudentLayout>
  );
}
