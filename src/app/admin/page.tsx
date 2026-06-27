"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useApp } from "@/context/AppContext";
import { LayoutDashboard, Users, HardDrive, AlertTriangle, ShieldCheck, Mail, Sliders, Bell } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function AdminPage() {
  const { language, stats, history, role } = useApp();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [threshold, setThreshold] = useState(15); // Outbreak threshold cases
  const [successMsg, setSuccessMsg] = useState("");

  const handleSaveConfig = () => {
    setSuccessMsg("System configuration updated successfully!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const mockClinicStations = [
    { name: "Chennai Central Dispensary", id: "STA-600001", scans: 342, status: "Active" },
    { name: "Mumbai Parel Public Clinic", id: "STA-400012", scans: 512, status: "Active" },
    { name: "Delhi Saket Primary Health", id: "STA-110017", scans: 289, status: "Active" },
    { name: "Kolkata East Health Unit", id: "STA-700001", scans: 102, status: "Under Maintenance" }
  ];

  // If role is restricted, check access
  const hasAccess = role === "Admin" || role === "Health Authority";

  const titleText = language === "hi" ? "व्यवस्थापक डैशबोर्ड" : language === "ta" ? "நிர்வாக பணியகம்" : "Admin Console";
  const descText = language === "hi" ? "राष्ट्रीय स्वास्थ्य प्रणालियों, क्लीनिकों और नैदानिक ​​थ्रेसहोल्ड का प्रबंधन करें।" : language === "ta" ? "தேசிய சுகாதார அமைப்புகள், கிளினிக்குகள் மற்றும் கண்டறியும் வரம்புகளை நிர்வகிக்கவும்." : "Manage clinical nodes, system thresholds, and state-level surveillance configurations.";

  if (!hasAccess) {
    return (
      <DashboardLayout>
        <div className="h-96 w-full flex flex-col items-center justify-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center">
          <div className="p-4 bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-400 rounded-full mb-4">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h2 className="text-lg font-black text-slate-850 dark:text-white mb-2">Access Denied</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm">
            The Admin Console is restricted to **Health Authorities** and **System Administrators**. Use the role switcher in the sidebar to modify your authorization level.
          </p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center space-x-2">
            <LayoutDashboard className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span>{titleText}</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
            {descText}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm transition">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider">Total Stations</span>
              <Users className="w-4 h-4 text-blue-500" />
            </div>
            <p className="text-2xl font-black text-slate-850 dark:text-white mt-2">142</p>
            <span className="text-[9px] font-bold text-emerald-500 block mt-1">+4 registered this month</span>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm transition">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider">Total Scans Executed</span>
              <HardDrive className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-2xl font-black text-slate-850 dark:text-white mt-2">1,245</p>
            <span className="text-[9px] font-bold text-emerald-500 block mt-1">+92.5% accuracy index</span>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm transition">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider">Critical Alarms Triggered</span>
              <AlertTriangle className="w-4 h-4 text-red-500" />
            </div>
            <p className="text-2xl font-black text-slate-850 dark:text-white mt-2">{stats.activeAlertsCount}</p>
            <span className="text-[9px] font-bold text-slate-400 block mt-1">Pending resolution</span>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm transition">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider">Active Clinical Staff</span>
              <ShieldCheck className="w-4 h-4 text-indigo-500" />
            </div>
            <p className="text-2xl font-black text-slate-850 dark:text-white mt-2">840</p>
            <span className="text-[9px] font-bold text-emerald-500 block mt-1">Online now</span>
          </div>
        </div>

        {/* Mid Section Charts + Config */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Daily Scan trends */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm transition">
            <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-4 uppercase tracking-wider">System Scan Telemetry (Last 7 Days)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats.dailyTrends}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-slate-800/40" />
                  <XAxis dataKey="date" tick={{ fontSize: 9, fontWeight: 700 }} stroke="#94a3b8" />
                  <YAxis tick={{ fontSize: 9, fontWeight: 700 }} stroke="#94a3b8" />
                  <Tooltip contentStyle={{ fontSize: 10, borderRadius: 10 }} />
                  <Line type="monotone" dataKey="cases" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Config cards */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-5 transition">
            <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5 uppercase tracking-wider">
              <Sliders className="w-4 h-4 text-blue-500" />
              <span>Surveillance Rules</span>
            </h3>

            {successMsg && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-450 border border-emerald-100 dark:border-emerald-900/30 rounded-xl text-[10px] font-bold">
                {successMsg}
              </div>
            )}

            <div className="space-y-4 text-xs">
              {/* Threshold Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center font-bold">
                  <span className="text-slate-600 dark:text-slate-400">Alarm Threshold Cases</span>
                  <span className="text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 px-2 py-0.5 rounded-md">{threshold} cases/day</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="50"
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-[9px] text-slate-400 font-semibold block">Triggers state alerts if regional cases exceed value.</span>
              </div>

              <hr className="border-slate-100 dark:border-slate-800" />

              {/* Notification Toggle */}
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-600 dark:text-slate-400 flex items-center space-x-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-500" />
                    <span>Email Broadcasts</span>
                  </span>
                  <span className="text-[9px] text-slate-400 font-semibold block">Notify health departments on outbreak spikes.</span>
                </div>
                <button
                  onClick={() => setEmailAlerts(!emailAlerts)}
                  className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ${
                    emailAlerts ? "bg-blue-600" : "bg-slate-350 dark:bg-slate-800"
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                      emailAlerts ? "translate-x-4" : "translate-x-0"
                    }`}
                  ></div>
                </button>
              </div>

              {/* Save Button */}
              <button
                onClick={handleSaveConfig}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl shadow-sm transition mt-2 flex items-center justify-center space-x-1.5 text-xs"
              >
                <Bell className="w-4 h-4" />
                <span>Save Configurations</span>
              </button>
            </div>
          </div>

        </div>

        {/* Clinic Nodes Table */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm transition">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-4 uppercase tracking-wider">Registered Clinic Nodes</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-4">Node Name</th>
                  <th className="py-3 px-4">Node ID</th>
                  <th className="py-3 px-4 text-right">Scans Logged</th>
                  <th className="py-3 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockClinicStations.map((station, index) => (
                  <tr 
                    key={index}
                    className="border-b border-slate-100 dark:border-slate-800/80 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 text-xs font-semibold text-slate-650 dark:text-slate-350 transition"
                  >
                    <td className="py-3.5 px-4 font-extrabold text-slate-800 dark:text-slate-200">{station.name}</td>
                    <td className="py-3.5 px-4">{station.id}</td>
                    <td className="py-3.5 px-4 text-right">{station.scans}</td>
                    <td className="py-3.5 px-4 text-right">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        station.status === "Active"
                          ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-450"
                          : "bg-amber-50 dark:bg-amber-950/20 text-amber-650 dark:text-amber-400"
                      }`}>
                        {station.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
