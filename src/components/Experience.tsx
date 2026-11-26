"use client";

import React from "react";
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Layers, 
  Server, 
  Building2,
  Terminal,
  TrendingUp,
  ShieldCheck
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-obsidian-900/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-blue/10 border border-cyber-blue/30 text-xs font-mono text-cyber-cyan uppercase tracking-widest mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Commercial Track Record</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional Experience
          </h2>
          <p className="mt-3 text-base text-mutedText leading-relaxed">
            Verified production engineering at MyTechin Technologies, Hyderabad.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="mt-16 max-w-4xl mx-auto relative">
          
          {PORTFOLIO_DATA.experience.map((item, index) => (
            <div key={index} className="relative mb-12 last:mb-0">
              
              {/* Main Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-obsidian-850/90 border border-white/10 shadow-2xl relative overflow-hidden group hover:border-cyber-cyan/40 transition-all duration-300">
                
                {/* Glow Accent Top Right */}
                <div className="absolute -top-12 -right-12 w-44 h-44 bg-cyber-blue/10 rounded-full blur-2xl pointer-events-none group-hover:bg-cyber-cyan/15 transition-colors" />

                {/* Company & Role Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-white/10">
                  <div className="flex items-start space-x-3.5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-blue/20 to-cyber-cyan/20 border border-cyber-cyan/30 flex items-center justify-center shrink-0 text-cyber-cyan">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-cyber-cyan font-semibold">
                        {item.company}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5">
                        {item.designation}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs font-mono text-mutedText">
                        <span className="flex items-center gap-1 text-slate-300">
                          <Calendar className="w-3.5 h-3.5 text-cyber-cyan" />
                          {item.period} ({item.duration})
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {item.location} ({item.workMode})
                        </span>
                        <span>•</span>
                        <span className="text-cyber-emerald bg-cyber-emerald/10 px-2 py-0.5 rounded border border-cyber-emerald/20 font-semibold">
                          {item.employmentType}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Summary narrative */}
                <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {item.summary}
                </p>

                {/* Exact Verified Responsibilities from Resume */}
                <div className="mt-6">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-cyber-cyan mb-3 flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5" />
                    Verified Commercial Responsibilities &amp; Impact
                  </h4>
                  <ul className="space-y-3">
                    {item.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-200 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-cyber-cyan shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Pills */}
                <div className="mt-8 pt-5 border-t border-white/10">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-mutedText block mb-2.5">
                    Production Stack Utilized:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {item.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-slate-200 hover:border-cyber-cyan/40 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
