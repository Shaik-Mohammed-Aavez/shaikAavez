"use client";

import React, { useState } from "react";
import { 
  Code2, 
  Server, 
  Layers, 
  Database, 
  Wrench, 
  CheckCircle2, 
  Sparkles,
  Cpu,
  Globe,
  Terminal,
  Filter,
  Send,
  FileSpreadsheet,
  GitBranch,
  Github,
  Monitor,
  ShieldCheck,
  Key,
  Network,
  Layout,
  Smartphone,
  Grid,
  Palette,
  FileCode,
  Binary,
  HardDrive
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const ICON_MAP: Record<string, React.ElementType> = {
  Code2,
  Server,
  Globe,
  Database,
  Filter,
  Network,
  Key,
  ShieldCheck,
  Layers,
  FileCode,
  Sparkles,
  Layout,
  Palette,
  Grid,
  Smartphone,
  Binary,
  Cpu,
  HardDrive,
  Monitor,
  Terminal,
  GitBranch,
  Github,
  Send,
  FileSpreadsheet,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...PORTFOLIO_DATA.skillCategories.map((c) => c.title)];

  const filteredCategories = activeCategory === "All"
    ? PORTFOLIO_DATA.skillCategories
    : PORTFOLIO_DATA.skillCategories.filter((c) => c.title === activeCategory);

  return (
    <section id="skills" className="py-24 relative bg-obsidian-950/70 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-xs font-mono text-cyber-cyan uppercase tracking-widest mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Categorized Technical Skills
          </h2>
          <p className="mt-3 text-base text-mutedText leading-relaxed">
            Technologies, frameworks, databases and enterprise tools validated through production implementation.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-cyber-blue to-blue-600 text-white shadow-neon-blue border border-cyber-cyan/30"
                  : "bg-obsidian-900/80 text-mutedText hover:text-white hover:bg-obsidian-800 border border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill Category Cards Grid */}
        <div className="mt-12 space-y-12">
          {filteredCategories.map((category, catIdx) => (
            <div key={catIdx} className="space-y-4">
              
              {/* Category Subheading */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-white/10 pb-3">
                <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-cyber-cyan inline-block shadow-neon-cyan" />
                  {category.title}
                </h3>
                <p className="text-xs font-mono text-mutedText mt-1 sm:mt-0">
                  {category.description}
                </p>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {category.skills.map((skill, sIdx) => {
                  const Icon = ICON_MAP[skill.iconName] || Code2;
                  return (
                    <div
                      key={sIdx}
                      className="p-4 rounded-xl bg-obsidian-850/70 border border-white/5 hover:border-cyber-cyan/40 hover:bg-obsidian-800/90 transition-all duration-300 group shadow-sm hover:shadow-neon-cyan/10"
                    >
                      <div className="flex items-start justify-between">
                        <div className="w-10 h-10 rounded-lg bg-cyber-blue/15 border border-cyber-blue/30 text-cyber-cyan flex items-center justify-center group-hover:scale-105 transition-transform">
                          <Icon className="w-5 h-5" />
                        </div>
                        {skill.verified && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-cyber-emerald bg-cyber-emerald/10 border border-cyber-emerald/20 px-2 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3" />
                            Verified
                          </span>
                        )}
                      </div>

                      <div className="mt-3">
                        <h4 className="text-sm font-bold text-white group-hover:text-cyber-cyan transition-colors">
                          {skill.name}
                        </h4>
                        <p className="text-xs text-mutedText font-mono mt-0.5">
                          {skill.level}
                        </p>
                      </div>

                      {/* Micro Progress Indicator */}
                      <div className="mt-3 w-full bg-obsidian-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                        <div className="bg-gradient-to-r from-cyber-blue to-cyber-cyan h-full rounded-full w-full group-hover:opacity-100 opacity-70 transition-opacity" />
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          ))}
        </div>

        {/* Skill Experience Note */}
        <div className="mt-14 p-4 rounded-xl bg-obsidian-900/60 border border-white/10 text-center max-w-2xl mx-auto">
          <p className="text-xs text-mutedText font-mono leading-relaxed">
            <span className="text-cyber-cyan font-bold">Integrity Notice:</span> Skills listed accurately reflect commercial codebase exposure at MYTECHIN Software Solutions and academic project execution. No unverified technologies are exaggerated.
          </p>
        </div>

      </div>
    </section>
  );
}
