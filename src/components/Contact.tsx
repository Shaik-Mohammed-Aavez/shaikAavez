"use client";

import React, { useState } from "react";
import { 
  Send, 
  Mail, 
  Phone,
  Linkedin, 
  Github, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  ShieldCheck,
  Copy,
  Check,
  Download,
  FileText
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.primaryEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      const mailtoUrl = `mailto:${PORTFOLIO_DATA.personal.primaryEmail}?subject=${encodeURIComponent(
        formData.subject || "Full Stack Software Engineer Opportunity for Shaik Mohammed Aavez"
      )}&body=${encodeURIComponent(
        `From: ${formData.name} (${formData.email})\n\nMessage:\n${formData.message}`
      )}`;
      window.location.href = mailtoUrl;
    }, 600);
  };

  return (
    <section id="contact" className="py-24 relative bg-obsidian-950 border-b border-white/5 cyber-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-blue/10 border border-cyber-blue/30 text-xs font-mono text-cyber-cyan uppercase tracking-widest mb-3">
            <Send className="w-3.5 h-3.5" />
            <span>Connect &amp; Collaborate</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Get In Touch
          </h2>
          <p className="mt-3 text-base text-mutedText leading-relaxed">
            Interested in hiring a dedicated Full Stack Software Engineer? I am immediately available for developer roles across India and remote.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Quick Status Pill */}
            <div className="p-6 rounded-2xl bg-obsidian-900/90 border border-cyber-cyan/30 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-widest text-cyber-cyan font-bold">
                  Employment Status
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyber-emerald/10 text-cyber-emerald border border-cyber-emerald/20 text-xs font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-emerald animate-ping" />
                  Immediate Joiner (0 Days Notice)
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Available for Software Engineering Roles
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Actively seeking full-time opportunities as a Full Stack .NET Developer, Backend C# Engineer, or Angular Frontend Engineer.
              </p>
              <div className="text-xs font-mono text-mutedText space-y-1.5 pt-2 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-cyber-cyan shrink-0" />
                  <span>Base: Hyderabad, India • Open across India &amp; Remote</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyber-emerald shrink-0" />
                  <span>Notice Period: Immediate (0 Days)</span>
                </div>
              </div>
            </div>

            {/* Direct Phone Card */}
            <div className="p-4 rounded-xl bg-obsidian-900/80 border border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-cyber-cyan/15 border border-cyber-cyan/30 text-cyber-cyan flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-mutedText block">
                    Phone / WhatsApp
                  </span>
                  <a
                    href={`tel:${PORTFOLIO_DATA.personal.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-bold text-white hover:text-cyber-cyan transition-colors"
                  >
                    {PORTFOLIO_DATA.personal.phone}
                  </a>
                </div>
              </div>

              <button
                onClick={handleCopyPhone}
                className="p-2 text-mutedText hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors"
                title="Copy Phone Number"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-cyber-emerald" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Direct Email Card */}
            <div className="p-4 rounded-xl bg-obsidian-900/80 border border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-cyber-blue/15 border border-cyber-blue/30 text-cyber-cyan flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-mutedText block">
                    Primary Email
                  </span>
                  <a
                    href={`mailto:${PORTFOLIO_DATA.personal.primaryEmail}`}
                    className="text-sm font-bold text-white hover:text-cyber-cyan transition-colors"
                  >
                    {PORTFOLIO_DATA.personal.primaryEmail}
                  </a>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                className="p-2 text-mutedText hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors"
                title="Copy Email Address"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-cyber-emerald" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Socials & Resume Quick Bar */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-obsidian-900/80 border border-white/10 hover:border-cyber-cyan/40 hover:bg-obsidian-850 transition-all flex items-center space-x-2.5 group"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-600/15 border border-blue-500/30 text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white group-hover:text-cyber-cyan transition-colors block">
                    LinkedIn
                  </span>
                  <span className="text-[10px] font-mono text-mutedText">Profile</span>
                </div>
              </a>

              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-obsidian-900/80 border border-white/10 hover:border-cyber-cyan/40 hover:bg-obsidian-850 transition-all flex items-center space-x-2.5 group"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-700/20 border border-slate-600/30 text-slate-200 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Github className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white group-hover:text-cyber-cyan transition-colors block">
                    GitHub
                  </span>
                  <span className="text-[10px] font-mono text-mutedText">Repos</span>
                </div>
              </a>
            </div>

            {/* Direct Resume Download Action */}
            <a
              href={PORTFOLIO_DATA.personal.resumePdfUrl}
              download="Shaik_Mohammed_Aavez_Resume.pdf"
              className="w-full flex items-center justify-center space-x-2 p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-cyber-cyan/40 transition-colors text-xs font-mono font-bold text-white"
            >
              <Download className="w-4 h-4 text-cyber-cyan" />
              <span>Download Official Resume (PDF)</span>
            </a>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-obsidian-900/90 border border-white/10 shadow-2xl relative">
              <h3 className="text-xl font-bold text-white tracking-tight">
                Send a Direct Message
              </h3>
              <p className="text-xs text-mutedText mt-1">
                Fill in the form below to connect directly with Shaik Mohammed Aavez.
              </p>

              {isSubmitted ? (
                <div className="mt-8 p-6 rounded-xl bg-cyber-emerald/10 border border-cyber-emerald/30 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-cyber-emerald mx-auto" />
                  <h4 className="text-base font-bold text-white">
                    Thank You for Reaching Out!
                  </h4>
                  <p className="text-xs text-slate-300 max-w-md mx-auto">
                    Your message has been initiated. I will review your inquiry and get back to you promptly.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="mt-3 inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-obsidian-950 border border-white/10 rounded-lg hover:bg-obsidian-800"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Hiring Manager / Technical Lead"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian-950 border border-white/10 text-white placeholder-mutedText text-sm focus:outline-none focus:border-cyber-cyan transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. recruiter@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian-950 border border-white/10 text-white placeholder-mutedText text-sm focus:outline-none focus:border-cyber-cyan transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Full Stack .NET Developer Opportunity"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian-950 border border-white/10 text-white placeholder-mutedText text-sm focus:outline-none focus:border-cyber-cyan transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your job role, company, or tech stack requirements..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian-950 border border-white/10 text-white placeholder-mutedText text-sm focus:outline-none focus:border-cyber-cyan transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-6 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-cyber-blue via-blue-600 to-cyber-cyan hover:from-blue-600 hover:to-cyber-cyan shadow-neon-blue transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message to Aavez</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
