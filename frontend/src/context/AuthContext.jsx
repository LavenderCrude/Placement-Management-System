import { createContext, useContext, useMemo, useState, useCallback } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

function getDashboardPath(role) {
  switch (role) {
    case "student":
      return "/student/dashboard";
    case "tpo":
      return "/tpo/dashboard";
    case "hr":
      return "/hr/dashboard";
    case "coordinator":
      return "/coordinator/dashboard";
    default:
      return "/login";
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("user");
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((payload) => {
    const { token: t, user: u } = payload;
    localStorage.setItem("token", t);
    localStorage.setItem("user", JSON.stringify(u));
    setToken(t);
    setUser(u);
    return getDashboardPath(u.role);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token && user),
      login,
      logout,
      getDashboardPath,
    }),
    [token, user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export { getDashboardPath };
