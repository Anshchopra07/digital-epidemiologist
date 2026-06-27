"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { DiagnosisRecord, OutbreakAlert, StatsData, initialHistory, initialAlerts, initialStats } from "@/utils/mockData";

interface AppContextType {
  user: { name: string; email: string } | null;
  history: DiagnosisRecord[];
  alerts: OutbreakAlert[];
  isAnalyzing: boolean;
  theme: "light" | "dark";
  stats: StatsData;
  role: "Patient" | "Doctor" | "Health Authority" | "Admin";
  language: "en" | "hi" | "ta";
  login: (name: string, email: string) => void;
  signup: (name: string, email: string) => void;
  logout: () => void;
  addDiagnosis: (record: DiagnosisRecord) => void;
  toggleTheme: () => void;
  setIsAnalyzing: (analyzing: boolean) => void;
  dismissAlert: (id: string) => void;
  changeRole: (role: "Patient" | "Doctor" | "Health Authority" | "Admin") => void;
  changeLanguage: (lang: "en" | "hi" | "ta") => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [history, setHistory] = useState<DiagnosisRecord[]>([]);
  const [alerts, setAlerts] = useState<OutbreakAlert[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [stats, setStats] = useState<StatsData>(initialStats);
  const [role, setRoleState] = useState<"Patient" | "Doctor" | "Health Authority" | "Admin">("Doctor");
  const [language, setLanguageState] = useState<"en" | "hi" | "ta">("en");
  const [mounted, setMounted] = useState(false);

  // Load from localStorage on client side mount
  useEffect(() => {
    const storedUser = localStorage.getItem("epidemiologist_user");
    const storedHistory = localStorage.getItem("epidemiologist_history");
    const storedAlerts = localStorage.getItem("epidemiologist_alerts");
    const storedTheme = localStorage.getItem("epidemiologist_theme") as "light" | "dark";
    const storedRole = localStorage.getItem("epidemiologist_role") as "Patient" | "Doctor" | "Health Authority" | "Admin";
    const storedLang = localStorage.getItem("epidemiologist_lang") as "en" | "hi" | "ta";

    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedRole) setRoleState(storedRole);
    if (storedLang) setLanguageState(storedLang);
    
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    } else {
      setHistory(initialHistory);
      localStorage.setItem("epidemiologist_history", JSON.stringify(initialHistory));
    }

    if (storedAlerts) {
      setAlerts(JSON.parse(storedAlerts));
    } else {
      setAlerts(initialAlerts);
      localStorage.setItem("epidemiologist_alerts", JSON.stringify(initialAlerts));
    }

    if (storedTheme) {
      setTheme(storedTheme);
      document.documentElement.classList.toggle("dark", storedTheme === "dark");
    } else {
      // Default to dark mode for modern aesthetics if system prefers
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const defaultTheme = prefersDark ? "dark" : "light";
      setTheme(defaultTheme);
      document.documentElement.classList.toggle("dark", defaultTheme === "dark");
      localStorage.setItem("epidemiologist_theme", defaultTheme);
    }
    
    setMounted(true);
  }, []);

  // Update stats whenever history or alerts change
  useEffect(() => {
    if (!mounted || history.length === 0) return;

    // Recalculate stats dynamically based on the current history!
    const totalCases = history.length;
    const highSeverityCount = history.filter(h => h.severity === "High").length;
    
    // Group by disease for distribution
    const diseaseMap: Record<string, { count: number; color: string }> = {};
    const colors = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899", "#6B7280"];
    
    history.forEach((rec) => {
      // Clean name for grouping (e.g. malaria sub-types)
      let name = rec.disease;
      if (name.includes("Malaria")) name = "Malaria";
      if (name.includes("Normal")) name = "Normal/Other";
      if (name.includes("Glaucoma")) name = "Glaucoma Risk";
      if (name.includes("Tuberculosis")) name = "Tuberculosis";
      
      if (!diseaseMap[name]) {
        const colorIdx = Object.keys(diseaseMap).length % colors.length;
        diseaseMap[name] = { count: 0, color: colors[colorIdx] };
      }
      diseaseMap[name].count += 1;
    });

    const diseaseDistribution = Object.entries(diseaseMap).map(([name, data]) => ({
      name,
      value: data.count,
      color: data.color
    }));

    // Group by severity
    const severityMap = { Low: 0, Moderate: 0, High: 0 };
    history.forEach((rec) => {
      if (rec.severity === "Low") severityMap.Low += 1;
      else if (rec.severity === "Moderate") severityMap.Moderate += 1;
      else if (rec.severity === "High") severityMap.High += 1;
    });

    const severityBreakdown = [
      { name: "Low Risk", value: severityMap.Low, color: "#10B981" },
      { name: "Moderate", value: severityMap.Moderate, color: "#F59E0B" },
      { name: "High Severity", value: severityMap.High, color: "#EF4444" }
    ];

    // Build daily trends based on last 7 days of entries
    // For demo purposes, we will take the base dailyTrends and append/update with actual logs
    const baseDailyTrends = initialStats.dailyTrends.map(t => ({ ...t }));
    
    // Total cases today (date matching today)
    const todayStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const todayCases = history.filter(h => {
      const d = new Date(h.date);
      return d.toDateString() === new Date().toDateString();
    }).length;

    // Update today's cases in dailyTrends
    const todayTrendIndex = baseDailyTrends.findIndex(t => t.date === todayStr);
    if (todayTrendIndex !== -1) {
      baseDailyTrends[todayTrendIndex].cases = 10 + todayCases; // Base of 10 + new cases
    } else {
      baseDailyTrends.push({
        date: todayStr,
        cases: todayCases,
        activeAlerts: alerts.length
      });
      if (baseDailyTrends.length > 7) baseDailyTrends.shift();
    }

    setStats({
      totalCasesToday: 12 + todayCases,
      casesThisWeek: 110 + history.length,
      highSeverityCases: highSeverityCount,
      activeAlertsCount: alerts.length,
      diseaseDistribution,
      dailyTrends: baseDailyTrends,
      weeklyCases: initialStats.weeklyCases, // keep static or slowly scale
      severityBreakdown,
      hourlyActivity: initialStats.hourlyActivity
    });
  }, [history, alerts, mounted]);

  const login = (name: string, email: string) => {
    const newUser = { name, email };
    setUser(newUser);
    localStorage.setItem("epidemiologist_user", JSON.stringify(newUser));
  };

  const signup = (name: string, email: string) => {
    const newUser = { name, email };
    setUser(newUser);
    localStorage.setItem("epidemiologist_user", JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("epidemiologist_user");
  };

  const addDiagnosis = (record: DiagnosisRecord) => {
    const updated = [record, ...history];
    setHistory(updated);
    localStorage.setItem("epidemiologist_history", JSON.stringify(updated));

    // Dynamically generate an outbreak alert if we see multiple high-severity cases for a disease
    const recentSameDisease = updated.slice(0, 3).filter(r => r.disease === record.disease && r.severity === 'High');
    if (recentSameDisease.length >= 2 && !record.disease.includes("Normal")) {
      // Trigger new outbreak alert
      const newAlert: OutbreakAlert = {
        id: `AL-${Math.floor(200 + Math.random() * 100)}`,
        disease: record.disease,
        location: "Your Local Region",
        percentageIncrease: 50,
        timeframe: "last 24 hours",
        severity: "High",
        date: new Date().toISOString().split('T')[0],
        description: `Alert: AI monitoring flagged multiple high-severity ${record.disease} cases in your vicinity within the last 24 hours.`
      };
      
      const updatedAlerts = [newAlert, ...alerts];
      setAlerts(updatedAlerts);
      localStorage.setItem("epidemiologist_alerts", JSON.stringify(updatedAlerts));
    }
  };

  const dismissAlert = (id: string) => {
    const updated = alerts.filter(a => a.id !== id);
    setAlerts(updated);
    localStorage.setItem("epidemiologist_alerts", JSON.stringify(updated));
  };

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    localStorage.setItem("epidemiologist_theme", nextTheme);
  };

  const changeRole = (newRole: "Patient" | "Doctor" | "Health Authority" | "Admin") => {
    setRoleState(newRole);
    localStorage.setItem("epidemiologist_role", newRole);
  };

  const changeLanguage = (newLang: "en" | "hi" | "ta") => {
    setLanguageState(newLang);
    localStorage.setItem("epidemiologist_lang", newLang);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        history,
        alerts,
        isAnalyzing,
        theme,
        stats,
        role,
        language,
        login,
        signup,
        logout,
        addDiagnosis,
        toggleTheme,
        setIsAnalyzing,
        dismissAlert,
        changeRole,
        changeLanguage
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
