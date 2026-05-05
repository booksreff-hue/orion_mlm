/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { formatINR } from "../../utils/currency";

interface DashboardProps {
  onNavigate: (view: any) => void;
}

export default function DesktopMemberDashboard({ onNavigate }: DashboardProps) {
  return (
    <div className="min-h-screen text-on-surface font-body overflow-x-hidden selection:bg-accent/30">
      {/* Side Rail Navigation (Desktop) */}
      <nav className="fixed left-0 top-0 h-full w-64 bg-surface border-r border-outline hidden lg:flex flex-col z-50">
        <div className="h-20 flex items-center px-8 border-b border-outline/50">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent to-primary flex items-center justify-center mr-3 shadow-[0_0_15px_rgba(8,201,239,0.3)]">
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
          <span className="text-xl font-bold tracking-tight text-white uppercase font-display">ORION</span>
        </div>
        
        <div className="flex-1 p-4 space-y-2 mt-4">
          <div className="px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold">DASHBOARD</div>
          <a onClick={() => onNavigate("dashboard")} className="flex items-center px-4 py-3 bg-accent/10 text-accent rounded-xl border border-accent/20 cursor-pointer transition-all">
            <span className="material-symbols-outlined text-sm mr-3">visibility</span> Observatory
          </a>
          <a className="flex items-center px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm mr-3">account_tree</span> Binary Tree
          </a>
          <a onClick={() => onNavigate("history")} className="flex items-center px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm mr-3">history</span> Payouts
          </a>
          <a className="flex items-center px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm mr-3">shopping_cart</span> Place Order
          </a>
        </div>

        <div className="p-6 border-t border-outline/50">
          <button className="flex items-center text-on-surface-variant hover:text-danger text-sm transition-colors w-full px-4">
            <span className="material-symbols-outlined text-sm mr-2">logout</span> Logout
          </button>
        </div>
      </nav>

      {/* Top Header (Desktop) */}
      <header className="lg:ml-64 h-20 border-b border-outline/50 flex items-center justify-between px-10 bg-bg/50 backdrop-blur-md sticky top-0 z-40">
        <div className="flex flex-col">
          <h1 className="text-lg font-display font-medium text-white uppercase tracking-wider">Mission Control</h1>
          <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">Station ID: RM5285799</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm text-white font-medium">Alex Commander</p>
            <p className="text-[10px] text-accent uppercase tracking-widest font-bold">Verified Tier 1</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-surface border border-outline flex items-center justify-center overflow-hidden">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop" className="w-full h-full object-cover" alt="Profile" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="lg:ml-64 p-8 max-w-screen-2xl"
      >
        <div className="grid grid-cols-12 gap-8">
          {/* Key Stats */}
          <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface p-6 rounded-3xl border border-outline shadow-sm flex flex-col group hover:border-accent/40 transition-all">
              <p className="text-on-surface-variant text-[10px] uppercase tracking-[0.2em] mb-4 font-bold">Gross Income</p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-display font-black text-white">{formatINR(42850, { showSymbol: true })}</span>
              </div>
              <div className="mt-auto">
                <span className="text-[9px] text-success uppercase font-bold tracking-widest flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">trending_up</span> Positive Flow
                </span>
              </div>
            </div>

            <div className="bg-surface p-6 rounded-3xl border border-outline shadow-sm flex flex-col group hover:border-accent/40 transition-all">
              <p className="text-on-surface-variant text-[10px] uppercase tracking-[0.2em] mb-4 font-bold">Product Fund</p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-display font-black text-accent">{formatINR(1250, { showSymbol: true })}</span>
              </div>
              <div className="mt-auto">
                 <button className="text-[9px] text-white hover:text-accent transition-colors uppercase tracking-widest font-bold">Request Fund</button>
              </div>
            </div>

            <div className="bg-surface p-6 rounded-3xl border border-outline shadow-sm flex flex-col group hover:border-accent/40 transition-all">
              <p className="text-on-surface-variant text-[10px] uppercase tracking-[0.2em] mb-4 font-bold">Total Network SP</p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-display font-black text-white">2,850</span>
              </div>
              <div className="mt-auto text-on-surface-variant text-[9px] font-bold uppercase tracking-wider">
                Target: 5,000 SP
              </div>
            </div>
          </div>

          {/* SP Breakdown Card */}
          <div className="col-span-12 lg:col-span-4 bg-surface rounded-3xl border border-outline p-6 flex flex-col relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-accent/20"></div>
             <h3 className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-6">SP Telemetry (Org 1 / Org 2)</h3>
             <div className="space-y-6 flex-1">
                <div className="bg-bg/50 p-4 rounded-2xl border border-outline">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">Fresh SP</span>
                        <span className="text-[10px] text-accent font-bold">Active Cycle</span>
                    </div>
                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-[8px] text-on-surface-variant uppercase">Left</p>
                            <p className="text-xl font-display font-bold text-white">0.00</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[8px] text-on-surface-variant uppercase">Right</p>
                            <p className="text-xl font-display font-bold text-white">0.00</p>
                        </div>
                    </div>
                </div>

                <div className="bg-bg/50 p-4 rounded-2xl border border-outline">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">Total SP</span>
                        <span className="text-[10px] text-success font-bold">Cumulative</span>
                    </div>
                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-[8px] text-on-surface-variant uppercase">Left</p>
                            <p className="text-xl font-display font-bold text-white">1,034</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[8px] text-on-surface-variant uppercase">Right</p>
                            <p className="text-xl font-display font-bold text-white">1,185</p>
                        </div>
                    </div>
                </div>
             </div>
          </div>

          {/* Activity Feed */}
          <div className="col-span-12 lg:col-span-8 bg-surface rounded-3xl border border-outline overflow-hidden flex flex-col">
            <div className="p-6 border-b border-outline flex justify-between items-center bg-surface-container-low/50">
              <h3 className="text-xs font-bold text-white uppercase tracking-[0.3em]">Recent Payouts</h3>
              <button onClick={() => onNavigate("history")} className="text-[9px] text-accent font-bold uppercase tracking-widest hover:underline underline-offset-4">Full Log</button>
            </div>
            <div className="p-2">
                {[
                  { label: "Binary Matching", code: "CYC-42-B", amount: 1200, status: "Paid", icon: "sync_alt" },
                  { label: "Direct Bonus", code: "REF-RM902", amount: 450, status: "Paid", icon: "bolt" },
                  { label: "Level Income", code: "LVL-5-T", amount: 85, status: "Processing", icon: "layers" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-bg/40 transition-all border border-transparent hover:border-outline group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-surface border border-outline flex items-center justify-center text-accent group-hover:shadow-[0_0_15px_rgba(8,201,239,0.2)] transition-all">
                        <span className="material-symbols-outlined text-sm">{item.icon}</span>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white group-hover:text-accent transition-colors">{item.label}</p>
                        <p className="text-[9px] text-on-surface-variant uppercase tracking-widest">{item.code}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-black text-white">{formatINR(item.amount)}</p>
                      <span className={`text-[8px] font-black uppercase tracking-widest ${item.status === 'Paid' ? 'text-success' : 'text-warning'}`}>{item.status}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
             <div className="bg-surface rounded-3xl border border-outline p-6 space-y-6">
                <h3 className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-2">Command Links</h3>
                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-[8px] text-on-surface-variant uppercase tracking-widest font-bold">Org 1 Referral</label>
                        <div className="flex gap-2">
                            <input readOnly value="rm.orion.net/reg/1?rm=528" className="flex-1 bg-bg/50 border border-outline rounded-xl px-4 py-2 text-[10px] text-on-surface-variant font-mono outline-none" />
                            <button className="w-10 h-10 rounded-xl bg-accent text-bg flex items-center justify-center hover:shadow-[0_0_15px_rgba(8,201,239,0.4)] transition-all"><span className="material-symbols-outlined text-sm">content_copy</span></button>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[8px] text-on-surface-variant uppercase tracking-widest font-bold">Org 2 Referral</label>
                        <div className="flex gap-2">
                            <input readOnly value="rm.orion.net/reg/2?rm=528" className="flex-1 bg-bg/50 border border-outline rounded-xl px-4 py-2 text-[10px] text-on-surface-variant font-mono outline-none" />
                            <button className="w-10 h-10 rounded-xl bg-accent text-bg flex items-center justify-center hover:shadow-[0_0_15px_rgba(8,201,239,0.4)] transition-all"><span className="material-symbols-outlined text-sm">content_copy</span></button>
                        </div>
                    </div>
                </div>
             </div>
             
             <div className="bg-gradient-to-tr from-primary to-accent/20 p-6 rounded-3xl border border-accent/20 text-center space-y-4 relative overflow-hidden group">
                 <div className="absolute inset-0 bg-[url(https://www.transparenttextures.com/patterns/carbon-fibre.png)] opacity-10"></div>
                 <span className="material-symbols-outlined text-4xl text-accent group-hover:scale-110 transition-transform block">rocket_launch</span>
                 <h3 className="text-white font-display font-black text-sm uppercase">Ascend to Nova Tier</h3>
                 <p className="text-[10px] text-on-surface-variant leading-relaxed">You only need 2.2k SP to reach the next leadership rank and unlock 2% extra binary matching.</p>
                 <button className="w-full bg-accent text-bg font-display font-bold py-3 rounded-xl text-xs tracking-widest">PLAN ASCENSION</button>
             </div>
          </div>
        </div>
      </motion.main>
    </div>
  );
}
