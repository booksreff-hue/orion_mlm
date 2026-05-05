/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

interface HistoryProps {
  onNavigate: (view: string) => void;
}

export default function DesktopCommissionHistory({ onNavigate }: HistoryProps) {
  return (
    <div className="min-h-screen bg-background text-on-surface font-body transition-all relative overflow-x-hidden">
      {/* Search Header */}
      <nav className="fixed left-0 top-0 h-full w-64 bg-surface-container-low border-r border-outline hidden lg:flex flex-col z-50">
        <div className="h-20 flex items-center px-8 border-b border-outline/50">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-tertiary to-primary-container flex items-center justify-center mr-3 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
          <span className="text-xl font-bold tracking-tight text-white uppercase font-display">ORION</span>
        </div>
        
        <div className="flex-1 p-4 space-y-2 mt-4">
          <div className="px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold">CORE SYSTEMS</div>
          <a onClick={() => onNavigate("dashboard")} className="flex items-center px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm mr-3">visibility</span> Observatory
          </a>
          <a onClick={() => onNavigate("dashboard")} className="flex items-center px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm mr-3">dashboard</span> Dashboard
          </a>
          <a onClick={() => onNavigate("history")} className="flex items-center px-4 py-3 bg-tertiary/10 text-tertiary rounded-xl border border-tertiary/20 cursor-pointer transition-all">
            <span className="material-symbols-outlined text-sm mr-3">history</span> History
          </a>
        </div>

        <div className="p-6 border-t border-outline/50">
          <button className="flex items-center text-on-surface-variant hover:text-error text-sm transition-colors w-full px-4">
            <span className="material-symbols-outlined text-sm mr-2">logout</span> Logout
          </button>
        </div>
      </nav>

      {/* Top Header */}
      <header className="lg:ml-64 h-20 border-b border-outline/50 flex items-center justify-between px-10 bg-background/50 backdrop-blur-md sticky top-0 z-40">
        <div className="flex flex-col">
          <h1 className="text-lg font-medium text-white">Commission History</h1>
          <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Temporal Log: Sector Alpha</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center bg-surface-container-low rounded-xl px-4 py-2 border border-outline w-64 focus-within:border-tertiary transition-all">
            <span className="material-symbols-outlined text-on-surface-variant text-sm mr-2">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-sm text-on-surface w-full placeholder-on-surface-variant/30" placeholder="Search telemetry..." type="text"/>
          </div>
        </div>
      </header>

      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="lg:ml-64 p-8 max-w-7xl"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 bg-tertiary rounded-full shadow-[0_0_8px_#33d7fe]"></span>
              <span className="text-tertiary font-label text-[10px] uppercase tracking-[0.2em] font-bold">Relay Feed Active</span>
            </div>
            <h2 className="font-display text-4xl leading-none tracking-tight font-bold text-white mb-4 uppercase">Asset Telemetry</h2>
            <p className="text-on-surface-variant text-sm opacity-80">Historical payout data across all authenticated sectors.</p>
          </div>
          
          <div className="flex flex-wrap gap-4 bg-surface-container p-2 rounded-2xl border border-outline">
            <select className="bg-surface-container-low text-on-surface font-label text-xs rounded-xl py-2 px-4 border border-outline focus:ring-0 focus:outline-none w-40">
              <option>All Types</option>
              <option>Direct</option>
              <option>Binary</option>
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { label: "Total Volume", value: "24,592.00", icon: "stacked_line_chart" },
            { label: "Pending Transfer", value: "3,140.50", icon: "hourglass_empty" },
            { label: "Active Nodes", value: "142", icon: "hub", unit: "Online" }
          ].map((stat, i) => (
            <div key={i} className="bg-surface-container rounded-2xl p-6 border border-outline relative overflow-hidden group">
              <div className="flex justify-between items-start mb-4 relative z-10">
                <h3 className="font-label text-on-surface-variant text-[10px] uppercase tracking-[0.2em] font-bold">{stat.label}</h3>
                <span className="material-symbols-outlined text-tertiary text-sm">{stat.icon}</span>
              </div>
              <div className="relative z-10 flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold text-white">{stat.value}</span>
                <span className="text-tertiary text-[10px] uppercase tracking-widest font-bold">{stat.unit || 'CR'}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-surface-container rounded-2xl border border-outline overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline">
                  <th className="py-5 px-8 font-label text-on-surface-variant text-[10px] tracking-[0.2em] uppercase font-bold">Relay Date</th>
                  <th className="py-5 px-8 font-label text-on-surface-variant text-[10px] tracking-[0.2em] uppercase font-bold">Origin</th>
                  <th className="py-5 px-8 font-label text-on-surface-variant text-[10px] tracking-[0.2em] uppercase font-bold">Credits</th>
                  <th className="py-5 px-8 font-label text-on-surface-variant text-[10px] tracking-[0.2em] uppercase font-bold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-outline/50">
                {[
                  { date: "24-10-23 14:32", type: "Binary", amount: "450.00 CR", status: "Processed" },
                  { date: "23-10-23 09:15", type: "Direct", amount: "1,200.50 CR", status: "Relay" },
                  { date: "21-10-23 18:45", type: "Level", amount: "85.25 CR", status: "Processed" },
                  { date: "19-10-23 02:10", type: "Binary", amount: "320.00 CR", status: "Hold" }
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-surface-container-low/50 transition-all group">
                    <td className="py-5 px-8 text-on-surface-variant/80 font-mono text-xs">{row.date}</td>
                    <td className="py-5 px-8 text-white font-medium flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-tertiary/40"></div>
                       {row.type}
                    </td>
                    <td className="py-5 px-8 text-white font-bold">{row.amount}</td>
                    <td className="py-5 px-8 text-right">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest border transition-all ${
                        row.status === 'Processed' ? 'bg-emerald-400/5 text-emerald-400 border-emerald-400/20' : 
                        row.status === 'Relay' ? 'bg-tertiary/5 text-tertiary border-tertiary/20' : 
                        'bg-red-400/5 text-red-400 border-red-400/20'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.main>
    </div>
  );
}
