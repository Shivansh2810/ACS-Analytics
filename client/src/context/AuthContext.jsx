import { createContext, useContext, useEffect, useState } from "react";
import { setToken as persistToken, getToken } from "@/services/api";
import * as authService from "@/services/authService";
import { syncFromServer } from "@/services/datasetService";

const AuthContext = createContext(null);
const USER_KEY = "insightai.auth.user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);


  const login = async (email, password) => {
    const { user: apiUser, token } = await authService.login(email, password || "");
    persistToken(token);
    setUser(apiUser);
    if (token) syncFromServer();
    return apiUser;
  };

  const signup = async (name, email, password) => {
    const { user: apiUser, token } = await authService.signup(name, email, password || "");
    persistToken(token);
    setUser(apiUser);
    if (token) syncFromServer();
    return apiUser;
  };

  const logout = () => {
    persistToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, token: getToken(), login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
