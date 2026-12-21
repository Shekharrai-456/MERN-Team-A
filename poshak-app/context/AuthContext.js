"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "../services/api";

const AuthContext = createContext(null);

function normalizeUser(user) {
  if (!user) return null;
  const roles = Array.isArray(user.roles)
    ? user.roles
    : user.role
      ? [user.role]
      : [];
  return { ...user, roles, role: roles[0] || "customer" };
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    if (typeof window === "undefined") return null;
    try {
      return localStorage.getItem("poshak_token");
    } catch {
      return null;
    }
  });

  const [user, setUser] = useState(() => {
    if (typeof window === "undefined") return null;
    try {
      const savedUser = localStorage.getItem("poshak_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      localStorage.removeItem("poshak_user");
      return null;
    }
  });
  const [loading, setLoading] = useState(() => Boolean(
    typeof window !== "undefined" && localStorage.getItem("poshak_token"),
  ));

  useEffect(() => {
    if (!token) {
      return;
    }

    apiRequest("/auth/me")
      .then((nextUser) => {
        const normalizedUser = normalizeUser(nextUser);
        setUser(normalizedUser);
        localStorage.setItem("poshak_user", JSON.stringify(normalizedUser));
      })
      .catch(() => {
        setUser(null);
        setToken(null);
        localStorage.removeItem("poshak_token");
        localStorage.removeItem("poshak_user");
      })
      .finally(() => setLoading(false));
  }, [token]);

  const login = (newUser, newToken) => {
    const normalizedUser = normalizeUser(newUser);
    setUser(normalizedUser);
    setToken(newToken);
    localStorage.setItem("poshak_token", newToken);
    localStorage.setItem("poshak_user", JSON.stringify(normalizedUser));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("poshak_token");
    localStorage.removeItem("poshak_user");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}