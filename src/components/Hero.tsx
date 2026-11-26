"use client";

import React, { useState, useEffect } from "react";
import { 
  FileText, 
  ArrowRight, 
  Send, 
  Sparkles, 
  ShieldCheck, 
  Database, 
  Layers, 
  Cpu, 
  Terminal, 
  MapPin, 
  CheckCircle2,
  Code2,
  Server,
  Cloud,
  BrainCircuit,
  Download
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface HeroProps {
  onOpenResume: () => void;
}

const ROLES = [
  "FULL STACK SOFTWARE ENGINEER",
  "ASP.NET CORE & .NET 8 SPECIALIST",
  "ANGULAR 19 FRONTEND DEVELOPER",
  "CLEAN ARCHITECTURE PRACTITIONER",
  "AWS SERVERLESS & SQL ARCHITECT",
  "AI / NLP MACHINE LEARNING BUILDER",
];

export default function Hero({ onOpenResume }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting && displayedText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    } else {
      const delta = isDeleting ? 35 : 75;
      timer = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting
            ? currentRole.substring(0, prev.length - 1)
            : currentRole.substring(0, prev.length + 1)
        );
      }, delta);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-[95vh] pt-32 pb-20 flex items-center justify-center overflow-hidden cyber-bg">
      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 cyber-grid-overlay pointer-events-none" />

      {/* Ambient Neon Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-blue/20 rounded-full blur-[130px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-cyan/20 rounded-full blur-[130px] pointer-events-none animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Role, Intro & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Beacon */}
            <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-obsidian-800/90 border border-cyber-cyan/30 text-xs font-mono shadow-sm shadow-cyber-cyan/10 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-emerald opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-emerald" />
              </span>
              <span className="text-white font-medium">AVAILABLE FOR OPPORTUNITIES</span>
              <span className="text-mutedText">•</span>
              <span className="text-cyber-cyan font-semibold">IMMEDIATE JOINER (0 DAYS NOTICE)</span>
            </div>

            {/* Main Greeting & Name */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight">
              HI, I&apos;M{" "}
              <span className="bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent block sm:inline">
                SHAIK MOHAMMED AAVEZ
              </span>
            </h1>

            {/* Animated Typing Title */}
            <div className="mt-3 sm:mt-4 min-h-[48px] sm:min-h-[56px] flex items-center">
              <span className="text-xl sm:text-2xl md:text-3xl font-extrabold font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-cyber-cyan to-teal-300">
                {displayedText}
              </span>
              <span className="w-1 h-7 sm:h-8 bg-cyber-cyan ml-1.5 animate-pulse inline-block" />
            </div>

            {/* Supporting Text from Official Resume */}
            <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {PORTFOLIO_DATA.personal.heroSupportingText}
            </p>

            {/* Location & Experience Quick Pills */}
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-mono text-mutedText">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
                <MapPin className="w-3.5 h-3.5 text-cyber-cyan" />
                <span>Hyderabad, India • Open Across India & Remote</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
                <ShieldCheck className="w-3.5 h-3.5 text-cyber-emerald" />
                <span>1 Year Exp @ MyTechin Technologies</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              {/* Direct PDF Resume Download */}
              <a
                href={PORTFOLIO_DATA.personal.resumePdfUrl}
                download="Shaik_Mohammed_Aavez_Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-cyber-blue to-blue-600 hover:from-blue-600 hover:to-cyber-cyan rounded-xl shadow-neon-blue transition-all duration-300 hover:shadow-neon-cyan group"
              >
                <Download className="w-4 h-4 text-cyber-cyan group-hover:scale-110 transition-transform" />
                <span>Download Resume (PDF)</span>
              </a>

              {/* View Online Resume Modal */}
              <button
                onClick={onOpenResume}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-5 py-3.5 text-sm font-bold text-white bg-white/10 hover:bg-white/15 border border-white/20 hover:border-cyber-cyan/50 rounded-xl transition-all duration-300 shadow-lg group"
              >
                <FileText className="w-4 h-4 text-cyber-cyan" />
                <span>View CV Profile</span>
              </button>

              {/* View Projects Button */}
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-3.5 text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/5 rounded-xl border border-transparent hover:border-white/10 transition-colors"
              >
                <span>Key Projects</span>
                <ArrowRight className="w-4 h-4 text-cyber-cyan" />
              </a>
            </div>

            {/* Core Tech Stack Micro Bar */}
            <div className="mt-10 pt-6 border-t border-white/10 w-full">
              <span className="text-[11px] font-mono uppercase tracking-wider text-mutedText block mb-2.5">
                Core Production Technologies
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { name: "ASP.NET Core", tag: ".NET 8" },
                  { name: "C#", tag: "Backend" },
                  { name: "Angular 19", tag: "Frontend" },
                  { name: "SQL Server", tag: "RDBMS" },
                  { name: "AWS Lambda", tag: "Serverless" },
                  { name: "JWT & RBAC", tag: "Security" },
                  { name: "Python", tag: "NLP / LSTM" },
                ].map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-obsidian-800/80 border border-white/10 text-xs font-mono text-slate-200"
                  >
                    <span className="text-cyber-cyan font-bold">{item.name}</span>
                    <span className="text-[10px] text-mutedText">({item.tag})</span>
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Obsidian Code Visualizer Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glow Halo */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyber-blue via-cyber-cyan to-indigo-500 opacity-25 blur-xl group-hover:opacity-40 transition-opacity" />

              {/* Glass Terminal Card */}
              <div className="relative rounded-2xl bg-obsidian-900/90 border border-white/15 backdrop-blur-xl shadow-2xl overflow-hidden">
                
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-obsidian-950/90 border-b border-white/10">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                  </div>
                  <div className="text-[11px] font-mono text-mutedText flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-cyber-cyan" />
                    <span>ShaikMohammedAavez.cs</span>
                  </div>
                  <div className="text-[10px] font-mono text-cyber-emerald bg-cyber-emerald/10 px-2 py-0.5 rounded border border-cyber-emerald/20">
                    Compiled .NET 8
                  </div>
                </div>

                {/* Interactive Code Body */}
                <div className="p-4 sm:p-5 font-mono text-xs leading-relaxed overflow-x-auto text-slate-300 code-container">
                  <p className="text-slate-500">// Shaik Mohammed Aavez • Resume Verified</p>
                  <p className="text-slate-500">// Full Stack Software Engineer</p>
                  <p className="mt-2">
                    <span className="text-purple-400">namespace</span>{" "}
                    <span className="text-amber-300">MyTechin.ProductionSolutions</span>;
                  </p>
                  <p className="mt-2">
                    <span className="text-purple-400">public class</span>{" "}
                    <span className="text-cyan-300 font-semibold">FullStackSoftwareEngineer</span>
                  </p>
                  <p className="text-slate-400">&#123;</p>
                  <div className="pl-4 space-y-1">
                    <p>
                      <span className="text-blue-400">public string</span> Name &#61;{" "}
                      <span className="text-emerald-300">&quot;Shaik Mohammed Aavez&quot;</span>;
                    </p>
                    <p>
                      <span className="text-blue-400">public string</span> Role &#61;{" "}
                      <span className="text-emerald-300">&quot;Full Stack Software Engineer&quot;</span>;
                    </p>
                    <p>
                      <span className="text-blue-400">public string</span> Company &#61;{" "}
                      <span className="text-emerald-300">&quot;MyTechin Technologies, Hyderabad&quot;</span>;
                    </p>
                    <p>
                      <span className="text-blue-400">public string</span> NoticePeriod &#61;{" "}
                      <span className="text-emerald-400 font-bold">&quot;0 Days (Immediate Joiner)&quot;</span>;
                    </p>
                    <p className="mt-2 text-slate-500">// Production Live Deliverables</p>
                    <p>
                      <span className="text-blue-400">public string[]</span> LiveProducts &#61; &#123;
                    </p>
                    <div className="pl-4 text-emerald-300">
                      &quot;BILLIT: GST Billing &amp; Inventory&quot;,
                      <br />
                      &quot;CyberKhan: Enterprise IAM&quot;
                    </div>
                    <p>&#125;;</p>

                    <p className="mt-2 text-slate-500">// Production Impact</p>
                    <p>
                      <span className="text-blue-400">public var</span> Impact &#61; <span className="text-purple-400">new</span> &#123;
                    </p>
                    <div className="pl-4 text-slate-300">
                      ClientsServed &#61; <span className="text-amber-400">10</span>,
                      <br />
                      ManualBillingEffortCut &#61; <span className="text-amber-400">&quot;~60%&quot;</span>,
                      <br />
                      LstmClassifierPrecision &#61; <span className="text-amber-400">&quot;98.2%&quot;</span>
                    </div>
                    <p>&#125;;</p>
                  </div>
                  <p className="text-slate-400 mt-1">&#125;</p>
                </div>

                {/* Terminal Status Footer */}
                <div className="px-4 py-3 bg-obsidian-950/70 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-mutedText">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-cyber-cyan" />
                    <span>Clean Architecture • SOLID • Agile</span>
                  </div>
                  <span className="text-cyber-cyan">Ready to Deploy</span>
                </div>

              </div>

              {/* Floating Quick Stat Badge */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 p-3.5 bg-obsidian-900/95 border border-white/15 rounded-xl shadow-xl flex items-center space-x-3 backdrop-blur-md">
                <div className="w-9 h-9 rounded-lg bg-cyber-blue/20 text-cyber-cyan flex items-center justify-center font-bold">
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">2 Production SaaS Products</div>
                  <div className="text-[10px] text-mutedText font-mono">10+ Business Clients Served</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
