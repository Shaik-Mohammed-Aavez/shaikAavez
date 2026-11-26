"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Layers, 
  ExternalLink, 
  CheckCircle2, 
  Terminal, 
  Sparkles, 
  X, 
  Server, 
  Cloud,
  Cpu,
  BrainCircuit,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  Globe
} from "lucide-react";
import { PORTFOLIO_DATA, Project } from "@/data/portfolioData";

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "features" | "metrics" | "tech">("overview");

  const filterOptions = [
    "All",
    "Production .NET & Angular",
    "Cloud & Serverless",
    "AI / ML & Python",
    "Frontend & Web Apps",
  ];

  const filteredProjects = selectedFilter === "All"
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.filter((p) => p.category === selectedFilter);

  const openProjectDetails = (project: Project) => {
    setActiveModalProject(project);
    setActiveTab("overview");
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Production .NET & Angular":
        return <Server className="w-3.5 h-3.5 text-cyber-blue" />;
      case "Cloud & Serverless":
        return <Cloud className="w-3.5 h-3.5 text-cyber-cyan" />;
      case "AI / ML & Python":
        return <BrainCircuit className="w-3.5 h-3.5 text-purple-400" />;
      default:
        return <Globe className="w-3.5 h-3.5 text-emerald-400" />;
    }
  };

  return (
    <section id="projects" className="py-24 relative bg-obsidian-950/90 border-b border-white/5 cyber-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-xs font-mono text-cyber-cyan uppercase tracking-widest mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Verified Production & Engineering Systems</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Key Software Projects
          </h2>
          <p className="mt-3 text-base text-mutedText leading-relaxed">
            Enterprise products delivered at MyTechin Technologies, cloud architectures on AWS, deep learning NLP pipelines, and interactive web applications.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelectedFilter(opt)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                selectedFilter === opt
                  ? "bg-gradient-to-r from-cyber-blue to-blue-600 text-white shadow-neon-blue border border-cyber-cyan/30"
                  : "bg-obsidian-900/80 text-mutedText hover:text-white hover:bg-obsidian-800 border border-white/5"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-obsidian-850/80 border border-white/10 hover:border-cyber-cyan/40 hover:bg-obsidian-800/90 transition-all duration-300 flex flex-col justify-between overflow-hidden group shadow-xl hover:shadow-neon-cyan/10"
            >
              {/* Card Header & Visual */}
              <div>
                {/* Visual Banner if present */}
                {project.image ? (
                  <div className="relative h-48 w-full overflow-hidden bg-obsidian-950 border-b border-white/10">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-transparent to-transparent opacity-80" />
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyber-blue/85 backdrop-blur-md text-white border border-cyber-cyan/30 shadow-neon-blue">
                        <Sparkles className="w-3.5 h-3.5 text-cyber-cyan" />
                        {project.badge}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 pb-0 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-obsidian-900 text-cyber-cyan border border-white/10">
                      {getCategoryIcon(project.category)}
                      {project.badge}
                    </span>
                    <span className="text-[10px] font-mono text-mutedText truncate max-w-[150px]">
                      {project.companyOrType}
                    </span>
                  </div>
                )}

                {/* Content Body */}
                <div className="p-5 sm:p-6">
                  {project.image && (
                    <div className="text-[11px] font-mono text-cyber-cyan mb-1">
                      {project.companyOrType}
                    </div>
                  )}

                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyber-cyan transition-colors tracking-tight line-clamp-1">
                    {project.name}
                  </h3>
                  
                  <p className="text-xs font-mono text-mutedText mt-1 line-clamp-1">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Highlights / Metrics Pill Box */}
                  {project.metricsOrHighlights && project.metricsOrHighlights.length > 0 && (
                    <div className="mt-3.5 p-2.5 rounded-xl bg-obsidian-950/80 border border-white/5 space-y-1">
                      {project.metricsOrHighlights.slice(0, 2).map((m, mIdx) => (
                        <div key={mIdx} className="flex items-center space-x-2 text-[11px] font-mono text-cyber-cyan">
                          <Zap className="w-3 h-3 text-amber-400 shrink-0" />
                          <span className="truncate">{m}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Feature Highlights (top 2) */}
                  <div className="mt-3.5 space-y-1">
                    {project.keyFeatures.slice(0, 2).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center space-x-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyber-cyan shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technology Badges */}
                  <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[10px] sm:text-[11px] font-mono text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-mutedText">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-5 sm:p-6 pt-0">
                <button
                  onClick={() => openProjectDetails(project)}
                  className="w-full inline-flex items-center justify-center space-x-2 py-2 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-cyber-blue border border-white/15 hover:border-cyber-cyan/40 transition-all duration-200 group-hover:shadow-neon-blue"
                >
                  <span>Explore Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Enterprise Notice */}
        <div className="mt-14 p-4 rounded-xl bg-obsidian-900/60 border border-white/10 text-center max-w-3xl mx-auto">
          <p className="text-xs text-mutedText font-mono leading-relaxed">
            <span className="text-cyber-cyan font-bold">Production Accuracy:</span> Projects listed directly reflect Mohammed Aavez&apos;s verified production deliverables at MyTechin Technologies, cloud architectures on AWS, machine learning models, and client-side web platforms.
          </p>
        </div>

      </div>

      {/* Deep-Dive Project Modal */}
      {activeModalProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveModalProject(null)}
        >
          <div 
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-obsidian-900 border border-white/15 rounded-2xl shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-5 border-b border-white/10">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-cyber-cyan">
                  {activeModalProject.badge} • {activeModalProject.companyOrType}
                </span>
                <h3 className="text-2xl font-bold text-white tracking-tight mt-1">
                  {activeModalProject.name}
                </h3>
                <p className="text-xs font-mono text-mutedText mt-0.5">
                  {activeModalProject.subtitle}
                </p>
              </div>
              <button
                onClick={() => setActiveModalProject(null)}
                className="p-1.5 text-mutedText hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex space-x-2 mt-5 border-b border-white/10 pb-2">
              {[
                { id: "overview", label: "Overview" },
                { id: "features", label: "Key Features" },
                { id: "metrics", label: "Impact & Highlights" },
                { id: "tech", label: "Technology Stack" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors ${
                    activeTab === tab.id
                      ? "bg-cyber-blue text-white shadow-neon-blue"
                      : "text-mutedText hover:text-white hover:bg-white/5"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Modal Tab Content */}
            <div className="mt-6 text-sm text-slate-300 leading-relaxed">
              
              {activeTab === "overview" && (
                <div className="space-y-4">
                  <p className="text-base text-slate-200">
                    {activeModalProject.detailedOverview}
                  </p>
                  <p className="text-slate-400">
                    {activeModalProject.description}
                  </p>
                  <div className="p-4 rounded-xl bg-obsidian-950 border border-white/5 mt-4">
                    <span className="text-xs font-mono text-cyber-cyan block mb-1">
                      System Classification:
                    </span>
                    <span className="text-xs text-white">
                      {activeModalProject.isEnterprise
                        ? "Production Enterprise Platform deployed and serving clients at MyTechin Technologies."
                        : "High-Performance Technical Solution built with modern software architecture."}
                    </span>
                  </div>
                </div>
              )}

              {activeTab === "features" && (
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-cyber-cyan mb-2">
                    Verified Implemented Functionality:
                  </h4>
                  <ul className="space-y-2">
                    {activeModalProject.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-cyber-cyan shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === "metrics" && (
                <div className="space-y-4">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-cyber-cyan mb-2">
                    Performance Metrics & Architectural Highlights:
                  </h4>
                  <div className="space-y-2.5">
                    {activeModalProject.metricsOrHighlights.map((arch, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-obsidian-950/70 border border-white/5 flex items-start space-x-3">
                        <TrendingUp className="w-4 h-4 text-cyber-blue shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-slate-300 font-medium">{arch}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "tech" && (
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-cyber-cyan mb-2">
                    Complete Technology & Framework Stack:
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {activeModalProject.technologies.map((t, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-obsidian-950 border border-white/5 text-xs font-mono text-slate-200 flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-mono text-mutedText">
                Shaik Mohammed Aavez • Portfolio
              </span>
              <button
                onClick={() => setActiveModalProject(null)}
                className="px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              >
                Close Window
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
