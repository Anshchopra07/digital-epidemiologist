"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useApp } from "@/context/AppContext";
import { Hospital, MapPin, Phone, Clock, Search, Navigation, Star, ShieldAlert } from "lucide-react";

interface Clinic {
  id: string;
  name: string;
  distance: string; // km
  rating: number;
  phone: string;
  status: "Available" | "Busy" | "Critical Wards Full";
  waitTime: string; // e.g. "5 mins"
  specialties: string[];
  address: string;
}

export default function HospitalsPage() {
  const { language } = useApp();
  const [pincode, setPincode] = useState("600001");
  const [selectedCity, setSelectedCity] = useState("Chennai");

  const clinicsData: Record<string, Clinic[]> = {
    Chennai: [
      {
        id: "HOSP-CH1",
        name: "Apollo Speciality Hospital (Greams Road)",
        distance: "1.4 km",
        rating: 4.8,
        phone: "+91 44 2829 0200",
        status: "Available",
        waitTime: "12 mins",
        specialties: ["Pulmonology", "Infectious Disease", "Dermatology"],
        address: "21, Greams Lane, Off Greams Road, Chennai - 600006"
      },
      {
        id: "HOSP-CH2",
        name: "Rajiv Gandhi Government General Hospital",
        distance: "2.8 km",
        rating: 4.2,
        phone: "+91 44 2530 5000",
        status: "Busy",
        waitTime: "35 mins",
        specialties: ["Parasitology Lab", "Emergency Trauma Center", "TB Isolation Wards"],
        address: "EVR Periyar Salai, Park Town, Chennai - 600003"
      },
      {
        id: "HOSP-CH3",
        name: "Fortis Malar Hospital",
        distance: "5.1 km",
        rating: 4.5,
        phone: "+91 44 4242 4242",
        status: "Available",
        waitTime: "8 mins",
        specialties: ["Ophthalmology", "General Medicine"],
        address: "52, 1st Main Rd, Gandhi Nagar, Adyar, Chennai - 600020"
      }
    ],
    Mumbai: [
      {
        id: "HOSP-MB1",
        name: "KEM Hospital & Research Center",
        distance: "0.8 km",
        rating: 4.1,
        phone: "+91 22 2410 7000",
        status: "Critical Wards Full",
        waitTime: "55 mins",
        specialties: ["Tropical Infectious Wards", "Pulmonary Intensive Care", "Blood Smear Screenings"],
        address: "Acharya Donde Marg, Parel, Mumbai - 400012"
      },
      {
        id: "HOSP-MB2",
        name: "Kokilaben Dhirubhai Ambani Hospital",
        distance: "4.3 km",
        rating: 4.9,
        phone: "+91 22 4269 6969",
        status: "Available",
        waitTime: "15 mins",
        specialties: ["Advanced Radiology", "Ophthalmology Clinic", "Melanoma Screenings"],
        address: "Rao Saheb Achutrao Patwardhan Marg, Four Bungalows, Andheri West, Mumbai - 400053"
      }
    ],
    Delhi: [
      {
        id: "HOSP-DL1",
        name: "All India Institute of Medical Sciences (AIIMS)",
        distance: "1.9 km",
        rating: 4.6,
        phone: "+91 11 2658 8500",
        status: "Busy",
        waitTime: "45 mins",
        specialties: ["Advanced Pulmonology", "Tuberculosis Specialized Wards", "WHO Research Unit"],
        address: "Ansari Nagar, New Delhi - 110029"
      },
      {
        id: "HOSP-DL2",
        name: "Max Super Speciality Hospital",
        distance: "3.5 km",
        rating: 4.7,
        phone: "+91 11 2651 5050",
        status: "Available",
        waitTime: "5 mins",
        specialties: ["Dermatological Biopsies", "Retinal Scan Diagnostics"],
        address: "1-2, Press Enclave Road, Saket, New Delhi - 110017"
      }
    ]
  };

  const activeClinics = clinicsData[selectedCity] || clinicsData.Chennai;

  const titleText = language === "hi" ? "निकटतम स्वास्थ्य केंद्र" : language === "ta" ? "அருகிலுள்ள மருத்துவமனைகள்" : "Nearby Hospitals & Clinics";
  const descText = language === "hi" ? "आपके क्षेत्र में सक्रिय आपातकालीन वार्ड, फुफ्फुसीय केंद्र और प्रयोगशालाएं।" : language === "ta" ? "உங்கள் பகுதியில் உள்ள அவசர சிகிச்சை பிரிவுகள், நுரையீரல் மையங்கள் மற்றும் ஆய்வகங்கள்." : "Locate emergency units, diagnostic labs, and specialized isolation wards near you.";

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center space-x-2">
            <Hospital className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span>{titleText}</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
            {descText}
          </p>
        </div>

        {/* Top Filters bar */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 transition duration-200">
          
          {/* Location Selector */}
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <MapPin className="w-5 h-5 text-blue-650 dark:text-blue-400 shrink-0" />
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-44 transition"
            >
              <option value="Chennai">Chennai</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Delhi">Delhi NCR</option>
            </select>
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-80">
            <Search className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none w-4 h-4 my-auto" />
            <input
              type="text"
              placeholder="Search by specialties (e.g. Pulmonology)..."
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 pl-10 pr-4 py-2.5 rounded-xl text-xs text-slate-700 dark:text-slate-200 placeholder-slate-450 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

        </div>

        {/* Clinics list */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main List */}
          <div className="lg:col-span-2 space-y-4">
            {activeClinics.map((clinic) => (
              <div 
                key={clinic.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-550 rounded-2xl p-5 shadow-sm hover:shadow-md transition duration-200 flex flex-col md:flex-row justify-between gap-6"
              >
                {/* Details */}
                <div className="space-y-4 flex-1">
                  <div className="space-y-1">
                    <h3 className="text-sm font-black text-slate-850 dark:text-white flex items-center space-x-2">
                      <span>{clinic.name}</span>
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-450 font-semibold flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{clinic.address}</span>
                    </p>
                  </div>

                  {/* Specialties badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {clinic.specialties.map((spec, i) => (
                      <span 
                        key={i}
                        className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 text-[10px] font-bold px-2.5 py-1 rounded-lg"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Contact details */}
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    <span className="flex items-center space-x-1.5">
                      <Phone className="w-3.5 h-3.5 text-blue-500" />
                      <span>{clinic.phone}</span>
                    </span>
                    <span className="flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Wait Time: {clinic.waitTime}</span>
                    </span>
                  </div>
                </div>

                {/* Status + Actions */}
                <div className="flex flex-row md:flex-col items-start md:items-end justify-between md:justify-center gap-4 shrink-0 md:border-l md:border-slate-100 md:dark:border-slate-800 md:pl-6">
                  
                  {/* Distance rating */}
                  <div className="md:text-right space-y-0.5">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Distance</span>
                    <span className="text-sm font-black text-slate-850 dark:text-white">{clinic.distance}</span>
                    <div className="flex items-center space-x-1 text-[10px] font-bold text-amber-500 md:justify-end mt-0.5">
                      <Star className="w-3 h-3 fill-amber-500" />
                      <span>{clinic.rating}</span>
                    </div>
                  </div>

                  {/* Ward Status badge */}
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg ${
                    clinic.status === "Available"
                      ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-450"
                      : clinic.status === "Busy"
                      ? "bg-amber-50 dark:bg-amber-950/20 text-amber-650 dark:text-amber-400"
                      : "bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-400"
                  }`}>
                    {clinic.status}
                  </span>

                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-[10px] font-bold shadow-sm transition flex items-center space-x-1 select-none">
                    <Navigation className="w-3 h-3 fill-white" />
                    <span>Route Map</span>
                  </button>

                </div>
              </div>
            ))}
          </div>

          {/* Guidelines sidebar */}
          <div className="space-y-6">
            
            {/* Rapid Response Guidelines */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-2">
                <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" />
                <span>Emergency Wards Guidance</span>
              </h3>
              
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                If the patient displays high-severity symptoms (such as acute respiratory distress from suspected Pneumonia, or persistent high fever with altered mental states in Malaria), proceed directly to the closest trauma/infectious isolation emergency center.
              </p>

              <div className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-xl p-3.5 text-[10px] text-slate-650 dark:text-slate-400 space-y-2">
                <div className="font-extrabold text-slate-800 dark:text-slate-200">Before Dispatching:</div>
                <ul className="list-disc pl-4 space-y-1">
                  <li>Call the hospital to verify specialty doctor availability.</li>
                  <li>Prepare the AI Medical Report printout (PDF) for immediate doctor triage.</li>
                  <li>Wear protective masks during transit.</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
