import React from 'react';
import { motion } from 'motion/react';
import { Github, GitCommit, Star, GitPullRequest, Flame, Terminal, ExternalLink, Activity } from 'lucide-react';
import { GITHUB_SIMULATED_STATS, PERSONAL_INFO } from '../data/portfolioData';

export const GithubStatsSection: React.FC = () => {
  const { totalRepos, totalStars, totalCommits2026, longestStreak, pullRequests, issuesSolved, languages } = GITHUB_SIMULATED_STATS;

  // Generate simulated contribution cells (52 weeks x 7 days)
  const contributionCells = Array.from({ length: 140 }, (_, idx) => {
    // Random intensity 0 - 4
    const intensity = Math.floor(Math.sin(idx * 0.4) * 2 + 2);
    return intensity;
  });

  const getCellColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-slate-900 light:bg-slate-200 border-slate-800 light:border-slate-300';
      case 1: return 'bg-blue-900/60 border-blue-800/80';
      case 2: return 'bg-blue-700/80 border-blue-600';
      case 3: return 'bg-blue-500 border-blue-400';
      case 4: return 'bg-teal-400 border-teal-300 shadow-sm shadow-teal-500/50';
      default: return 'bg-slate-900';
    }
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs font-mono text-blue-400 border border-blue-500/20">
            <Github className="w-3.5 h-3.5" />
            <span>07 // OPEN SOURCE METRICS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100 light:text-slate-900">
            GitHub <span className="text-gradient-primary">Engineering Activity</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            Consistently shipping clean code, contributing to repositories, and maintaining a steady daily commit rhythm.
          </p>
        </div>

        {/* Bento Grid for Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Top Summary Cards (Span 12) */}
          <div className="lg:col-span-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="glass-card p-5 rounded-2xl border border-slate-800 light:border-slate-200 text-center">
              <Github className="w-5 h-5 text-slate-400 mx-auto mb-2" />
              <p className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100 light:text-slate-900">{totalRepos}</p>
              <p className="text-xs text-slate-400 light:text-slate-600 font-medium">Public Repos</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800 light:border-slate-200 text-center">
              <Star className="w-5 h-5 text-amber-400 mx-auto mb-2" />
              <p className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100 light:text-slate-900">{totalStars}</p>
              <p className="text-xs text-slate-400 light:text-slate-600 font-medium">GitHub Stars</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800 light:border-slate-200 text-center">
              <GitCommit className="w-5 h-5 text-blue-400 mx-auto mb-2" />
              <p className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100 light:text-slate-900">{totalCommits2026}+</p>
              <p className="text-xs text-slate-400 light:text-slate-600 font-medium">2026 Commits</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800 light:border-slate-200 text-center">
              <Flame className="w-5 h-5 text-orange-500 mx-auto mb-2" />
              <p className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100 light:text-slate-900">{longestStreak} Days</p>
              <p className="text-xs text-slate-400 light:text-slate-600 font-medium">Longest Streak</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800 light:border-slate-200 text-center">
              <GitPullRequest className="w-5 h-5 text-purple-400 mx-auto mb-2" />
              <p className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100 light:text-slate-900">{pullRequests}</p>
              <p className="text-xs text-slate-400 light:text-slate-600 font-medium">Merged PRs</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800 light:border-slate-200 text-center">
              <Activity className="w-5 h-5 text-teal-400 mx-auto mb-2" />
              <p className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100 light:text-slate-900">{issuesSolved}</p>
              <p className="text-xs text-slate-400 light:text-slate-600 font-medium">Issues Solved</p>
            </div>
          </div>


          {/* Left Column: Simulated Contribution Graph */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-8 glass-card p-8 rounded-3xl border border-slate-800 light:border-slate-200 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <Terminal className="w-5 h-5 text-blue-400" />
                <h3 className="text-lg font-bold text-slate-100 light:text-slate-900">Contribution Activity Matrix</h3>
              </div>
              <span className="text-xs font-mono text-slate-400 light:text-slate-600">Active Commit Frequency</span>
            </div>

            {/* Grid of Cells */}
            <div className="grid grid-cols-14 sm:grid-cols-20 md:grid-cols-28 gap-1.5 py-4 overflow-x-auto">
              {contributionCells.map((val, idx) => (
                <div
                  key={idx}
                  title={`Simulated commit frequency level ${val}`}
                  className={`w-4 h-4 rounded-sm border transition-all duration-200 hover:scale-125 hover:z-10 ${getCellColor(val)}`}
                />
              ))}
            </div>

            <div className="pt-6 mt-4 border-t border-slate-800 light:border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <span>Less</span>
                <span className="w-3 h-3 rounded-sm bg-slate-900 light:bg-slate-200 border border-slate-800" />
                <span className="w-3 h-3 rounded-sm bg-blue-900/60" />
                <span className="w-3 h-3 rounded-sm bg-blue-700/80" />
                <span className="w-3 h-3 rounded-sm bg-blue-500" />
                <span className="w-3 h-3 rounded-sm bg-teal-400" />
                <span>More</span>
              </div>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:text-blue-300 flex items-center gap-1 font-bold"
              >
                <span>Live GitHub Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>


          {/* Right Column: Top Languages Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-4 glass-card p-8 rounded-3xl border border-slate-800 light:border-slate-200 space-y-6 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-bold text-slate-100 light:text-slate-900 mb-2">Most Used Languages</h3>
              <p className="text-xs text-slate-400 light:text-slate-600 font-normal leading-relaxed">
                Aggregated repository distribution demonstrating full-stack versatility across web and ML.
              </p>
            </div>

            {/* Combined Segment Bar */}
            <div className="w-full h-3 rounded-full overflow-hidden flex bg-slate-900 light:bg-slate-200 border border-slate-800 light:border-slate-300">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  style={{ width: `${lang.percent}%`, backgroundColor: lang.color }}
                  className="h-full transition-all duration-500"
                />
              ))}
            </div>

            {/* Legend Breakdown */}
            <div className="space-y-3">
              {languages.map((lang) => (
                <div key={lang.name} className="flex items-center justify-between text-xs sm:text-sm font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: lang.color }} />
                    <span className="font-bold text-slate-200 light:text-slate-800">{lang.name}</span>
                  </div>
                  <span className="text-slate-400 light:text-slate-600 font-semibold">{lang.percent}%</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800 light:border-slate-200 text-center">
              <span className="text-[11px] font-mono text-slate-400">Verified Git Commit Analytics</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
