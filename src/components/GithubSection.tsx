"use client";

import React, { useState, useEffect } from "react";
import { 
  Github, 
  ExternalLink, 
  GitFork, 
  Star, 
  BookOpen, 
  Code2, 
  Calendar,
  Sparkles,
  ArrowRight,
  Terminal,
  ShieldCheck
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface RepoItem {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

interface GithubUser {
  login: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
  bio: string | null;
  html_url: string;
}

export default function GithubSection() {
  const [userData, setUserData] = useState<GithubUser | null>(null);
  const [repos, setRepos] = useState<RepoItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        setIsLoading(true);
        // Fetch User profile
        const userRes = await fetch(
          `https://api.github.com/users/${PORTFOLIO_DATA.personal.githubUsername}`
        );
        
        if (userRes.ok) {
          const userJson = await userRes.json();
          setUserData(userJson);

          // Fetch repos
          const reposRes = await fetch(
            `https://api.github.com/users/${PORTFOLIO_DATA.personal.githubUsername}/repos?sort=updated&per_page=6`
          );
          if (reposRes.ok) {
            const reposJson = await reposRes.json();
            if (Array.isArray(reposJson)) {
              setRepos(reposJson);
            }
          }
        } else {
          // If GitHub API returns 404 or rate limit 403, flag error to show clean official fallback
          setHasError(true);
        }
      } catch (err) {
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGithubData();
  }, []);

  return (
    <section id="github" className="py-24 relative bg-obsidian-900/60 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-blue/10 border border-cyber-blue/30 text-xs font-mono text-cyber-cyan uppercase tracking-widest mb-3">
            <Github className="w-3.5 h-3.5" />
            <span>Open Source & Repositories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            GitHub Integration & Activity
          </h2>
          <p className="mt-3 text-base text-mutedText leading-relaxed">
            Real-time public repositories and code contributions directly from GitHub.
          </p>
        </div>

        {/* Profile Card & Stats Bar */}
        <div className="mt-12 max-w-4xl mx-auto rounded-2xl bg-obsidian-850/90 border border-white/10 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-5 text-center sm:text-left">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyber-blue to-cyber-cyan p-[2px] shadow-neon-blue">
                <div className="w-full h-full bg-obsidian-950 rounded-[14px] flex items-center justify-center text-white">
                  <Github className="w-10 h-10 text-cyber-cyan" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h3 className="text-xl font-bold text-white">
                    {userData?.login || PORTFOLIO_DATA.personal.githubUsername}
                  </h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyber-emerald/10 text-cyber-emerald border border-cyber-emerald/20">
                    Official Profile
                  </span>
                </div>
                <p className="text-xs font-mono text-mutedText mt-1">
                  Full Stack .NET & Angular Developer
                </p>
                <p className="text-xs text-slate-300 mt-2 max-w-md">
                  Active code repositories covering C#, ASP.NET Core web architectures, SQL scripts, and Angular client modules.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-cyber-blue to-cyber-cyan hover:from-blue-600 hover:to-cyber-cyan rounded-xl shadow-neon-blue transition-all"
              >
                <span>View GitHub Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Repositories Grid or Graceful Fallback */}
        <div className="mt-10 max-w-4xl mx-auto">
          {isLoading ? (
            <div className="p-12 text-center text-mutedText font-mono text-xs">
              <div className="w-8 h-8 border-2 border-cyber-cyan border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              Connecting to GitHub public API...
            </div>
          ) : repos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-xl bg-obsidian-850/70 border border-white/10 hover:border-cyber-cyan/40 hover:bg-obsidian-800 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white group-hover:text-cyber-cyan transition-colors flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-cyber-blue" />
                        {repo.name}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-mutedText group-hover:text-white transition-colors" />
                    </div>
                    <p className="text-xs text-mutedText mt-2 line-clamp-2">
                      {repo.description || "Public repository containing software development code and implementation files."}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-mutedText">
                    <span className="flex items-center gap-1 text-slate-300">
                      <Code2 className="w-3.5 h-3.5 text-cyber-cyan" />
                      {repo.language || "C# / TypeScript"}
                    </span>
                    <div className="flex items-center space-x-3">
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber-400" />
                        {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="w-3 h-3" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            /* Graceful Fallback Card */
            <div className="p-8 rounded-2xl bg-obsidian-850/60 border border-white/10 text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-cyber-cyan">
                <Github className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Shaik-Mohammed-Aavez on GitHub
              </h3>
              <p className="text-xs text-mutedText max-w-lg mx-auto leading-relaxed">
                Explore all verified public repositories, commit history, and source code branches directly on Mohammed Aavez&apos;s official GitHub profile.
              </p>
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-cyber-blue hover:bg-blue-600 rounded-xl shadow-neon-blue transition-all"
              >
                <span>Explore Public Repositories</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
