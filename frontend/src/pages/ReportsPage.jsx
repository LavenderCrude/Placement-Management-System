import { Link } from "react-router-dom";

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-3xl mx-auto">
        <Link to="/tpo/dashboard" className="text-sm text-indigo-600 hover:underline">
          ← TPO dashboard
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 mt-4">Reports</h1>
        <p className="text-slate-600 mt-2 text-sm leading-relaxed">
          Export joins (students, applications, jobs, companies) to CSV/Excel from MySQL or a small admin
          endpoint, then build Power BI visuals: placement rate by department, students per company, status
          distribution, and monthly trends.
        </p>
        <ul className="mt-6 space-y-2 text-sm text-slate-700 list-disc pl-5">
          <li>Placement rate by department</li>
          <li>Students placed per company</li>
          <li>Average package (add a column when you model offers)</li>
          <li>Eligible vs selected funnel</li>
          <li>Application status distribution</li>
          <li>Monthly placement trends</li>
        </ul>
      </div>
    </div>
  );
}
