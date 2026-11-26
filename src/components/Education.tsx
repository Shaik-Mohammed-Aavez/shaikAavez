"use client";

import React from "react";
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  BookOpen, 
  Award,
  Sparkles
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function Education() {
  const edu = PORTFOLIO_DATA.personal.education;

  return (
    <section id="education" className="py-24 relative bg-obsidian-900/60 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-blue/10 border border-cyber-blue/30 text-xs font-mono text-cyber-cyan uppercase tracking-widest mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education
          </h2>
          <p className="mt-3 text-base text-mutedText leading-relaxed">
            Formal technical education in engineering principles, data structures, and computer science systems.
          </p>
        </div>

        {/* Education Card */}
        <div className="mt-12 max-w-3xl mx-auto">
          <div className="p-6 sm:p-8 rounded-2xl bg-obsidian-850/90 border border-white/10 hover:border-cyber-cyan/40 transition-all duration-300 shadow-xl relative overflow-hidden">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="flex items-start space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyber-blue/20 to-cyber-cyan/20 border border-cyber-cyan/30 flex items-center justify-center shrink-0 text-cyber-cyan">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-cyber-cyan font-semibold">
                    Undergraduate Degree
                  </span>
                  <h3 className="text-2xl font-bold text-white tracking-tight mt-0.5">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-semibold text-slate-200 mt-1">
                    {edu.field}
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right space-y-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyber-blue/10 border border-cyber-blue/30 text-xs font-mono text-cyber-cyan">
                  <Calendar className="w-3 h-3" />
                  {edu.period}
                </span>
                <div className="text-xs font-mono text-cyber-emerald font-bold">
                  GPA: {edu.gpa}
                </div>
              </div>
            </div>

            {/* Institution Info */}
            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-mutedText">
              <div className="flex items-center gap-2 text-slate-300">
                <BookOpen className="w-4 h-4 text-cyber-cyan" />
                <span className="font-semibold text-sm">{edu.institution}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{edu.location}</span>
              </div>
            </div>

            {/* Key Academic Foundations */}
            <div className="mt-6 pt-5 border-t border-white/10">
              <span className="text-xs font-mono uppercase tracking-wider text-mutedText block mb-3">
                Core Computer Science &amp; Engineering Coursework:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                {[
                  "Data Structures & Algorithms",
                  "Relational Database Management Systems (SQL Server / RDBMS)",
                  "Object-Oriented Programming (OOP) in C#",
                  "Software Engineering & Web Application Architectures",
                  "Computer Networks & Network Security Protocols",
                  "Distributed Systems & Cloud Computing Architectures",
                ].map((course, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyber-cyan shrink-0" />
                    <span>{course}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
