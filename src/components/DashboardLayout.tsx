"use client";

import { useApp } from "@/context/AppContext";
import Sidebar from "./Sidebar";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Lock, ShieldAlert } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = useApp();
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Provide a small buffer for hydration
    const timer = setTimeout(() => {
      setChecking(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  if (checking) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent"></div>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Loading Epidemiologist Workspace...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
        <div className="p-4 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-full mb-4">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold mb-2 text-slate-800 dark:text-slate-100">Access Restricted</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm text-center max-w-sm mb-6">
          This portal requires active provider or epidemiologist authorization. Please log in or create an account to view.
        </p>
        <div className="flex space-x-3">
          <button
            onClick={() => router.push("/login")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition"
          >
            Go to Login
          </button>
          <button
            onClick={() => router.push("/")}
            className="border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350 px-5 py-2.5 rounded-xl text-sm font-semibold transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {children}
        </div>
      </main>
    </div>
  );
}
