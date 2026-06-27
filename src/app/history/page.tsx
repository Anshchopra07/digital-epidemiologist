"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useApp } from "@/context/AppContext";
import { 
  Search, 
  Filter, 
  FileText, 
  X, 
  Trash2, 
  AlertCircle, 
  ExternalLink,
  PlusCircle
} from "lucide-react";
import Link from "next/link";
import { DiagnosisRecord } from "@/utils/mockData";

export default function DiagnosisHistory() {
  const { history, theme } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedScanType, setSelectedScanType] = useState<string>("All");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("All");
  const [selectedRecord, setSelectedRecord] = useState<DiagnosisRecord | null>(null);

  // Filter records
  const filteredHistory = history.filter((record) => {
    const matchesSearch = 
      record.disease.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesScanType = 
      selectedScanType === "All" || record.scanType === selectedScanType;
      
    const matchesSeverity = 
      selectedSeverity === "All" || record.severity === selectedSeverity;

    return matchesSearch && matchesScanType && matchesSeverity;
  });

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "High":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-400">
            High Severity
          </span>
        );
      case "Moderate":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400">
            Moderate
          </span>
        );
      case "Low":
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-850 dark:bg-emerald-950/40 dark:text-emerald-400">
            Low Risk
          </span>
        );
    }
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight dark:text-white">Diagnosis History</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Access, filter, and audit past medical scans and clinical reports.
          </p>
        </div>
        <Link
          href="/dashboard"
          className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Scan</span>
        </Link>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between transition-colors duration-200">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search by diagnosis or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 dark:text-slate-200 transition-colors"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4 items-center">
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase shrink-0">Scan Type</span>
            <select
              value={selectedScanType}
              onChange={(e) => setSelectedScanType(e.target.value)}
              className="w-full sm:w-auto bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 dark:text-slate-350 transition-colors"
            >
              <option value="All">All Types</option>
              <option value="Chest X-Ray">Chest X-Ray</option>
              <option value="Skin Lesion">Skin Lesion</option>
              <option value="Retina Scan">Retina Scan</option>
              <option value="Blood Smear">Blood Smear</option>
            </select>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase shrink-0">Severity</span>
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="w-full sm:w-auto bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 dark:text-slate-350 transition-colors"
            >
              <option value="All">All Risks</option>
              <option value="Low">Low Risk</option>
              <option value="Moderate">Moderate</option>
              <option value="High">High Severity</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors duration-200">
        {filteredHistory.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm text-slate-650">
              <thead className="bg-slate-50 dark:bg-slate-950 text-xs font-bold text-slate-450 uppercase border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-6 py-4">Record ID</th>
                  <th className="px-6 py-4">Date & Time</th>
                  <th className="px-6 py-4">Scan Type</th>
                  <th className="px-6 py-4">Predicted Diagnosis</th>
                  <th className="px-6 py-4">Confidence</th>
                  <th className="px-6 py-4">Risk Severity</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredHistory.map((record) => (
                  <tr 
                    key={record.id}
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-850/20 transition-colors"
                  >
                    <td className="px-6 py-4 font-mono text-xs font-bold text-blue-600 dark:text-blue-450">
                      {record.id}
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-slate-500">
                      {formatDate(record.date)}
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">
                      {record.scanType}
                    </td>
                    <td className="px-6 py-4 font-extrabold text-slate-900 dark:text-white">
                      {record.disease}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-blue-600 dark:text-blue-400">{record.confidence}%</span>
                        <div className="w-16 bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-blue-600 h-1.5 rounded-full"
                            style={{ width: `${record.confidence}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {getSeverityBadge(record.severity)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedRecord(record)}
                        className="inline-flex items-center space-x-1 bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-blue-500 text-xs font-bold px-3 py-1.5 rounded-lg transition"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View Report</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Empty State */
          <div className="p-16 flex flex-col items-center justify-center text-center space-y-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-950 text-slate-400 rounded-2xl border border-slate-100 dark:border-slate-800/80">
              <AlertCircle className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200">No Records Found</h3>
              <p className="text-xs text-slate-500 dark:text-slate-450 max-w-sm mt-1">
                {history.length === 0 
                  ? "You haven't run any AI diagnoses yet. Once you analyze your first image, reports will accumulate here."
                  : "No reports match your selected search query or filters."}
              </p>
            </div>
            {history.length === 0 && (
              <Link
                href="/dashboard"
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition"
              >
                Go to Diagnostic Board
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Report Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950">
              <div>
                <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">{selectedRecord.id}</span>
                <h3 className="text-lg font-bold text-slate-950 dark:text-white">Clinical Screening Report</h3>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-650"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Image block */}
                {selectedRecord.imageUrl && (
                  <div className="w-full sm:w-1/3 shrink-0 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 flex items-center justify-center p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={selectedRecord.imageUrl}
                      alt="Screening Scan"
                      className="max-h-40 object-contain w-auto rounded-lg"
                    />
                  </div>
                )}
                
                <div className="flex-1 space-y-4">
                  <div>
                    <span className="text-[10px] font-bold bg-slate-100 dark:bg-slate-850 px-2 py-0.5 rounded text-slate-500">
                      {selectedRecord.scanType}
                    </span>
                    <h4 className="text-2xl font-black mt-2 text-slate-950 dark:text-white">
                      {selectedRecord.disease}
                    </h4>
                    <p className="text-xs text-slate-400">
                      Recorded on {formatDate(selectedRecord.date)}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 dark:bg-slate-950/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Confidence</span>
                      <span className="text-lg font-black text-blue-600 dark:text-blue-400 mt-1 block">
                        {selectedRecord.confidence}%
                      </span>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-950/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Severity Risk</span>
                      <span className="text-lg font-bold text-slate-800 dark:text-slate-250 mt-1 block">
                        {selectedRecord.severity}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendations list */}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-3">
                <h5 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Surveillance Recommendations
                </h5>
                <ul className="space-y-2">
                  {selectedRecord.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5 text-xs text-slate-600 dark:text-slate-350">
                      <span className="w-4.5 h-4.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* API and Integration Notes */}
              <div className="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 p-4 rounded-xl text-[10px] text-blue-700 dark:text-blue-400 leading-normal">
                <span className="font-extrabold">Surveillance integration node:</span> This diagnosis has been pushed to the regional epidemiological database. Outbreak alerts are evaluated based on temporal and geographic density algorithms.
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex justify-between items-center gap-4">
              <span className="text-[10px] text-slate-400">
                AI-Assisted screening tool. Not a clinical final diagnosis.
              </span>
              <button
                onClick={() => {
                  const printWindow = window.open('', '_blank');
                  if (!printWindow) return;
                  printWindow.document.write(`
                    <html>
                      <head>
                        <title>Clinical Screening Report - ${selectedRecord.id}</title>
                        <style>
                          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; padding: 40px; color: #1e293b; }
                          .header { border-bottom: 2px solid #3b82f6; padding-bottom: 20px; margin-bottom: 30px; }
                          .id { font-family: monospace; color: #3b82f6; font-weight: bold; font-size: 14px; }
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
                          <div class="id">${selectedRecord.id}</div>
                          <div class="title">Clinical Screening Report</div>
                          <p style="font-size: 12px; color: #64748b; margin: 5px 0 0 0;">AI-Powered Digital Epidemiologist Surveillance Network</p>
                        </div>
                        <div class="meta-grid">
                          <div class="meta-card">
                            <div class="meta-label">Diagnosis</div>
                            <div class="meta-value">${selectedRecord.disease}</div>
                          </div>
                          <div class="meta-card">
                            <div class="meta-label">Confidence</div>
                            <div class="meta-value">${selectedRecord.confidence}%</div>
                          </div>
                          <div class="meta-card">
                            <div class="meta-label">Risk Severity</div>
                            <div class="meta-value">${selectedRecord.severity}</div>
                          </div>
                        </div>
                        <div class="meta-grid" style="grid-template-columns: repeat(2, 1fr);">
                          <div class="meta-card">
                            <div class="meta-label">Imaging Type</div>
                            <div class="meta-value">${selectedRecord.scanType}</div>
                          </div>
                          <div class="meta-card">
                            <div class="meta-label">Record Date</div>
                            <div class="meta-value">${new Date(selectedRecord.date).toLocaleString()}</div>
                          </div>
                        </div>
                        <div>
                          <div class="section-title">Surveillance Recommendations</div>
                          <ul class="rec-list">
                            ${selectedRecord.recommendations.map((rec, i) => `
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
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition flex items-center space-x-1"
              >
                <FileText className="w-4 h-4" />
                <span>Export PDF</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
