import { Link } from "react-router-dom";

export default function PowerBIPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        <Link to="/tpo/dashboard" className="text-sm text-indigo-300 hover:underline">
          ← TPO dashboard
        </Link>
        <h1 className="text-2xl font-bold mt-4">Power BI dashboard</h1>
        <p className="text-slate-400 mt-3 text-sm leading-relaxed">
          Publish your report to Power BI Service, enable embed, and paste the embed URL below (or replace this
          page with an <code className="text-indigo-300">iframe</code>).
        </p>
        <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-800/50 aspect-video flex items-center justify-center">
          <p className="text-slate-500 text-sm px-6 text-center">
            Placeholder — embed your Power BI report here for viva screenshots.
          </p>
        </div>
      </div>
    </div>
  );
}
