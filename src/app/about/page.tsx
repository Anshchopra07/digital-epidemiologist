"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import DashboardLayout from "@/components/DashboardLayout";
import { useApp } from "@/context/AppContext";
import { 
  HeartHandshake, 
  Database, 
  Cpu, 
  Workflow, 
  AlertOctagon, 
  HelpCircle,
  Activity,
  Globe2
} from "lucide-react";

export default function AboutProject() {
  const { user } = useApp();

  const datasets = [
    {
      name: "Chest X-Ray Pneumonia",
      slug: "paultimothymooney/chest-xray-pneumonia",
      description: "5,863 JPEG images of chest X-Rays categorized into Pneumonia vs Normal. Essential for training the pulmonary CNN model.",
      path: "/datasets/chest_xray/"
    },
    {
      name: "Malaria Cell Images",
      slug: "iarunava/cell-images-for-detecting-malaria",
      description: "27,558 blood smear cell images showing parasitized vs uninfected cells. Crucial for vector-borne malaria detection.",
      path: "/datasets/malaria/"
    },
    {
      name: "Skin Cancer / ISIC Skin Lesion",
      slug: "nodoubtsisters/isic-2019-skin-lesion-images",
      description: "Over 25,000 dermoscopic images of benign and malignant skin lesions (Melanoma, Basal Cell, etc.) for dermatological training.",
      path: "/datasets/skin_lesions/"
    },
    {
      name: "Diabetic Retinopathy Retina Image",
      slug: "prasunroy/diabetic-retinopathy-image-dataset",
      description: "Retinal fundus images with annotated markers for diabetic retinopathy and healthy cases, supporting optical screening.",
      path: "/datasets/retina_scans/"
    }
  ];

  // The actual details of the page
  const PageContent = () => (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="space-y-4 text-center max-w-3xl mx-auto py-4">
        <div className="inline-flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-800/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-emerald-700 dark:text-emerald-400">
          <Globe2 className="w-4 h-4 animate-spin-slow" />
          <span>SDG Goal 3 Partnership</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight dark:text-white">
          About the Digital Epidemiologist
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
          Bridging individual clinical diagnostic intelligence with population-level epidemiological surveillance.
        </p>
      </div>

      {/* Core Concept grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-xl w-fit">
            <AlertOctagon className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold dark:text-white">The Problem Statement</h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
            Traditional public health surveillance is slow and heavily reactive. Patient health logs are stored locally, and municipal reports must go through slow, manual administrative channels. It often takes <strong>2 to 4 weeks</strong> for case reports to compile at state levels. In that time, an infectious disease outbreak (like Dengue, Malaria, or Influenza) can spread rapidly before public health response is initiated.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="p-3 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-450 rounded-xl w-fit">
            <Workflow className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold dark:text-white">Our Solution</h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
            The Digital Epidemiologist integrates diagnostic point-of-care with automated disease reporting. When a clinical provider uploads an image (like a Chest X-ray) and the AI flags it (e.g. Pneumonia), the anonymized scan metadata is fed into our surveillance network. Health dashboards aggregate these inputs in real time, detecting anomalies and notifying stakeholders immediately when a threshold is breached.
          </p>
        </div>
      </div>

      {/* SDG 3 Alignment */}
      <div className="bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent dark:from-emerald-950/20 border border-emerald-500/20 dark:border-emerald-500/10 p-6 sm:p-8 rounded-3xl space-y-4">
        <div className="flex items-center space-x-3">
          <HeartHandshake className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-xl font-bold dark:text-white">Alignment with UN SDG 3</h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
          Our platform actively works towards <strong>United Nations SDG 3 (Good Health and Well-being)</strong>:
        </p>
        <ul className="list-disc pl-5 text-xs text-slate-500 dark:text-slate-450 space-y-1 sm:space-y-2">
          <li><strong>Target 3.3 (Combat Communicable Diseases):</strong> Accelerating detection rates for malaria epidemics and respiratory clusters via decentralized CNN diagnostics.</li>
          <li><strong>Target 3.d (Early Warning & Risk Management):</strong> Strengthening national health risk surveillance structures through automated statistical outbreak alarms.</li>
        </ul>
      </div>

      {/* Datasets Reference */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div>
          <h3 className="text-xl font-bold dark:text-white">Kaggle Training Datasets</h3>
          <p className="text-xs text-slate-500">
            For development or testing, download these datasets from Kaggle and place them in the project hierarchy:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {datasets.map((dataset, idx) => (
            <div key={idx} className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3">
              <div>
                <h4 className="text-sm font-bold dark:text-slate-200">{dataset.name}</h4>
                <code className="text-[10px] text-blue-600 dark:text-blue-400 font-mono block mt-1">
                  kaggle datasets download -d {dataset.slug}
                </code>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                {dataset.description}
              </p>
              <div className="text-[10px] text-slate-400">
                Placement: <code className="font-mono bg-slate-200 dark:bg-slate-850 px-1 py-0.5 rounded text-slate-700 dark:text-slate-300">{dataset.path}</code>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack Reference */}
      <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800 space-y-4">
        <h3 className="text-lg font-bold dark:text-white">Technical Architecture</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="bg-white dark:bg-slate-905 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <Cpu className="w-5 h-5 mx-auto text-blue-500 mb-2" />
            <h4 className="text-xs font-bold dark:text-slate-250">CNN Model API</h4>
            <p className="text-[10px] text-slate-505 dark:text-slate-400 mt-1">FastAPI server for PyTorch/TensorFlow models</p>
          </div>
          <div className="bg-white dark:bg-slate-905 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <Database className="w-5 h-5 mx-auto text-emerald-500 mb-2" />
            <h4 className="text-xs font-bold dark:text-slate-250">Database</h4>
            <p className="text-[10px] text-slate-505 dark:text-slate-400 mt-1">PostgreSQL on Neon DB mapped using Prisma ORM</p>
          </div>
          <div className="bg-white dark:bg-slate-905 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <Activity className="w-5 h-5 mx-auto text-purple-500 mb-2" />
            <h4 className="text-xs font-bold dark:text-slate-250">Frontend UI</h4>
            <p className="text-[10px] text-slate-505 dark:text-slate-400 mt-1">Next.js 14, Tailwind CSS, Shadcn UI styled structures</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Render appropriate wrapper based on user login status
  if (user) {
    return (
      <DashboardLayout>
        <PageContent />
      </DashboardLayout>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-200">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <PageContent />
      </main>
      <footer className="border-t border-slate-200 dark:border-slate-850 py-6 text-center text-xs text-slate-400">
        &copy; {new Date().getFullYear()} Digital Epidemiologist surveillance network.
      </footer>
    </div>
  );
}
