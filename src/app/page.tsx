"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useApp } from "@/context/AppContext";
import { 
  ShieldCheck, 
  Activity, 
  TrendingUp, 
  History, 
  ArrowRight, 
  Binary, 
  Stethoscope, 
  Globe2 
} from "lucide-react";

export default function Home() {
  const { user } = useApp();

  const features = [
    {
      icon: Stethoscope,
      title: "AI Medical Image Diagnosis",
      description: "Screen Chest X-Rays, skin lesions, retinal scans, and malaria blood smears using state-of-the-art neural networks.",
      color: "text-blue-600 bg-blue-50 dark:bg-blue-950/30 dark:text-blue-400"
    },
    {
      icon: TrendingUp,
      title: "Real-Time Disease Monitoring",
      description: "Aggregated reporting that turns individual clinical scans into population-level data points instantly.",
      color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-400"
    },
    {
      icon: ShieldCheck,
      title: "Outbreak Alert System",
      description: "Early-warning statistical alarms that notify researchers when case counts cross critical thresholds.",
      color: "text-amber-600 bg-amber-50 dark:bg-amber-950/30 dark:text-amber-400"
    },
    {
      icon: History,
      title: "Patient Diagnosis History",
      description: "Secure logs of past diagnoses with automated clinical recommendations and clinical report exports.",
      color: "text-purple-600 bg-purple-50 dark:bg-purple-950/30 dark:text-purple-400"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-200">
      <Navbar />

      {/* Hero Section */}
      <section className="relative flex-1 flex items-center justify-center py-20 px-4 overflow-hidden bg-grid-pattern">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-emerald-400/20 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
          <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800/50 px-4 py-1.5 rounded-full text-xs font-semibold text-blue-700 dark:text-blue-300">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-ping"></span>
            <span>Next-Gen Disease Surveillance Platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            <span className="block text-slate-900 dark:text-white leading-tight">
              AI-Powered Digital
            </span>
            <span className="block mt-2 bg-gradient-to-r from-blue-600 via-teal-500 to-emerald-600 dark:from-blue-400 dark:via-teal-400 dark:to-emerald-400 bg-clip-text text-transparent pb-2">
              Epidemiologist
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-350 max-w-2xl mx-auto font-medium">
            AI Diagnosis + Real-Time Disease Surveillance. Empowering healthcare systems to detect, track, and alert outbreaks instantly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href={user ? "/dashboard" : "/login"}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-200 text-base"
            >
              <span>Start Diagnosis</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href={user ? "/analytics" : "/login"}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 font-bold px-8 py-4 rounded-2xl transition duration-200 text-base"
            >
              <span>View Dashboard</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white dark:bg-slate-900/50 border-t border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <h2 className="text-3xl font-bold dark:text-white">Integrated Platform Capabilities</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              Connecting point-of-care medical intelligence with regional health command dashboards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800/80 hover:border-blue-500/30 dark:hover:border-blue-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5 group"
                >
                  <div className={`p-4 rounded-2xl w-fit mb-6 ${feature.color} transition-transform duration-300 group-hover:scale-110`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 dark:text-white">{feature.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SDG Section */}
      <section className="py-16 px-4 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent dark:from-emerald-950/20 border border-emerald-500/20 dark:border-emerald-500/10 p-8 sm:p-12 rounded-3xl flex flex-col md:flex-row items-center gap-8">
          <div className="bg-emerald-600 text-white p-6 rounded-2xl flex items-center justify-center shrink-0 shadow-md">
            <Globe2 className="w-12 h-12 animate-spin-slow" style={{ animationDuration: '20s' }} />
          </div>
          <div className="space-y-4 text-center md:text-left">
            <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              United Nations Alignment
            </div>
            <h3 className="text-2xl font-bold dark:text-white">SDG 3: Good Health & Well-being</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              Our project targets SDG Goal 3.3 to combat communicable diseases and strengthen the capacity of all countries, particularly developing countries, for early warning, risk reduction, and management of national and global health risks.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-10 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} Digital Epidemiologist. Developed for next-generation healthcare surveillance.
          </p>
          <div className="flex justify-center space-x-6 text-xs text-slate-400">
            <span>HIPAA Compliant Structure</span>
            <span>&bull;</span>
            <span>AI Assist Model v2.4</span>
            <span>&bull;</span>
            <span>FastAPI Surveillance Pipeline</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
