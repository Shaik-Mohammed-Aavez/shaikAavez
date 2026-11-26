"use client";

import React from "react";
import Link from "next/link";
import { 
  ArrowUp, 
  Linkedin, 
  Github, 
  Mail, 
  Phone,
  FileText
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-obsidian-950 text-slate-400 py-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand & Title */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Link href="#home" className="flex items-center space-x-2.5 text-white">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyber-blue to-cyber-cyan p-[1px]">
                <div className="w-full h-full bg-obsidian-900 rounded-[7px] flex items-center justify-center font-mono font-bold text-cyber-cyan text-xs">
                  SA
                </div>
              </div>
              <span className="font-bold text-base text-white">
                {PORTFOLIO_DATA.personal.fullName}
              </span>
            </Link>
            <p className="text-xs font-mono text-mutedText mt-1.5">
              {PORTFOLIO_DATA.personal.role} • Immediate Joiner (0 Days Notice)
            </p>
            <p className="text-[11px] font-mono text-slate-500 mt-0.5">
              Hyderabad, India • {PORTFOLIO_DATA.personal.phone}
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-mono">
            <a href="#about" className="hover:text-cyber-cyan transition-colors">About</a>
            <a href="#skills" className="hover:text-cyber-cyan transition-colors">Skills</a>
            <a href="#experience" className="hover:text-cyber-cyan transition-colors">Experience</a>
            <a href="#projects" className="hover:text-cyber-cyan transition-colors">Projects</a>
            <a href="#github" className="hover:text-cyber-cyan transition-colors">GitHub</a>
            <a href="#certifications" className="hover:text-cyber-cyan transition-colors">Certifications</a>
            <a href="#contact" className="hover:text-cyber-cyan transition-colors">Contact</a>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center space-x-3">
            <a
              href={PORTFOLIO_DATA.personal.resumePdfUrl}
              download="Shaik_Mohammed_Aavez_Resume.pdf"
              className="p-2 text-cyber-cyan hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
              title="Download Resume (PDF)"
            >
              <FileText className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-mutedText hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-mutedText hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2 text-cyber-cyan hover:text-white bg-white/5 hover:bg-cyber-blue/30 border border-white/10 rounded-lg transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500 gap-3 text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {PORTFOLIO_DATA.personal.fullName}. All rights reserved.
          </p>
          <p>
            ASP.NET Core • Angular 19 • SQL Server • AWS Serverless • Clean Architecture
          </p>
        </div>
      </div>
    </footer>
  );
}
