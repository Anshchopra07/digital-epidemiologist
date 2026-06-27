"use client";

import React, { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useApp } from "@/context/AppContext";
import { 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  BellRing, 
  Activity, 
  HelpCircle,
  TrendingDown
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Legend
} from "recharts";

export default function EpidemiologicalAnalytics() {
  const { stats, theme } = useApp();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const metricCards = [
    {
      title: "Total Cases Today",
      value: stats.totalCasesToday,
      description: "Aggregated regional cases",
      icon: Users,
      trend: "+12% vs yesterday",
      trendUp: true,
      color: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 border-blue-105"
    },
    {
      title: "Cases This Week",
      value: stats.casesThisWeek,
      description: "Rolling 7-day cumulative cases",
      icon: TrendingUp,
      trend: "+8% vs last week",
      trendUp: true,
      color: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-105"
    },
    {
      title: "High Severity Cases",
      value: stats.highSeverityCases,
      description: "Infections requiring clinical action",
      icon: AlertTriangle,
      trend: "Stable threshold",
      trendUp: false,
      color: "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border-red-105"
    },
    {
      title: "Active Outbreak Alerts",
      value: stats.activeAlertsCount,
      description: "Critical regional clusters",
      icon: BellRing,
      trend: "-1 resolved today",
      trendUp: false,
      color: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 border-amber-105"
    }
  ];

  // Tooltip custom style based on current theme
  const getTooltipStyle = () => {
    return {
      contentStyle: {
        backgroundColor: theme === "dark" ? "#1e293b" : "#ffffff",
        borderColor: theme === "dark" ? "#334155" : "#e2e8f0",
        borderRadius: "12px",
        color: theme === "dark" ? "#f8fafc" : "#0f172a",
        fontSize: "11px",
        fontFamily: "inherit"
      }
    };
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-3xl font-extrabold tracking-tight dark:text-white">Epidemiological Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Real-time disease surveillance metrics, spatial anomalies, and outbreak alerts.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between transition-all"
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    {card.title}
                  </span>
                  <span className="text-3xl font-black text-slate-900 dark:text-white block mt-1">
                    {card.value}
                  </span>
                </div>
                <div className={`p-2.5 rounded-xl border ${card.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-450 truncate">{card.description}</span>
                <span className={`font-bold shrink-0 ${card.trendUp ? "text-emerald-600 dark:text-emerald-450" : "text-slate-500"}`}>
                  {card.trend}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Daily Incidence Trend (Line Chart) */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-base font-bold dark:text-white">Daily Incidence & Alerts Trend</h3>
              <p className="text-[11px] text-slate-500">Case metrics aggregated globally over the last 7 days</p>
            </div>
            <div className="flex items-center space-x-2 text-[10px] bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-slate-500 font-semibold uppercase">
              <span>Dynamic Refresh: Real-time</span>
            </div>
          </div>
          <div className="h-72 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats.dailyTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme === "dark" ? "#334155" : "#f1f5f9"} vertical={false} />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip {...getTooltipStyle()} />
                  <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                  <Line
                    type="monotone"
                    dataKey="cases"
                    name="Cases Screened"
                    stroke="#3B82F6"
                    strokeWidth={3}
                    dot={{ fill: "#3B82F6", strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="activeAlerts"
                    name="Active Outbreaks"
                    stroke="#EF4444"
                    strokeWidth={2}
                    dot={{ fill: "#EF4444", strokeWidth: 1, r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex items-center justify-center bg-slate-50 dark:bg-slate-950 rounded-xl animate-pulse" />
            )}
          </div>
        </div>

        {/* Disease Distribution (Pie Chart) */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
          <h3 className="text-base font-bold dark:text-white">Disease Distribution</h3>
          <p className="text-[11px] text-slate-500 mb-6">Percentage share of positive diagnostic classifications</p>
          <div className="h-56 w-full relative flex items-center justify-center">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.diseaseDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {stats.diseaseDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip {...getTooltipStyle()} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full bg-slate-50 dark:bg-slate-950 rounded-xl animate-pulse" />
            )}
            <div className="absolute text-center">
              <Activity className="w-5 h-5 mx-auto text-blue-500 mb-0.5 animate-pulse" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Total</span>
              <span className="text-lg font-black dark:text-white">
                {stats.diseaseDistribution.reduce((a, b) => a + b.value, 0)}
              </span>
            </div>
          </div>
          
          {/* Custom Legends */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            {stats.diseaseDistribution.map((item, idx) => (
              <div key={idx} className="flex items-center space-x-2 text-[10px]">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-slate-650 dark:text-slate-350 truncate font-semibold">
                  {item.name}: <span className="font-bold text-slate-900 dark:text-white">{item.value}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Case Breakdown (Bar Chart) */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
          <div>
            <h3 className="text-base font-bold dark:text-white">Weekly Diagnostic Screen counts</h3>
            <p className="text-[11px] text-slate-500 mb-6">Aggregate counts categorized by medical imaging type</p>
          </div>
          <div className="h-64 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.weeklyCases} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme === "dark" ? "#334155" : "#f1f5f9"} vertical={false} />
                  <XAxis dataKey="week" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip {...getTooltipStyle()} />
                  <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '9px' }} />
                  <Bar dataKey="chestXray" name="Chest X-Ray" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="skinLesion" name="Skin Lesion" fill="#EF4444" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="retinaScan" name="Retina Scan" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="bloodSmear" name="Blood Smear" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full bg-slate-50 dark:bg-slate-950 rounded-xl animate-pulse" />
            )}
          </div>
        </div>

        {/* Severity Risk Breakdown (Donut Chart) */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
          <div>
            <h3 className="text-base font-bold dark:text-white">Active Surveillance Activity</h3>
            <p className="text-[11px] text-slate-500 mb-6">Scan activity and clinical model evaluations by the hour</p>
          </div>
          <div className="h-64 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.hourlyActivity} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorInference" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme === "dark" ? "#334155" : "#f1f5f9"} vertical={false} />
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                  <Tooltip {...getTooltipStyle()} />
                  <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '9px' }} />
                  <Area type="monotone" dataKey="scans" name="Images Uploaded" stroke="#3B82F6" fillOpacity={1} fill="url(#colorScans)" strokeWidth={2} />
                  <Area type="monotone" dataKey="predictions" name="AI Inferences Completed" stroke="#10B981" fillOpacity={1} fill="url(#colorInference)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full bg-slate-50 dark:bg-slate-950 rounded-xl animate-pulse" />
            )}
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
