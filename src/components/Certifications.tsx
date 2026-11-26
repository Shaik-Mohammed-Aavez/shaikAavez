"use client";

import React, { useState } from "react";
import { 
  Award, 
  CheckCircle2, 
  FileText, 
  Download, 
  ExternalLink, 
  X, 
  Calendar, 
  ShieldCheck,
  Binary,
  Lock,
  Terminal,
  Layers,
  Globe
} from "lucide-react";
import { PORTFOLIO_DATA, CertificationItem } from "@/data/portfolioData";

export default function Certifications() {
  const [showCertModal, setShowCertModal] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filterTabs = ["All", "Security", "Database", "Cybersecurity", "Frontend"];

  const filteredCerts = activeFilter === "All"
    ? PORTFOLIO_DATA.certifications
    : PORTFOLIO_DATA.certifications.filter((c) => c.category === activeFilter);

  const getCertIcon = (category: string) => {
    switch (category) {
      case "Security":
        return <Lock className="w-5 h-5 text-cyber-cyan" />;
      case "Database":
        return <Binary className="w-5 h-5 text-cyber-blue" />;
      case "Cybersecurity":
        return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      default:
        return <Layers className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <section id="certifications" className="py-24 relative bg-obsidian-950/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-emerald/10 border border-cyber-emerald/30 text-xs font-mono text-cyber-emerald uppercase tracking-widest mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Credentials, Internships & Security Certifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Verified Certifications & Internships
          </h2>
          <p className="mt-3 text-base text-mutedText leading-relaxed">
            Industry accreditations from Zscaler, Cuvette / IIT Kharagpur alumni, and specialized cybersecurity & frontend internships.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeFilter === tab
                  ? "bg-gradient-to-r from-cyber-blue to-blue-600 text-white shadow-neon-blue border border-cyber-cyan/30"
                  : "bg-obsidian-900/80 text-mutedText hover:text-white hover:bg-obsidian-800 border border-white/5"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {filteredCerts.map((cert, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-obsidian-850/90 border border-white/10 hover:border-cyber-cyan/40 hover:bg-obsidian-800/90 transition-all duration-300 shadow-xl flex flex-col justify-between group"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                  <div className="flex items-start space-x-3.5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-cyber-blue/20 to-cyber-cyan/20 border border-cyber-cyan/30 flex items-center justify-center shrink-0">
                      {getCertIcon(cert.category)}
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-cyber-cyan font-semibold block">
                        {cert.issuer}
                      </span>
                      <h3 className="text-lg font-bold text-white group-hover:text-cyber-cyan transition-colors tracking-tight mt-0.5">
                        {cert.title}
                      </h3>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyber-emerald/10 border border-cyber-emerald/20 text-cyber-emerald text-[11px] font-mono font-medium shrink-0">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </span>
                </div>

                {/* Description */}
                <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {cert.description}
                </p>

                {/* Meta details if available */}
                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-mono text-mutedText">
                  <span className="flex items-center gap-1 text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-cyber-cyan" />
                    {cert.issueDate}
                  </span>
                  {cert.certificateId && (
                    <>
                      <span>•</span>
                      <span className="text-cyber-cyan">ID: {cert.certificateId}</span>
                    </>
                  )}
                  {cert.conductedBy && (
                    <>
                      <span>•</span>
                      <span className="text-slate-400">{cert.conductedBy}</span>
                    </>
                  )}
                </div>

                {/* Skills tags */}
                <div className="mt-4 pt-3.5 border-t border-white/5 flex flex-wrap gap-1.5">
                  {cert.skillsCovered.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[10px] sm:text-[11px] font-mono text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button if PDF is available */}
              {cert.pdfUrl && (
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-mutedText">
                    Official IIT Alumni Certificate
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setShowCertModal(cert.pdfUrl!)}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 text-cyber-cyan" />
                      <span>Preview PDF</span>
                    </button>
                    <a
                      href={cert.pdfUrl}
                      download="Shaik_Mohammed_Aavez_SQL_Certificate.pdf"
                      className="inline-flex items-center space-x-1 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white bg-cyber-blue hover:bg-blue-600 rounded-lg shadow-neon-blue transition-all"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>

      {/* Certificate Preview Modal */}
      {showCertModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setShowCertModal(null)}
        >
          <div 
            className="relative w-full max-w-4xl h-[85vh] bg-obsidian-900 border border-white/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-obsidian-950 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4 text-cyber-cyan" />
                <span className="text-xs font-bold text-white">
                  Official Cuvette SQL Joins Certificate • Shaik Mohammed Aavez
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <a
                  href={showCertModal}
                  download="Shaik_Mohammed_Aavez_SQL_Certificate.pdf"
                  className="p-1.5 text-xs text-cyber-cyan hover:bg-white/10 rounded-lg flex items-center gap-1 font-mono"
                >
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Save PDF</span>
                </a>
                <button
                  onClick={() => setShowCertModal(null)}
                  className="p-1.5 text-mutedText hover:text-white hover:bg-white/10 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Embedded Iframe */}
            <div className="flex-1 w-full bg-slate-950 relative">
              <iframe
                src={showCertModal}
                className="w-full h-full border-0"
                title="Certificate PDF Viewer"
              />
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
