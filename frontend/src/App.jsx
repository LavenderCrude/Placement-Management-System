import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import { ProtectedRoute } from "./routes/ProtectedRoute.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import StudentDashboard from "./pages/StudentDashboard.jsx";
import TpoDashboard from "./pages/TpoDashboard.jsx";
import HrDashboard from "./pages/HrDashboard.jsx";
import CoordinatorDashboard from "./pages/CoordinatorDashboard.jsx";
import StudentProfile from "./pages/StudentProfile.jsx";
import JobsPage from "./pages/JobsPage.jsx";
import ApplicationsPage from "./pages/ApplicationsPage.jsx";
import InterviewsPage from "./pages/InterviewsPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";
import NotificationsPage from "./pages/NotificationsPage.jsx";
import PowerBIPage from "./pages/PowerBIPage.jsx";

function App() {
  const { isAuthenticated, user, getDashboardPath } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        element={<ProtectedRoute roles={["student"]} />}
      >
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<StudentProfile />} />
        <Route path="/student/jobs" element={<JobsPage />} />
        <Route path="/student/applications" element={<ApplicationsPage />} />
        <Route path="/student/interviews" element={<InterviewsPage />} />
        <Route path="/student/notifications" element={<NotificationsPage />} />
      </Route>
      <Route element={<ProtectedRoute roles={["tpo"]} />}>
        <Route path="/tpo/dashboard" element={<TpoDashboard />} />
        <Route path="/tpo/reports" element={<ReportsPage />} />
        <Route path="/tpo/powerbi" element={<PowerBIPage />} />
      </Route>
      <Route element={<ProtectedRoute roles={["hr"]} />}>
        <Route path="/hr/dashboard" element={<HrDashboard />} />
      </Route>
      <Route element={<ProtectedRoute roles={["coordinator"]} />}>
        <Route path="/coordinator/dashboard" element={<CoordinatorDashboard />} />
      </Route>
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to={getDashboardPath(user.role)} replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
