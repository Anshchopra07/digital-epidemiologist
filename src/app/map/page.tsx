"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useApp } from "@/context/AppContext";
import { Map, MapPin, ShieldAlert, ShieldCheck, Thermometer, Radio, Info, ChevronRight } from "lucide-react";

interface RegionData {
  id: string;
  name: string;
  cases: number;
  outbreak: string;
  severity: "High" | "Medium" | "Low";
  trend: string;
  clinics: number;
  latitude: number; // For plotting
  longitude: number; // For plotting
  color: string;
}

export default function MapPage() {
  const { language } = useApp();
  const [selectedRegion, setSelectedRegion] = useState<RegionData | null>({
    id: "REG-CH",
    name: "Chennai District",
    cases: 142,
    outbreak: "Dengue (Vector spike)",
    severity: "High",
    trend: "+35% weekly increase",
    clinics: 18,
    latitude: 220,
    longitude: 320,
    color: "#EF4444"
  });

  const regions: RegionData[] = [
    {
      id: "REG-CH",
      name: "Chennai District",
      cases: 142,
      outbreak: "Dengue (Vector spike)",
      severity: "High",
      trend: "+35% weekly increase",
      clinics: 18,
      latitude: 220,
      longitude: 320,
      color: "#EF4444"
    },
    {
      id: "REG-MB",
      name: "Mumbai Suburban Wards",
      cases: 98,
      outbreak: "Malaria (Plasmodium vivax)",
      severity: "Medium",
      trend: "+22% last 14 days",
      clinics: 24,
      latitude: 140,
      longitude: 260,
      color: "#F59E0B"
    },
    {
      id: "REG-DL",
      name: "Delhi NCR Core",
      cases: 231,
      outbreak: "Pneumonia / Influenza A",
      severity: "Low",
      trend: "+18% seasonal increase",
      clinics: 42,
      latitude: 190,
      longitude: 110,
      color: "#10B981"
    },
    {
      id: "REG-KL",
      name: "Kolkata East",
      cases: 74,
      outbreak: "Skin Lesions & Infections",
      severity: "High",
      trend: "+40% humidity spike",
      clinics: 12,
      latitude: 290,
      longitude: 190,
      color: "#EF4444"
    },
    {
      id: "REG-BG",
      name: "Bangalore Urban Wards",
      cases: 45,
      outbreak: "Normal surveillance profile",
      severity: "Low",
      trend: "-5% stable",
      clinics: 31,
      latitude: 200,
      longitude: 290,
      color: "#10B981"
    }
  ];

  const titleText = language === "hi" ? "इंटरैक्टिव रोग मानचित्र" : language === "ta" ? "ஊடாடும் நோய் வரைபடம்" : "Interactive Disease Heatmap";
  const descText = language === "hi" ? "सक्रिय प्रकोपों ​​और हॉटस्पॉट का वास्तविक समय क्षेत्रीय सर्वेक्षण।" : language === "ta" ? "செயலில் உள்ள வெடிப்புகள் மற்றும் ஹாட்ஸ்பாட்களின் நிகழ்நேர பிராந்திய கண்காணிப்பு." : "Real-time geographical telemetry & active regional outbreak hotspots.";

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center space-x-2">
            <Map className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span>{titleText}</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
            {descText}
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* SVG map visual container */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center relative overflow-hidden h-[480px] transition duration-200">
            
            {/* Background grid overlay */}
            <div className="absolute inset-0 bg-grid-pattern opacity-40 dark:opacity-10 pointer-events-none"></div>

            {/* Neon Glow backdrops */}
            <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-blue-400/10 dark:bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-emerald-400/10 dark:bg-emerald-600/5 rounded-full blur-3xl pointer-events-none"></div>

            {/* Radar telemetry badge */}
            <div className="absolute top-4 left-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-350 px-3 py-1.5 rounded-xl text-[10px] font-bold flex items-center space-x-1.5 z-10 border border-slate-200/50 dark:border-slate-750">
              <Radio className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              <span>LIVE SATELLITE TELEMETRY</span>
            </div>

            {/* Stylized Vector SVG representing Indian Subcontinent boundaries */}
            <svg 
              viewBox="0 0 400 400" 
              className="w-full max-w-[360px] h-[360px] text-slate-250 dark:text-slate-800 transition-colors duration-300"
            >
              {/* Outer boundary path */}
              <path
                d="M 120,40 L 220,30 L 240,80 L 290,110 L 330,170 L 310,210 L 260,200 L 220,290 L 190,370 L 160,280 L 130,220 L 100,200 L 70,160 L 90,100 Z"
                fill="currentColor"
                fillOpacity="0.08"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="transition duration-300"
              />
              
              {/* Regional connection lines for network visual */}
              <line x1="190" y1="110" x2="140" y2="260" stroke="#94a3b8" strokeOpacity="0.2" strokeWidth="1" />
              <line x1="140" y1="260" x2="220" y2="320" stroke="#94a3b8" strokeOpacity="0.2" strokeWidth="1" />
              <line x1="220" y1="320" x2="290" y2="190" stroke="#94a3b8" strokeOpacity="0.2" strokeWidth="1" />
              <line x1="290" y1="190" x2="190" y2="110" stroke="#94a3b8" strokeOpacity="0.2" strokeWidth="1" />

              {/* Hotspot Glowing SVG Circles */}
              {regions.map((reg) => {
                const isSelected = selectedRegion?.id === reg.id;
                return (
                  <g key={reg.id} className="cursor-pointer" onClick={() => setSelectedRegion(reg)}>
                    {/* Ring animation */}
                    <circle
                      cx={reg.longitude}
                      cy={reg.latitude}
                      r={isSelected ? "14" : "8"}
                      fill={reg.color}
                      fillOpacity="0.2"
                      className="animate-ping [animation-duration:2.5s]"
                    />
                    {/* Base Solid marker */}
                    <circle
                      cx={reg.longitude}
                      cy={reg.latitude}
                      r={isSelected ? "7" : "5"}
                      fill={reg.color}
                      className="transition-all duration-200"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Quick Helper */}
            <span className="text-[10px] text-slate-400 font-semibold absolute bottom-4 text-center">
              Click on the glowing hotspots to read specific regional surveillance data
            </span>
          </div>

          {/* Region details panel */}
          <div className="space-y-6">
            {selectedRegion ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-5 transition duration-200">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Hotspot Profile
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    selectedRegion.severity === "High"
                      ? "bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-400"
                      : selectedRegion.severity === "Medium"
                      ? "bg-amber-50 dark:bg-amber-950/20 text-amber-650 dark:text-amber-400"
                      : "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-650 dark:text-emerald-450"
                  }`}>
                    {selectedRegion.severity} Risk
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-black text-slate-850 dark:text-white flex items-center space-x-1.5">
                    <MapPin className="w-4 h-4 text-blue-500" />
                    <span>{selectedRegion.name}</span>
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold">
                    Telemetry Node ID: {selectedRegion.id}
                  </p>
                </div>

                <hr className="border-slate-100 dark:border-slate-800" />

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Active Cases</span>
                    <span className="text-lg font-black text-slate-800 dark:text-white leading-none">
                      {selectedRegion.cases}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Surveillance Wards</span>
                    <span className="text-lg font-black text-slate-800 dark:text-white leading-none">
                      {selectedRegion.clinics}
                    </span>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-850 space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                      <Thermometer className="w-3.5 h-3.5 text-blue-500" />
                      <span>Diagnosed Pathogen</span>
                    </span>
                    <p className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
                      {selectedRegion.outbreak}
                    </p>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-850 space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                      <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                      <span>Surveillance Trend</span>
                    </span>
                    <p className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
                      {selectedRegion.trend}
                    </p>
                  </div>
                </div>

                <div className="bg-blue-50/50 dark:bg-blue-950/15 border border-blue-100 dark:border-blue-950/30 rounded-xl p-3.5 text-[10px] leading-relaxed text-blue-750 dark:text-blue-350">
                  <div className="flex items-center space-x-1.5 font-bold mb-1">
                    <Info className="w-3.5 h-3.5 shrink-0" />
                    <span>Control Directives</span>
                  </div>
                  Larvicide deployment, clinic notifications, and mosquito repellent distributions are active in this grid coordinate.
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center text-xs text-slate-400 h-64 flex flex-col items-center justify-center space-y-3">
                <Map className="w-8 h-8 text-slate-300 dark:text-slate-650" />
                <span>Select a geographical point on the coordinate map to view public health data.</span>
              </div>
            )}

            {/* Global Containment Status */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>National Surveillance Indexes</span>
              </h3>
              
              <div className="space-y-3 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                <div className="flex items-center justify-between">
                  <span>General Containment Ratio</span>
                  <span className="font-extrabold text-emerald-600 dark:text-emerald-400">89.4% (Stable)</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5">
                  <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: "89.4%" }}></div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span>Clinical Response Latency</span>
                  <span className="font-extrabold text-blue-500">1.8 Hours (Target Met)</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5">
                  <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: "95%" }}></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
