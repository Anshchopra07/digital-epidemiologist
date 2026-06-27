"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import {
  Activity,
  Upload,
  History,
  TrendingUp,
  ShieldAlert,
  Info,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  Bot,
  Map,
  MapPin,
  LayoutDashboard,
  Globe
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, alerts, theme, toggleTheme, role, changeRole, language, changeLanguage } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  // Localization Dictionary
  const t: Record<string, Record<string, string>> = {
    en: {
      brandSub: "Epidemiologist",
      diagnosisBoard: "Diagnosis Board",
      diagnosisHistory: "Diagnosis History",
      epidemicAnalytics: "Epidemic Analytics",
      outbreakAlerts: "Outbreak Alerts",
      aboutProject: "About Project",
      aiConsultation: "AI Consultation",
      diseaseHeatmap: "Interactive Map",
      nearbyHospitals: "Nearby Hospitals",
      adminDashboard: "Admin Console",
      appearance: "Appearance",
      roleSelect: "Role",
      languageSelect: "Language",
      signOut: "Sign Out"
    },
    hi: {
      brandSub: "महामारी विशेषज्ञ",
      diagnosisBoard: "निदान बोर्ड",
      diagnosisHistory: "निदान इतिहास",
      epidemicAnalytics: "महामारी विश्लेषण",
      outbreakAlerts: "प्रकोप अलर्ट",
      aboutProject: "परियोजना विवरण",
      aiConsultation: "एआई परामर्श",
      diseaseHeatmap: "इंटरैक्टिव मानचित्र",
      nearbyHospitals: "निकटतम अस्पताल",
      adminDashboard: "व्यवस्थापक कंसोल",
      appearance: "दृश्य",
      roleSelect: "भूमिका",
      languageSelect: "भाषा",
      signOut: "साइन आउट"
    },
    ta: {
      brandSub: "தொற்றுநோயியல் நிபுணர்",
      diagnosisBoard: "கண்டறிதல் வாரியம்",
      diagnosisHistory: "கண்டறிதல் வரலாறு",
      epidemicAnalytics: "தொற்றுநோய் பகுப்பாய்வு",
      outbreakAlerts: "பரவல் எச்சரிக்கைகள்",
      aboutProject: "திட்டம் பற்றி",
      aiConsultation: "AI ஆலோசனை",
      diseaseHeatmap: "ஊடாடும் வரைபடம்",
      nearbyHospitals: "அருகிலுள்ள மருத்துவமனைகள்",
      adminDashboard: "நிர்வாக பணியகம்",
      appearance: "தோற்றம்",
      roleSelect: "பணி நிலை",
      languageSelect: "மொழி",
      signOut: "வெளியேறு"
    }
  };

  const currentT = t[language] || t.en;

  const allItems = [
    { name: currentT.diagnosisBoard, href: "/dashboard", icon: Upload, roles: ["Patient", "Doctor", "Health Authority", "Admin"] },
    { name: currentT.diagnosisHistory, href: "/history", icon: History, roles: ["Patient", "Doctor", "Health Authority", "Admin"] },
    { name: currentT.aiConsultation, href: "/chat", icon: Bot, roles: ["Patient", "Doctor", "Health Authority", "Admin"] },
    { name: currentT.nearbyHospitals, href: "/hospitals", icon: MapPin, roles: ["Doctor", "Health Authority", "Admin"] },
    { name: currentT.epidemicAnalytics, href: "/analytics", icon: TrendingUp, roles: ["Doctor", "Health Authority", "Admin"] },
    { 
      name: currentT.outbreakAlerts, 
      href: "/alerts", 
      icon: ShieldAlert, 
      roles: ["Doctor", "Health Authority", "Admin"],
      badge: alerts.length > 0 ? alerts.length : undefined 
    },
    { name: currentT.diseaseHeatmap, href: "/map", icon: Map, roles: ["Health Authority", "Admin"] },
    { name: currentT.adminDashboard, href: "/admin", icon: LayoutDashboard, roles: ["Health Authority", "Admin"] },
    { name: currentT.aboutProject, href: "/about", icon: Info, roles: ["Patient", "Doctor", "Health Authority", "Admin"] }
  ];

  // Filter based on active role
  const navItems = allItems.filter(item => item.roles.includes(role));

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* Mobile Top Navbar */}
      <div className="flex md:hidden items-center justify-between bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 h-16 px-4 sticky top-0 z-30 transition-colors duration-200">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-850"
            aria-label="Open navigation sidebar"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400 animate-pulse" />
            <span className="font-bold text-sm tracking-tight text-slate-850 dark:text-slate-100">
              Epidemiologist
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
          >
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
          {user && (
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold uppercase">
              {user.name.charAt(0)}
            </div>
          )}
        </div>
      </div>

      {/* Slide-out Sidebar for Mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      <aside
        className={`fixed top-0 bottom-0 left-0 w-64 bg-white dark:bg-slate-900 border-r border-slate-205 dark:border-slate-800 flex flex-col z-50 transition-transform duration-300 md:translate-x-0 md:static md:h-screen ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header Branding */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2.5" onClick={() => setIsOpen(false)}>
            <div className="bg-blue-600 dark:bg-blue-500 p-2.5 rounded-xl text-white shadow-md shadow-blue-550/15">
              <Activity className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="font-black text-sm tracking-tight block text-slate-900 dark:text-white leading-none">
                DIGITAL
              </span>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-455 tracking-wider uppercase block mt-1">
                {currentT.brandSub}
              </span>
            </div>
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 md:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Nav Items */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  active
                    ? "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-450 border-l-4 border-blue-600"
                    : "text-slate-650 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850/50 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4.5 h-4.5 ${active ? "text-blue-600 dark:text-blue-450" : "text-slate-400 dark:text-slate-500"}`} />
                  <span>{item.name}</span>
                </div>
                {item.badge !== undefined && (
                  <span className="bg-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full animate-bounce">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Settings, Role & Language Switchers */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3.5 bg-slate-50/50 dark:bg-slate-950/30">
          
          {/* Role switcher */}
          <div className="flex flex-col space-y-1 px-1">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">
              {currentT.roleSelect}
            </span>
            <select
              value={role}
              onChange={(e) => changeRole(e.target.value as any)}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2 py-1.5 rounded-lg text-[10px] font-bold text-slate-700 dark:text-slate-350 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full transition"
            >
              <option value="Doctor">Doctor (Clinical)</option>
              <option value="Patient">Patient</option>
              <option value="Health Authority">Health Authority</option>
              <option value="Admin">System Admin</option>
            </select>
          </div>

          {/* Language selector */}
          <div className="flex flex-col space-y-1 px-1">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">
              {currentT.languageSelect}
            </span>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-2 flex items-center text-slate-400 pointer-events-none">
                <Globe className="w-3.5 h-3.5" />
              </span>
              <select
                value={language}
                onChange={(e) => changeLanguage(e.target.value as any)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 pl-7 pr-2 py-1.5 rounded-lg text-[10px] font-bold text-slate-700 dark:text-slate-350 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              >
                <option value="en">English (EN)</option>
                <option value="hi">हिंदी (HI)</option>
                <option value="ta">தமிழ் (TA)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between px-1.5 pt-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{currentT.appearance}</span>
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-400 transition"
              aria-label="Toggle visual theme"
            >
              {theme === "light" ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            </button>
          </div>

          {user && (
            <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-xs uppercase shrink-0 shadow-sm">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-black text-slate-800 dark:text-slate-200 truncate leading-tight">
                  {user.name}
                </p>
                <p className="text-[8px] font-bold text-slate-400 dark:text-slate-500 truncate mt-0.5">
                  {role}
                </p>
              </div>
            </div>
          )}

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg text-[10px] font-bold border border-red-200 dark:border-red-900/40 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-650 dark:text-red-400 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{currentT.signOut}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
