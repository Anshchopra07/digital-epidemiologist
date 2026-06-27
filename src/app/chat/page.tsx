"use client";

import React, { useState, useRef, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useApp } from "@/context/AppContext";
import { Bot, Send, User, Sparkles, AlertCircle, Info, HelpCircle } from "lucide-react";

interface Message {
  sender: "user" | "ai";
  text: string;
  timestamp: Date;
}

export default function ChatPage() {
  const { language } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text: "Hello! I am your AI Epidemiologist and Clinical Assistant. You can ask me questions about symptoms, disease prevention, dataset classifications, or regional containment protocols. How can I help you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Handle Preset Prompts
  const handlePreset = (promptText: string) => {
    submitMessage(promptText);
  };

  const submitMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const newMsg: Message = {
      sender: "user",
      text: text,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response based on keywords
    setTimeout(() => {
      let responseText = "";
      const lower = text.toLowerCase();

      if (lower.includes("malaria") || lower.includes("blood smear") || lower.includes("falciparum")) {
        responseText = `**Malaria Clinical Summary & Vector Management Protocol:**\n\n1. **Pathogen Identification**: Plasmodium falciparum malaria cell scans from the **Malaria Cell Images dataset** show parasitized red blood cells characterized by delicate ring forms and double chromatin dots.\n2. **Immediate Directives**:\n   * **Antimalarial Regimen**: Promptly administer Artemisinin-based Combination Therapy (ACT) as prescribed by a licensed clinician.\n   * **Supportive Care**: Monitor hemoglobin levels, hydration states, and monitor for signs of cerebral malaria (altered sensorium, convulsions).\n3. **Epidemiological Measures**: Alert the local municipal sanitation body to clear stagnant water reservoirs and execute target indoor residual spraying (IRS).`;
      } else if (lower.includes("pneumonia") || lower.includes("x-ray") || lower.includes("rsna") || lower.includes("nih")) {
        responseText = `**Cardiopulmonary Scan Assessment (NIH Chest X-Ray 14 & RSNA datasets):**\n\n* **Imaging Findings**: Radiographs of Pneumonia patients typically reveal dense consolidation areas, patchy opacities, or pleural effusions in lung fields.\n* **Clinical Guidelines**:\n  1. Obtain sputum cultures and oxygen saturation metrics.\n  2. Initiate broad-spectrum empiric antibiotics (e.g., Macrolides or Beta-lactams) if bacterial origin is suspected.\n  3. Conduct follow-up chest radiographs in 4-6 weeks to rule out persistent lung masses or slow-resolving pathology.`;
      } else if (lower.includes("skin") || lower.includes("melanoma") || lower.includes("ham10000") || lower.includes("isic")) {
        responseText = `**Skin Lesion Evaluation Protocol (HAM10000 & ISIC Archive):**\n\n* **Diagnostic Criteria (ABCDE Rules)**:\n  * **A**symmetry: One half of the lesion does not match the other.\n  * **B**order Irregularity: Edges are ragged, notched, or blurred.\n  * **C**olor Variation: Pigmentation is uneven, with shades of brown, black, or red.\n  * **D**iameter: Lesion size exceeds 6mm.\n  * **E**volving: Changes in size, bleeding, or elevation.\n* **Clinical Intervention**: Refer the patient for immediate dermatoscopic assessment and a punch biopsy if malignancy is suspected. Apply broad-spectrum SPF 50+ sunscreen and avoid noon UV index exposure.`;
      } else if (lower.includes("diabetic") || lower.includes("retinopathy") || lower.includes("retina") || lower.includes("aptos")) {
        responseText = `**Diabetic Retinopathy Classification (APTOS 2019 Dataset):**\n\n* **Severity Stages**:\n  1. **Mild Non-proliferative (NPDR)**: Presence of microaneurysms only.\n  2. **Moderate NPDR**: Microaneurysms, dot hemorrhages, and hard exudates.\n  3. **Severe NPDR**: Significant intraretinal microvascular abnormalities (IRMA) and venous beading.\n  4. **Proliferative (PDR)**: Neovascularization and vitreous hemorrhage.\n* **Patient Directive**: Establish tight control of HbA1c levels, blood pressure, and renal functions. Dilated eye examinations must be completed annually or semi-annually.`;
      } else if (lower.includes("tuberculosis") || lower.includes("tb")) {
        responseText = `**Tuberculosis Clinical Surveillance Guidelines:**\n\n1. **Radiography Indications**: Tuberculosis chest X-rays (from the Tuberculosis Chest X-Ray Dataset) show apical infiltrates, cavitary lesions, or hilar lymphadenopathy.\n2. **Diagnostic Confirmation**: Perform GeneXpert MTB/RIF assay alongside sputum smear microscopy.\n3. **Treatment Pipeline**: Place patient under the DOTS (Directly Observed Treatment Short-course) protocol utilizing first-line drugs (Isoniazid, Rifampicin, Pyrazinamide, Ethambutol).\n4. **Containment Protocol**: Isolate the infectious patient in negative pressure wards or well-ventilated settings until sputum conversion is confirmed.`;
      } else {
        responseText = `Thank you for your inquiry regarding: "${text}".\n\nAs an AI epidemiologist assistant, I recommend checking our **Epidemic Analytics** dashboard to monitor regional case spikes. If you are enquiring about specific datasets, I can provide details on:\n* **NIH Chest X-ray 14** & **RSNA Pneumonia** challenges\n* **HAM10000** & **ISIC** skin cancer libraries\n* **APTOS 2019** retinal scans\n* **Malaria Cell Images** blood smears\n\nPlease let me know if you would like clinical guidelines on any of these parameters. Always consult a certified medical practitioner for personal diagnoses.`;
      }

      setMessages(prev => [...prev, {
        sender: "ai",
        text: responseText,
        timestamp: new Date()
      }]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMessage(input);
  };

  // Translated Header
  const titleText = language === "hi" ? "एआई क्लिनिकल सहायक" : language === "ta" ? "AI கிளினிக்கல் உதவியாளர்" : "AI Clinical Assistant";
  const descText = language === "hi" ? "लक्षणों, प्रकोपों ​​​​और चिकित्सा डेटासेट पर त्वरित मार्गदर्शन प्राप्त करें।" : language === "ta" ? "அறிகுறிகள், வெடிப்புகள் மற்றும் மருத்துவ தரவுத்தொகுப்புகள் பற்றிய உடனடி வழிகாட்டலைப் பெறுங்கள்." : "Get immediate guidance on symptoms, outbreaks, and medical datasets.";

  const presetQueries = [
    { label: "Malaria Protocols", query: "What are malaria clinical guidelines and vector control protocols?" },
    { label: "Pneumonia Imaging", query: "What does the RSNA Pneumonia challenge tell us about chest X-rays?" },
    { label: "Melanoma ABCDE", query: "Explain HAM10000 skin lesion ABCDE screening rule" },
    { label: "Retinal Stages", query: "What are the diabetic retinopathy classification stages in APTOS?" }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span>{titleText}</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
            {descText}
          </p>
        </div>

        {/* Chat Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Main Chat Feed */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col h-[520px] shadow-sm overflow-hidden transition duration-200">
            
            {/* Header info */}
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-650 dark:text-blue-400 flex items-center justify-center">
                  <Bot className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">Epidemiologist AI Core</h3>
                  <span className="text-[9px] font-bold text-emerald-500 flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    <span>Online & Ready</span>
                  </span>
                </div>
              </div>
              
              <div className="text-[10px] text-slate-400 font-bold bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md flex items-center space-x-1">
                <AlertCircle className="w-3 h-3 text-blue-500" />
                <span>Reference: WHO/CDC Standards</span>
              </div>
            </div>

            {/* Chat Body messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg, index) => {
                const isAI = msg.sender === "ai";
                return (
                  <div key={index} className={`flex ${isAI ? "justify-start" : "justify-end"} items-start space-x-3`}>
                    
                    {isAI && (
                      <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}

                    <div className={`max-w-[85%] rounded-2xl p-4 text-xs shadow-sm leading-relaxed whitespace-pre-line ${
                      isAI 
                        ? "bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        : "bg-blue-600 text-white rounded-tr-none font-medium"
                    }`}>
                      {msg.text}
                      <span className={`block text-[9px] mt-2 text-right ${isAI ? "text-slate-400" : "text-blue-200"}`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    {!isAI && (
                      <div className="w-7 h-7 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0 font-bold text-xs uppercase shadow-sm mt-0.5">
                        <User className="w-4.5 h-4.5" />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start items-start space-x-3">
                  <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm animate-pulse">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-2xl p-4 text-xs text-slate-550 dark:text-slate-400 flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-450 animate-bounce"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-450 animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-450 animate-bounce [animation-delay:0.4s]"></span>
                    <span className="font-bold text-[10px] pl-1">Analyzing datasets and directives...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Submission */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-slate-150 dark:border-slate-800 flex items-center space-x-2 bg-slate-50/30 dark:bg-slate-950/20">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Malaria, Pneumonia, Skin Cancer, or Retina scan diagnostics..."
                className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 px-4 py-2.5 rounded-xl text-xs text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-2.5 rounded-xl transition shadow-sm shrink-0 flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Quick presets & disclaimer */}
          <div className="space-y-6">
            
            {/* Quick Queries Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-2">
                <HelpCircle className="w-4 h-4 text-blue-500" />
                <span>Suggested Queries</span>
              </h3>
              <div className="flex flex-col space-y-2">
                {presetQueries.map((pq, index) => (
                  <button
                    key={index}
                    onClick={() => handlePreset(pq.query)}
                    className="w-full text-left p-3 border border-slate-100 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:border-blue-500 dark:hover:border-blue-500 transition text-[11px] font-semibold text-slate-650 dark:text-slate-400"
                  >
                    {pq.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Disclaimer Disclaimer */}
            <div className="bg-amber-50/50 dark:bg-amber-950/15 border border-amber-200/60 dark:border-amber-900/30 rounded-2xl p-5 shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-amber-800 dark:text-amber-400">
                <Info className="w-4 h-4 shrink-0" />
                <h4 className="text-xs font-extrabold">Clinical Disclaimer</h4>
              </div>
              <p className="text-[10px] leading-relaxed text-amber-700/90 dark:text-amber-400/80">
                AI consultation is designed to support clinical workflows and summarize public health datasets (NIH, HAM10000, SIIM-ACR). It does not replace professional diagnostic judgment. Always verify patient outcomes locally.
              </p>
            </div>

          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
