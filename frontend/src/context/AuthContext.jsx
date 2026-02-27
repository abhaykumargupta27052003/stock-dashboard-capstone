import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api.js";

const AuthContext = createContext(null);

const getStoredAuth = () => {
  const raw = localStorage.getItem("auth");
  return raw ? JSON.parse(raw) : { user: null, token: null };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredAuth().user);
  const [token, setToken] = useState(getStoredAuth().token);

  useEffect(() => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common.Authorization;
    }
  }, [token]);

  const persist = (nextUser, nextToken) => {
    setUser(nextUser);
    setToken(nextToken);
    localStorage.setItem("auth", JSON.stringify({ user: nextUser, token: nextToken }));
  };

  const login = async (payload) => {
    const { data } = await api.post("/auth/login", payload);
    persist(data.user, data.token);
  };

  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    persist(data.user, data.token);
  };

  const logout = () => {
    persist(null, null);
  };

  const refreshMe = async () => {
    if (!token) return;
    const { data } = await api.get("/auth/me");
    persist(data.user, token);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      login,
      register,
      logout,
      refreshMe,
      watchlistCount: user?.watchlist?.length || 0
    }),
    [user, token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
