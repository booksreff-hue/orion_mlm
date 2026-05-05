/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useState } from "react";

interface AdminProps {
  onLogout: () => void;
}

const subjects = [
  { id: "AC", name: "Alex Commander", time: "2h ago", initials: "AC", color: "bg-primary-container" },
  { id: "SR", name: "Sarah Ryder", time: "5h ago", initials: "SR", color: "bg-surface-bright" },
  { id: "MV", name: "Marcus Vance", time: "1d ago", initials: "MV", color: "bg-surface-bright" }
];

export default function DesktopAdminKYCPanel({ onLogout }: AdminProps) {
  const [selectedId, setSelectedId] = useState("AC");
  const selectedSubject = subjects.find(s => s.id === selectedId) || subjects[0];

  return (
    <div className="bg-background text-on-surface min-h-screen relative font-body selection:bg-tertiary transition-all">
      {/* Side Rail Navigation (Desktop) */}
      <aside className="hidden lg:flex flex-col w-64 h-full bg-surface-container-low border-r border-outline fixed left-0 top-0 z-50">
        <div className="h-20 flex items-center px-8 border-b border-outline/50">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-tertiary to-primary-container flex items-center justify-center mr-3 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
          <span className="text-xl font-bold tracking-tight text-white uppercase font-display">ORION</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 mt-4">
          <div className="px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold">CONTROL CENTER</div>
          <a className="flex items-center px-4 py-3 bg-tertiary/10 text-tertiary rounded-xl border border-tertiary/20 cursor-pointer transition-all">
            <span className="material-symbols-outlined text-sm mr-3">verified_user</span> Pending KYC
          </a>
          <a className="flex items-center px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm mr-3">manage_accounts</span> User Audit
          </a>
          <a className="flex items-center px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm mr-3">analytics</span> Fleet Metrics
          </a>
        </nav>

        <div className="p-6 border-t border-outline/50">
          <button 
            onClick={onLogout}
            className="flex items-center text-on-surface-variant hover:text-error text-sm transition-colors w-full px-4"
          >
            <span className="material-symbols-outlined text-sm mr-2">logout</span> Logout
          </button>
        </div>
      </aside>

      <div className="lg:ml-64 flex h-screen overflow-hidden">
        {/* List Panel */}
        <div className="w-full lg:w-96 border-r border-outline bg-surface-container-low/50 overflow-y-auto hidden sm:block">
          <div className="p-8 border-b border-outline bg-background/50 backdrop-blur-md sticky top-0 z-10">
            <h2 className="text-lg font-bold text-white uppercase tracking-widest">Review Queue</h2>
            <p className="text-[10px] text-on-surface-variant mt-1 uppercase font-bold">12 pending verification</p>
          </div>

          <div className="p-4 flex flex-col gap-2">
            {subjects.map((s) => (
              <div 
                key={s.id}
                onClick={() => setSelectedId(s.id)}
                className={`p-4 rounded-xl cursor-pointer border transition-all ${selectedId === s.id ? 'bg-surface-container-highest border-tertiary/30' : 'bg-transparent border-transparent hover:bg-surface-container-high'}`}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded bg-surface-container-highest border border-outline flex items-center justify-center font-bold text-xs text-white`}>
                      {s.initials}
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-white">{s.name}</h3>
                      <p className="text-[10px] text-on-surface-variant italic">{s.time} Submission</p>
                    </div>
                  </div>
                  {selectedId === s.id ? (
                    <span className="text-[10px] text-tertiary font-black">◎</span>
                  ) : (
                    <span className="text-[10px] text-on-surface-variant opacity-50 italic uppercase">Review</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detail View */}
        <motion.main 
          key={selectedId}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 overflow-y-auto bg-background"
        >
          <header className="h-20 border-b border-outline/50 flex items-center justify-between px-10 bg-background/50 backdrop-blur-md sticky top-0 z-40">
            <div className="flex flex-col">
              <h2 className="text-sm font-bold text-white uppercase tracking-widest">Dossier Access</h2>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Ref: Alpha-{selectedId}-90210</p>
            </div>
            <div className="flex gap-3">
               <button className="text-[10px] bg-error/10 text-error border border-error/20 px-4 py-1.5 rounded-full uppercase font-bold hover:bg-error/20 transition-all">Flag Issue</button>
            </div>
          </header>

          <div className="max-w-5xl mx-auto p-10">
            <div className="grid grid-cols-12 gap-8">
              {/* Identity Extract */}
              <div className="col-span-12 lg:col-span-7 bg-surface-container rounded-2xl p-8 border border-outline">
                <h3 className="text-xs font-bold text-tertiary uppercase tracking-[0.2em] mb-8 border-b border-outline pb-4">Extracted Identity Data</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="text-[10px] text-on-surface-variant uppercase tracking-widest block mb-1 font-bold">Legally Identified Name</label>
                    <p className="text-lg font-medium text-white">{selectedSubject.name}</p>
                  </div>
                  <div>
                    <label className="text-[10px] text-on-surface-variant uppercase tracking-widest block mb-1 font-bold">Credential Reference</label>
                    <p className="text-sm font-mono text-tertiary">XXXX-XXXX-1234</p>
                  </div>
                  <div>
                    <label className="text-[10px] text-on-surface-variant uppercase tracking-widest block mb-1 font-bold">Temporal Log (DOB)</label>
                    <p className="text-sm text-white">15 Oct 1988</p>
                  </div>
                  <div>
                    <label className="text-[10px] text-on-surface-variant uppercase tracking-widest block mb-1 font-bold">Machine Confidence</label>
                    <div className="flex items-center gap-2">
                       <div className="h-1 flex-1 bg-surface-container-highest rounded-full overflow-hidden">
                          <div className="h-full w-[94%] bg-tertiary"></div>
                       </div>
                       <span className="text-[10px] text-tertiary font-bold">94.2%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Asset Preview */}
              <div className="col-span-12 lg:col-span-5 bg-surface-container rounded-2xl p-8 border border-outline">
                <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em] mb-8 border-b border-outline pb-4">Visual Evidence</h3>
                <div className="aspect-[4/5] bg-surface-container-lowest rounded-xl border border-outline overflow-hidden relative group">
                  <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=2080&auto=format&fit=crop" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0" alt="Identity" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <button className="w-full bg-background/80 backdrop-blur-md border border-outline text-[10px] text-white py-2 rounded-lg uppercase tracking-widest font-bold">Enlarge Asset</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex justify-end gap-4 p-8 bg-surface-container-low rounded-2xl border border-outline">
              <button className="px-8 py-3 rounded-xl border border-outline text-on-surface-variant hover:text-error hover:border-error transition-all font-bold text-xs uppercase tracking-widest">Reject Identification</button>
              <button className="px-10 py-3 rounded-xl bg-tertiary text-on-tertiary font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]">Finalize Approval</button>
            </div>
          </div>
        </motion.main>
      </div>
    </div>
  );
}
