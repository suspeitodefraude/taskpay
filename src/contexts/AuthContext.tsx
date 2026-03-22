import React, { createContext, useContext, useState, useCallback } from "react";

interface User {
  id: string;
  email: string;
  name: string;
  isPremium: boolean;
  streak: number;
  completedMissions: number[];
  joinedAt: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  completeMission: (missionId: number) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("ddd_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [isLoading] = useState(false);

  const saveUser = useCallback((u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem("ddd_user", JSON.stringify(u));
    else localStorage.removeItem("ddd_user");
  }, []);

  const login = useCallback(async (email: string, _password: string) => {
    const u: User = {
      id: crypto.randomUUID(),
      email,
      name: email.split("@")[0],
      isPremium: false,
      streak: 3,
      completedMissions: [1, 2],
      joinedAt: new Date().toISOString(),
    };
    saveUser(u);
    return true;
  }, [saveUser]);

  const signup = useCallback(async (name: string, email: string, _password: string) => {
    const u: User = {
      id: crypto.randomUUID(),
      email,
      name,
      isPremium: false,
      streak: 0,
      completedMissions: [],
      joinedAt: new Date().toISOString(),
    };
    saveUser(u);
    return true;
  }, [saveUser]);

  const logout = useCallback(() => saveUser(null), [saveUser]);

  const completeMission = useCallback((missionId: number) => {
    setUser(prev => {
      if (!prev) return prev;
      const updated = {
        ...prev,
        completedMissions: [...new Set([...prev.completedMissions, missionId])],
        streak: prev.streak + 1,
      };
      localStorage.setItem("ddd_user", JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, completeMission }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
