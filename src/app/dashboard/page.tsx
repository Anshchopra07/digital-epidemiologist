"use client";

import React, { useState, useRef } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useApp } from "@/context/AppContext";
import { 
  UploadCloud, 
  FileImage, 
  Trash2, 
  Activity, 
  ShieldAlert, 
  AlertCircle, 
  CheckCircle,
  FileText
} from "lucide-react";

export default function PatientDashboard() {
  const { user, addDiagnosis } = useApp();
  const [scanType, setScanType] = useState<"Chest X-Ray" | "Skin Lesion" | "Retina Scan" | "Blood Smear">("Chest X-Ray");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const processFile = (file: File) => {
    setError(null);
    setResult(null);

    // Validate file type is image or PDF
    if (!file.type.startsWith("image/") && file.type !== "application/pdf") {
      setError("Invalid file format. Please upload a medical image (JPEG, PNG, WEBP) or a PDF document.");
      return;
    }

    // Limit to 10MB
    if (file.size > 10 * 1024 * 1024) {
      setError("File is too large. Please upload an image smaller than 10MB.");
      return;
    }

    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const clearUpload = () => {
    setImageFile(null);
    setImagePreview(null);
    setError(null);
    setResult(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleAnalyze = async () => {
    if (!imagePreview) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Connect to the local api/predict endpoint we built
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          scanType,
          imageUrl: imagePreview // Send image data (or placeholders)
        }),
      });

      if (!response.ok) {
        throw new Error("Diagnosis failed. Please verify API connection.");
      }

      const resJson = await response.json();
      if (resJson.success) {
        const prediction = resJson.data;
        
        // Add the image preview url to the final record for rendering
        const finalRecord = {
          ...prediction,
          imageUrl: imagePreview
        };

        setResult(finalRecord);
        addDiagnosis(finalRecord);
      } else {
        throw new Error(resJson.error || "Inference server error");
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during prediction.");
    } finally {
      setLoading(false);
    }
  };

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case "High":
        return "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border-red-200 dark:border-red-900/50";
      case "Moderate":
        return "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border-amber-200 dark:border-amber-900/50";
      case "Low":
      default:
        return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50";
    }
  };

  return (
    <DashboardLayout>
      {/* Header Summary */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight dark:text-white">AI Diagnostic Portal</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Welcome back, <span className="font-bold text-blue-600 dark:text-blue-400">{user?.name}</span>. Run real-time medical scans.
          </p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-800/30 text-emerald-700 dark:text-emerald-400 px-4 py-2 rounded-xl w-fit">
          <CheckCircle className="w-4 h-4" />
          <span>Surveillance Server: Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Upload Container */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
            <h2 className="text-lg font-bold mb-4 dark:text-white">Image Upload & Parameters</h2>
            
            <div className="space-y-4">
              {/* Scan Type dropdown */}
              <div>
                <label className="text-xs font-bold text-slate-500 dark:text-slate-450 uppercase tracking-wider block mb-2">
                  Select Medical Imaging Type
                </label>
                <select
                  value={scanType}
                  onChange={(e) => {
                    setScanType(e.target.value as any);
                    setResult(null); // Clear previous result if switching scan type
                  }}
                  disabled={loading}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                >
                  <option value="Chest X-Ray">Chest X-Ray (Pneumonia/TB Screen)</option>
                  <option value="Skin Lesion">Skin Lesion (Melanoma/Carcinoma Screen)</option>
                  <option value="Retina Scan">Retina Scan (Diabetic Retinopathy/Glaucoma)</option>
                  <option value="Blood Smear">Blood Smear (Malaria Detection)</option>
                </select>
              </div>

              {/* Drag and Drop Zone */}
              {!imagePreview ? (
                <div
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer transition bg-slate-50/50 dark:bg-slate-950/20 group"
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*,application/pdf"
                    className="hidden"
                  />
                  <div className="bg-white dark:bg-slate-905 p-4 rounded-full border border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-500 group-hover:text-blue-500 dark:group-hover:text-blue-400 group-hover:scale-110 shadow-sm transition-all mb-4">
                    <UploadCloud className="w-8 h-8" />
                  </div>
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-1">
                    Drag and drop your image or PDF, or <span className="text-blue-600 dark:text-blue-400">browse</span>
                  </p>
                  <p className="text-xs text-slate-400">
                    Supports PNG, JPG, JPEG, WEBP, or PDF up to 10MB
                  </p>
                </div>
              ) : (
                /* Preview State */
                <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-100 dark:bg-slate-950 flex flex-col items-center justify-center p-4">
                  <div className="relative max-h-80 w-full overflow-hidden rounded-lg flex justify-center items-center py-6">
                    {imageFile?.type === "application/pdf" ? (
                      <div className="flex flex-col items-center justify-center p-8 space-y-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-sm shadow-sm">
                        <div className="p-4 bg-red-50 dark:bg-red-950/30 text-red-650 dark:text-red-400 rounded-2xl">
                          <FileText className="w-10 h-10" />
                        </div>
                        <div className="text-center">
                          <p className="text-xs font-bold text-slate-850 dark:text-slate-200 truncate max-w-[240px]">
                            {imageFile.name}
                          </p>
                          <p className="text-[10px] text-slate-400 font-bold mt-1">
                            PDF Document • {(imageFile.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                    ) : (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={imagePreview || ""}
                        alt="Uploaded Medical Scan Preview"
                        className="max-h-80 object-contain w-auto rounded-lg"
                      />
                    )}

                    {/* AI scanning animation line */}
                    {loading && (
                      <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-lg shadow-blue-500 animate-scan"></div>
                    )}
                  </div>

                  <div className="flex items-center justify-between w-full mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <div className="flex items-center space-x-2">
                      <FileImage className="w-5 h-5 text-blue-500" />
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 truncate max-w-xs sm:max-w-sm">
                        {imageFile?.name || "medical_scan.png"}
                      </span>
                    </div>
                    <button
                      onClick={clearUpload}
                      disabled={loading}
                      className="p-2 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition"
                      aria-label="Remove image"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {error && (
                <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 p-3.5 rounded-xl text-xs flex items-start space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button
                onClick={handleAnalyze}
                disabled={loading || !imagePreview}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition disabled:opacity-50 flex items-center justify-center space-x-2 text-sm"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    <span>Analyzing Image Features...</span>
                  </>
                ) : (
                  <>
                    <Activity className="w-4 h-4" />
                    <span>Run AI Medical Inference</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="bg-amber-50/50 dark:bg-amber-950/10 border border-amber-200/50 dark:border-amber-900/20 p-5 rounded-2xl flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700 dark:text-amber-450 leading-relaxed font-medium">
              <span className="font-extrabold uppercase">Disclaimer:</span> This is an AI-assisted screening tool and not a replacement for professional medical advice, diagnosis, or treatment. Always seek the advice of a qualified healthcare practitioner.
            </p>
          </div>
        </div>

        {/* Prediction Results Block */}
        <div className="lg:col-span-5">
          {loading ? (
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm h-full flex flex-col items-center justify-center text-center space-y-4 min-h-[350px]">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-blue-500/10 animate-ping"></div>
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
              </div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100">Analyzing Biomarkers</h3>
              <p className="text-xs text-slate-500 max-w-xs">
                Extracting pixel weights, computing convolutional features, and evaluating disease likelihood.
              </p>
            </div>
          ) : result ? (
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all duration-300">
              <div className="flex justify-between items-start mb-6">
                <span className="text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-3 py-1 rounded-full uppercase tracking-wider">
                  Diagnosis Report
                </span>
                <span className="text-[10px] font-medium text-slate-400">
                  {new Date(result.date).toLocaleTimeString()}
                </span>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-black dark:text-white leading-tight">
                    {result.disease}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Screen type: <span className="font-semibold">{result.scanType}</span>
                  </p>
                </div>

                {/* Score and Severity Indicators */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Confidence Score</p>
                    <div className="flex items-baseline space-x-1 mt-1">
                      <span className="text-2xl font-black text-blue-600 dark:text-blue-400">{result.confidence}%</span>
                      <span className="text-[10px] font-medium text-slate-500">accuracy</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                      <div
                        className="bg-blue-600 h-1.5 rounded-full"
                        style={{ width: `${result.confidence}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className={`p-4 rounded-2xl border flex flex-col justify-between ${getSeverityStyles(result.severity)}`}>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider opacity-60">Severity Risk</p>
                      <span className="text-lg font-bold block mt-1">{result.severity}</span>
                    </div>
                    <span className="text-[10px] opacity-75 font-medium leading-tight block mt-2">
                      {result.severity === 'High' ? 'Requires immediate consult' : result.severity === 'Moderate' ? 'Needs monitoring' : 'Low risk profile'}
                    </span>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="border-t border-slate-100 dark:border-slate-800 pt-5">
                  <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center space-x-1.5 mb-3">
                    <FileText className="w-4 h-4 text-blue-500" />
                    <span>Recommended Next Steps</span>
                  </h4>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec: string, idx: number) => (
                      <li key={idx} className="flex items-start space-x-2.5 text-xs text-slate-600 dark:text-slate-350">
                        <span className="w-4 h-4 rounded-full bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-[10px] font-bold text-blue-600 shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* PDF Export Button */}
                <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex justify-end">
                  <button
                    onClick={() => {
                      const printWindow = window.open('', '_blank');
                      if (!printWindow) return;
                      printWindow.document.write(`
                        <html>
                          <head>
                            <title>Clinical Screening Report</title>
                            <style>
                              body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; padding: 40px; color: #1e293b; }
                              .header { border-bottom: 2px solid #3b82f6; padding-bottom: 20px; margin-bottom: 30px; }
                              .title { font-size: 24px; font-weight: 800; margin-top: 5px; color: #0f172a; }
                              .meta-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 20px; }
                              .meta-card { background: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0; }
                              .meta-label { font-size: 10px; font-weight: bold; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; }
                              .meta-value { font-size: 14px; font-weight: 800; margin-top: 5px; color: #1e293b; }
                              .section-title { font-size: 12px; font-weight: bold; color: #475569; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 15px; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px; margin-top: 30px; }
                              .rec-list { list-style: none; padding: 0; }
                              .rec-item { display: flex; align-items: flex-start; margin-bottom: 12px; font-size: 13px; line-height: 1.5; }
                              .rec-num { background: #eff6ff; color: #3b82f6; font-weight: bold; font-size: 10px; width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 12px; flex-shrink: 0; }
                              .footer { margin-top: 50px; font-size: 10px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 15px; text-align: center; }
                            </style>
                          </head>
                          <body>
                            <div class="header">
                              <div class="title">Clinical Screening Report</div>
                              <p style="font-size: 12px; color: #64748b; margin: 5px 0 0 0;">AI-Powered Digital Epidemiologist Surveillance Network</p>
                            </div>
                            <div class="meta-grid">
                              <div class="meta-card">
                                <div class="meta-label">Diagnosis</div>
                                <div class="meta-value">${result.disease}</div>
                              </div>
                              <div class="meta-card">
                                <div class="meta-label">Confidence</div>
                                <div class="meta-value">${result.confidence}%</div>
                              </div>
                              <div class="meta-card">
                                <div class="meta-label">Risk Severity</div>
                                <div class="meta-value">${result.severity}</div>
                              </div>
                            </div>
                            <div class="meta-grid" style="grid-template-columns: repeat(2, 1fr);">
                              <div class="meta-card">
                                <div class="meta-label">Imaging Type</div>
                                <div class="meta-value">${result.scanType}</div>
                              </div>
                              <div class="meta-card">
                                <div class="meta-label">Record Date</div>
                                <div class="meta-value">${new Date(result.date).toLocaleString()}</div>
                              </div>
                            </div>
                            <div>
                              <div class="section-title">Surveillance Recommendations</div>
                              <ul class="rec-list">
                                ${result.recommendations.map((rec: string, i: number) => `
                                  <li class="rec-item">
                                    <span class="rec-num">${i + 1}</span>
                                    <div>${rec}</div>
                                  </li>
                                `).join('')}
                              </ul>
                            </div>
                            <div class="footer">
                              AI-Assisted screening tool. Not a clinical final diagnosis. Validated with standard WHO datasets.
                            </div>
                            <script>
                              window.onload = function() {
                                window.print();
                                window.close();
                              }
                            </script>
                          </body>
                        </html>
                      `);
                      printWindow.document.close();
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center space-x-1.5 shadow-sm"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Download Report PDF</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50/50 dark:bg-slate-900/30 p-8 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 h-full flex flex-col items-center justify-center text-center space-y-4 min-h-[350px]">
              <div className="p-4 bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded-2xl">
                <Activity className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-700 dark:text-slate-300 text-sm">Waiting for Diagnostic Scan</h3>
              <p className="text-xs text-slate-400 max-w-xs">
                Upload a medical chest X-ray, lesion, blood smear, or retinal image and click &quot;Run AI Medical Inference&quot; to begin.
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
