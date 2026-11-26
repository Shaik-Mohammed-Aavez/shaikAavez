"use client";

import React from "react";
import { 
  Briefcase, 
  Layers, 
  Database, 
  Globe, 
  ShieldCheck, 
  CheckCircle2, 
  MapPin, 
  GraduationCap, 
  Clock, 
  Award,
  Terminal,
  Code2,
  TrendingUp,
  BrainCircuit,
  Cloud
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function About() {
  return (
    <section id="about" className="py-24 relative bg-obsidian-900/60 border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-blue/10 border border-cyber-blue/30 text-xs font-mono text-cyber-cyan uppercase tracking-widest mb-3">
            <Code2 className="w-3.5 h-3.5" />
            <span>Professional Profile & Engineering Rigor</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About Shaik Mohammed Aavez
          </h2>
          <p className="mt-3 text-base text-mutedText leading-relaxed">
            Full Stack Software Engineer with 1 year of commercial experience delivering production web applications on the .NET and Angular stack.
          </p>
        </div>

        {/* Core Metric Counter Cards from Official Resume */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {PORTFOLIO_DATA.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-obsidian-850/80 border border-white/10 glass-panel-hover text-center flex flex-col items-center justify-center"
            >
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-cyan">
                {metric.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm font-semibold text-white">
                {metric.label}
              </div>
              <div className="text-[11px] font-mono text-mutedText mt-0.5">
                {metric.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Narrative Journey */}
          <div className="lg:col-span-7 space-y-6 text-slate-300 leading-relaxed text-base">
            <div className="p-6 rounded-2xl bg-obsidian-850/70 border border-white/10 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-cyber-cyan" />
                Professional Summary & Track Record
              </h3>
              <p>
                {PORTFOLIO_DATA.personal.aboutBio}
              </p>
              <div className="pt-2 border-t border-white/5 space-y-2 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyber-emerald shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">BILLIT:</strong> Architected the core billing engine (GST calculation, POS, inventory, analytics dashboard), cutting manual billing effort by ~60% and reducing invoice processing time from 15 minutes to under 3 minutes per entry.
                  </span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyber-emerald shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">CyberKhan:</strong> Engineered a centralized enterprise IAM authentication layer on ASP.NET Core Web API with JWT access/refresh token rotation and 3-tier RBAC with 0 reported auth vulnerabilities.
                  </span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyber-emerald shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Code Quality:</strong> Applied Clean Architecture, SOLID principles, and dependency injection across both production codebases within Agile sprints, reducing bug turnaround time by ~40%.
                  </span>
                </div>
              </div>
            </div>

            {/* Availability & Location Callout */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-cyber-blue/10 via-obsidian-800 to-cyber-cyan/10 border border-cyber-cyan/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-cyber-cyan block mb-1">
                  Availability Status
                </span>
                <span className="text-white font-bold text-base block">
                  Immediately Available (0 Days Notice Period)
                </span>
                <span className="text-xs text-mutedText flex items-center gap-1.5 mt-0.5 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-cyber-cyan" />
                  Location: Hyderabad, India • Open Across India &amp; Remote
                </span>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center space-x-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-cyber-blue hover:bg-blue-600 rounded-lg shadow-neon-blue transition-all whitespace-nowrap"
              >
                <span>Connect with Aavez</span>
              </a>
            </div>
          </div>

          {/* Right Column: Key Engineering Pillars */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-widest text-cyber-cyan mb-2">
              Core Engineering Competencies
            </h3>

            {[
              {
                icon: Layers,
                title: "Clean Architecture & SOLID Principles",
                desc: "Strict separation of Domain, Application, Infrastructure, and Presentation layers, ensuring testable dependency-injected micro-modules.",
              },
              {
                icon: Database,
                title: "Normalized SQL Server & EF Core",
                desc: "Stored procedures, indexing, triggers, complex joins (Cuvette certified), and database migration workflows with Entity Framework Core.",
              },
              {
                icon: Globe,
                title: "Secure REST APIs & Swagger Documentation",
                desc: "Authored Swagger/OpenAPI documentation for 25+ REST endpoints with JWT access/refresh token rotation and 3-tier role authorization.",
              },
              {
                icon: ShieldCheck,
                title: "Zero Trust & Cyber Defense",
                desc: "Certified Zero Trust Associate (ZTCA - Zscaler) with hands-on virtual internship experience in threat analysis, log forensics, and phishing defense.",
              },
              {
                icon: Cloud,
                title: "AWS Serverless & Cloud Infrastructure",
                desc: "Constructed high-concurrency serverless REST backends with AWS Lambda, API Gateway, DynamoDB, S3, and strict least-privilege IAM roles.",
              },
            ].map((pillar, pIdx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pIdx}
                  className="p-4 rounded-xl bg-obsidian-850/60 border border-white/5 hover:border-cyber-cyan/30 transition-all flex items-start space-x-3.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyber-blue/15 border border-cyber-blue/30 text-cyber-cyan flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{pillar.title}</h4>
                    <p className="text-xs text-mutedText mt-1 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}
