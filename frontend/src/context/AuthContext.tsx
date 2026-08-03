"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  status: string;
  roles: string[];
}

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  register: (name: string, email: string, password: string, password_confirmation: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = "shoukheen_auth_token_v1";
const USER_KEY  = "shoukheen_auth_user_v1";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore from localStorage on mount
  useEffect(() => {
    try {
      const savedToken = localStorage.getItem(TOKEN_KEY);
      const savedUser  = localStorage.getItem(USER_KEY);
      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.warn("Failed to restore auth state", e);
    }
    setIsLoading(false);
  }, []);

  const persistAuth = (t: string, u: AuthUser) => {
    setToken(t);
    setUser(u);
    localStorage.setItem(TOKEN_KEY, t);
    localStorage.setItem(USER_KEY, JSON.stringify(u));
  };

  const clearAuth = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  };

  const login = useCallback(async (email: string, password: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method:  "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body:    JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (json.success) {
        persistAuth(json.token, json.user);
        return { success: true };
      }
      return { success: false, message: json.message || "Login failed" };
    } catch (e) {
      return { success: false, message: "Could not connect to server" };
    }
  }, []);

  const register = useCallback(async (name: string, email: string, password: string, password_confirmation: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method:  "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body:    JSON.stringify({ name, email, password, password_confirmation }),
      });
      const json = await res.json();
      if (json.success) {
        persistAuth(json.token, json.user);
        return { success: true };
      }
      return { success: false, message: json.message || "Registration failed" };
    } catch (e) {
      return { success: false, message: "Could not connect to server" };
    }
  }, []);

  const logout = useCallback(async () => {
    if (token) {
      try {
        await fetch(`${API_BASE_URL}/auth/logout`, {
          method:  "POST",
          headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
        });
      } catch (_) {}
    }
    clearAuth();
  }, [token]);

  return (
    <AuthContext.Provider value={{
      user, token,
      isAuthenticated: !!user,
      isAdmin: !!(user?.roles?.some(r => ['Super Admin', 'Store Manager', 'Inventory Staff', 'Support Staff'].includes(r))),
      isLoading,
      login, register, logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
