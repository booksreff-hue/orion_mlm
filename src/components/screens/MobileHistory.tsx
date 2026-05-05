/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { formatINR } from "../../utils/currency";

interface NavProps {
  onNavigate: (view: string) => void;
}

export default function MobileHistory({ onNavigate }: NavProps) {
  return (
    <div className="bg-bg text-on-surface font-body min-h-screen pb-32 selection:bg-accent/30">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline flex items-center justify-between px-6 h-16 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent to-primary flex items-center justify-center shadow-[0_0_10px_rgba(8,201,239,0.3)]">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <div className="font-display tracking-[0.2em] text-sm font-black text-white uppercase">ORION</div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-outline">
            <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop" alt="Avatar" />
          </div>
        </div>
      </header>

      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="pt-24 px-6 space-y-8 max-w-md mx-auto"
      >
        <div className="space-y-1">
          <p className="text-accent font-label text-[10px] uppercase tracking-[0.2em] font-bold">Income Telemetry</p>
          <h1 className="font-display text-2xl font-black tracking-tight text-white uppercase">Relay Log</h1>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 bg-surface p-6 rounded-3xl border border-outline shadow-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-30"></div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold">Total Earnings</p>
            <h2 className="font-display text-4xl font-black text-white mt-1">{formatINR(48291)}</h2>
            <div className="mt-4 flex items-center gap-2 text-success text-[10px] font-bold uppercase tracking-widest">
              <span className="material-symbols-outlined text-xs">trending_up</span>
              <span>+12.4% Optimal Performance</span>
            </div>
          </div>
          <div className="bg-surface p-5 rounded-2xl border border-outline shadow-sm">
            <p className="text-[8px] uppercase tracking-[0.2em] text-on-surface-variant mb-1 font-bold">Pending</p>
            <h3 className="font-display text-lg font-black text-white uppercase tracking-tight">{formatINR(402.50)}</h3>
          </div>
          <div className="bg-surface p-5 rounded-2xl border border-outline shadow-sm">
            <p className="text-[8px] uppercase tracking-[0.2em] text-on-surface-variant mb-1 font-bold">Nodes</p>
            <h3 className="font-display text-lg font-black text-white uppercase tracking-tight">128</h3>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-[9px] font-bold text-on-surface-variant uppercase tracking-[0.3em]">Live Transmissions</h3>
            <span className="text-[10px] text-accent font-bold uppercase tracking-widest">Filter</span>
          </div>
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="bg-surface p-4 rounded-xl border border-outline flex items-center justify-between transition-all active:bg-surface-container-high group active:scale-[0.98]">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-bg border border-outline flex items-center justify-center text-accent">
                    <span className="material-symbols-outlined text-sm">rocket_launch</span>
                  </div>
                  <div>
                    <p className="text-xs font-black text-white uppercase tracking-tight">Alpha-Node-{i}</p>
                    <p className="text-[10px] text-on-surface-variant italic font-bold">24-10-23 14:32</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black text-white">+{formatINR(420)}</p>
                  <span className="text-[8px] font-bold uppercase tracking-widest text-success">Processed</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 py-4 bg-surface/80 backdrop-blur-md border-t border-outline shadow-2xl rounded-t-[2.5rem]">
        <button onClick={() => onNavigate("dashboard")} className="flex flex-col items-center justify-center text-on-surface-variant/40">
          <span className="material-symbols-outlined text-xl">dashboard</span>
          <span className="text-[8px] uppercase tracking-widest mt-1 font-bold">Observatory</span>
        </button>
        <button onClick={() => onNavigate("history")} className="flex flex-col items-center justify-center text-accent">
          <span className="material-symbols-outlined text-xl">payments</span>
          <span className="text-[8px] uppercase tracking-widest mt-1 font-bold">Income</span>
        </button>
        <button onClick={() => onNavigate("kyc")} className="flex flex-col items-center justify-center text-on-surface-variant/40">
          <span className="material-symbols-outlined text-xl">account_tree</span>
          <span className="text-[8px] uppercase tracking-widest mt-1 font-bold">Network</span>
        </button>
        <button className="flex flex-col items-center justify-center text-on-surface-variant/40">
          <span className="material-symbols-outlined text-xl">person</span>
          <span className="text-[8px] uppercase tracking-widest mt-1 font-bold">Commander</span>
        </button>
      </nav>
    </div>
  );
}
