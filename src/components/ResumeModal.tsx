"use client";

import React, { useState } from "react";
import { 
  X, 
  Download, 
  Briefcase, 
  GraduationCap, 
  Award,
  Mail,
  Linkedin,
  Github,
  Phone,
  MapPin,
  CheckCircle2,
  FileText,
  Eye,
  ExternalLink
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<"interactive" | "pdf">("interactive");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-obsidian-900 border border-white/15 rounded-2xl shadow-2xl p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-white/10 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-widest text-cyber-cyan font-bold">
                Official Resume
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyber-emerald/10 text-cyber-emerald border border-cyber-emerald/20">
                100% Resume-Verified
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight mt-1">
              {PORTFOLIO_DATA.personal.fullName}
            </h2>
            <p className="text-xs sm:text-sm text-mutedText font-mono mt-0.5">
              {PORTFOLIO_DATA.personal.role} • {PORTFOLIO_DATA.personal.tagline}
            </p>
          </div>

          <div className="flex items-center space-x-2">
            {/* Toggle view mode */}
            <div className="inline-flex rounded-lg bg-obsidian-950 p-1 border border-white/10 text-xs font-mono">
              <button
                onClick={() => setViewMode("interactive")}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  viewMode === "interactive" ? "bg-cyber-blue text-white" : "text-mutedText hover:text-white"
                }`}
              >
                Profile View
              </button>
              <button
                onClick={() => setViewMode("pdf")}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  viewMode === "pdf" ? "bg-cyber-blue text-white" : "text-mutedText hover:text-white"
                }`}
              >
                Official PDF
              </button>
            </div>

            {/* Download Button */}
            <a
              href={PORTFOLIO_DATA.personal.resumePdfUrl}
              download="Shaik_Mohammed_Aavez_Resume.pdf"
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-cyber-blue to-blue-600 hover:from-blue-600 hover:to-cyber-cyan rounded-lg shadow-neon-blue transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={onClose}
              className="p-1.5 text-mutedText hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* View Mode: Official PDF Iframe */}
        {viewMode === "pdf" ? (
          <div className="mt-6 w-full h-[65vh] bg-slate-950 rounded-xl overflow-hidden border border-white/10 relative">
            <iframe
              src={PORTFOLIO_DATA.personal.resumePdfUrl}
              className="w-full h-full border-0"
              title="Official Resume PDF"
            />
          </div>
        ) : (
          /* View Mode: Interactive Clean CV Body */
          <div className="mt-6 space-y-6 text-sm text-slate-300">
            {/* Contact Quick Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-obsidian-950/70 rounded-xl border border-white/5 text-xs font-mono">
              <div>
                <span className="text-mutedText block">Phone:</span>
                <span className="text-white font-medium">{PORTFOLIO_DATA.personal.phone}</span>
              </div>
              <div>
                <span className="text-mutedText block">Primary Email:</span>
                <a href={`mailto:${PORTFOLIO_DATA.personal.primaryEmail}`} className="text-cyber-cyan hover:underline">
                  {PORTFOLIO_DATA.personal.primaryEmail}
                </a>
              </div>
              <div>
                <span className="text-mutedText block">Base Location:</span>
                <span className="text-slate-200">{PORTFOLIO_DATA.personal.location}</span>
              </div>
            </div>

            {/* Professional Summary */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-cyber-cyan mb-2 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                Professional Summary
              </h3>
              <p className="text-slate-200 leading-relaxed bg-obsidian-850/60 p-4 rounded-xl border border-white/5">
                {PORTFOLIO_DATA.personal.aboutBio}
              </p>
            </div>

            {/* Work Experience */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-cyber-cyan mb-3 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                Professional Experience
              </h3>
              {PORTFOLIO_DATA.experience.map((exp, idx) => (
                <div key={idx} className="p-4 bg-obsidian-850/60 rounded-xl border border-white/5 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <h4 className="text-base font-bold text-white">
                      {exp.designation} | {exp.company}
                    </h4>
                    <span className="text-xs font-mono text-cyber-cyan">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-2 text-xs text-slate-300 list-disc list-inside">
                    {exp.responsibilities.map((res, rIdx) => (
                      <li key={rIdx} className="leading-relaxed">
                        {res}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Key Projects */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-cyber-cyan mb-3 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                Key Production &amp; Technical Projects
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {PORTFOLIO_DATA.projects.map((proj) => (
                  <div key={proj.id} className="p-3.5 bg-obsidian-850/60 rounded-xl border border-white/5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-white">{proj.name}</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyber-blue/20 text-cyber-cyan border border-cyber-blue/30">
                        {proj.badge}
                      </span>
                    </div>
                    <p className="text-xs text-mutedText mt-1.5 line-clamp-2">
                      {proj.description}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {proj.technologies.slice(0, 4).map((tech, tIdx) => (
                        <span key={tIdx} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-slate-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills Overview */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-cyber-cyan mb-3 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                Technical Competencies
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 bg-obsidian-850/60 rounded-xl border border-white/5">
                  <span className="font-semibold text-white block mb-1">Languages:</span>
                  <p className="text-mutedText">C#, TypeScript, JavaScript, SQL, Python</p>
                </div>
                <div className="p-3 bg-obsidian-850/60 rounded-xl border border-white/5">
                  <span className="font-semibold text-white block mb-1">Backend &amp; Security:</span>
                  <p className="text-mutedText">ASP.NET Core Web API / MVC, .NET 8, EF Core, ASP.NET Identity, REST APIs, JWT, RBAC, bcrypt</p>
                </div>
                <div className="p-3 bg-obsidian-850/60 rounded-xl border border-white/5">
                  <span className="font-semibold text-white block mb-1">Frontend &amp; Cloud:</span>
                  <p className="text-mutedText">Angular 19, HTML5, CSS3, Bootstrap, AWS Lambda, API Gateway, DynamoDB, S3, CI/CD</p>
                </div>
                <div className="p-3 bg-obsidian-850/60 rounded-xl border border-white/5">
                  <span className="font-semibold text-white block mb-1">Architecture &amp; Tools:</span>
                  <p className="text-mutedText">Clean Architecture, SOLID Principles, Git, Postman, Swagger/OpenAPI, SSMS, Visual Studio</p>
                </div>
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-cyber-cyan mb-2 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" />
                  Education
                </h3>
                <div className="p-3.5 bg-obsidian-850/60 rounded-xl border border-white/5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-sm">
                      {PORTFOLIO_DATA.personal.education.degree}
                    </h4>
                    <span className="text-xs font-mono text-cyber-emerald font-bold">
                      GPA: {PORTFOLIO_DATA.personal.education.gpa}
                    </span>
                  </div>
                  <p className="text-xs text-cyber-cyan font-mono mt-0.5">
                    {PORTFOLIO_DATA.personal.education.institution}
                  </p>
                  <p className="text-xs text-mutedText mt-1">
                    Period: {PORTFOLIO_DATA.personal.education.period}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-cyber-cyan mb-2 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  Key Security &amp; Database Certs
                </h3>
                <div className="p-3.5 bg-obsidian-850/60 rounded-xl border border-white/5 space-y-1">
                  <div className="text-xs font-bold text-white">
                    • Zero Trust Certified Associate (ZTCA) - Zscaler
                  </div>
                  <div className="text-xs font-bold text-white">
                    • SQL Joins Certification (Cuvette / IIT Kharagpur)
                  </div>
                  <div className="text-xs text-mutedText font-mono">
                    • Cybersecurity Virtual Internship (Network &amp; Threat Defense)
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer actions */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-4 text-xs font-mono text-mutedText">
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyber-cyan flex items-center gap-1"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn Profile
            </a>
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyber-cyan flex items-center gap-1"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-mutedText hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
            >
              Close
            </button>
            <a
              href={`mailto:${PORTFOLIO_DATA.personal.primaryEmail}?subject=Software Engineer Opportunity for Shaik Mohammed Aavez`}
              className="px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-cyber-blue to-cyber-cyan rounded-lg shadow-neon-blue transition-all"
            >
              Hire Shaik Mohammed Aavez
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
