"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useApp } from "@/context/AppContext";
import { 
  BellRing, 
  Search, 
  X, 
  ShieldAlert, 
  MapPin, 
  Calendar, 
  AlertTriangle,
  Info,
  Check
} from "lucide-react";

export default function OutbreakAlerts() {
  const { alerts, dismissAlert } = useApp();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAlerts = alerts.filter(
    (alert) =>
      alert.disease.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getAlertStyles = (severity: string) => {
    switch (severity) {
      case "High":
        return {
          bg: "bg-red-50/50 dark:bg-red-950/10",
          border: "border-red-200 dark:border-red-900/40",
          text: "text-red-900 dark:text-red-300",
          iconBg: "bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400",
          badge: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-400"
        };
      case "Medium":
        return {
          bg: "bg-amber-50/50 dark:bg-amber-950/10",
          border: "border-amber-200 dark:border-amber-900/40",
          text: "text-amber-900 dark:text-amber-300",
          iconBg: "bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400",
          badge: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-450"
        };
      case "Low":
      default:
        return {
          bg: "bg-blue-50/50 dark:bg-blue-950/10",
          border: "border-blue-200 dark:border-blue-900/45",
          text: "text-blue-900 dark:text-blue-300",
          iconBg: "bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400",
          badge: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-400"
        };
    }
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="pb-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight dark:text-white">Surveillance Alerts</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Automated alerts triggered by case count statistical threshold violations.
          </p>
        </div>
        <div className="flex items-center space-x-2 text-xs bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl text-slate-500 font-bold uppercase tracking-wider">
          <BellRing className="w-4 h-4 text-blue-500" />
          <span>Active: {alerts.length} Warnings</span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between transition-colors duration-200">
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search by disease or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 dark:text-slate-200 transition-colors"
          />
        </div>
        <span className="text-xs text-slate-400 italic">
          Threshold configuration is set at +15% weekly deviation.
        </span>
      </div>

      {/* Alerts Grid */}
      {filteredAlerts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAlerts.map((alert) => {
            const styles = getAlertStyles(alert.severity);
            return (
              <div
                key={alert.id}
                className={`p-6 rounded-3xl border ${styles.bg} ${styles.border} shadow-sm flex flex-col justify-between relative overflow-hidden group transition-all duration-300 hover:shadow-lg`}
              >
                {/* Dismiss button */}
                <button
                  onClick={() => dismissAlert(alert.id)}
                  className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 hover:text-slate-650 transition"
                  title="Dismiss alert"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="space-y-4">
                  {/* Badge & Severity */}
                  <div className="flex items-center space-x-2">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${styles.badge}`}>
                      {alert.severity} Risk
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {alert.id}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="space-y-1">
                    <h3 className="text-xl font-extrabold text-slate-950 dark:text-white leading-snug">
                      {alert.disease} cases increased by{" "}
                      <span className="text-red-600 dark:text-red-400">{alert.percentageIncrease}%</span> in{" "}
                      {alert.location} {alert.timeframe}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                    {alert.description}
                  </p>
                </div>

                {/* Footer Details */}
                <div className="mt-6 pt-4 border-t border-slate-200/50 dark:border-slate-850/50 flex flex-wrap items-center justify-between text-xs gap-3">
                  <div className="flex items-center space-x-3 text-slate-500">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{alert.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{alert.date}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => dismissAlert(alert.id)}
                    className="flex items-center space-x-1 text-xs font-semibold text-blue-600 dark:text-blue-450 hover:underline bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1 rounded-xl shadow-xs"
                  >
                    <Check className="w-3 h-3" />
                    <span>Resolve Alert</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white dark:bg-slate-900 p-16 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center text-center space-y-4 transition-colors duration-200">
          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-full">
            <Check className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-250">All Outbreaks Resolved</h3>
            <p className="text-xs text-slate-500 dark:text-slate-450 max-w-sm mt-1">
              No alert thresholds are currently breached. Local incidence counts are behaving within expected seasonal limits.
            </p>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
