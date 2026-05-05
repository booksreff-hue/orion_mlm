/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

interface MobileLoginProps {
  onLogin: () => void;
}

export default function MobileLogin({ onLogin }: MobileLoginProps) {
  return (
    <div className="bg-background text-on-surface font-body min-h-screen selection:bg-tertiary/30 overflow-x-hidden flex flex-col items-center justify-center p-8">
      {/* Background Accent */}
      <div className="fixed inset-0 bg-background">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-tertiary/5 blur-[120px]"></div>
      </div>

      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm relative z-10 space-y-10"
      >
        <section className="text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-tertiary to-primary-container flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-[0.3em] text-white uppercase font-display">ORION</h1>
            <p className="text-[10px] text-tertiary uppercase tracking-[0.2em] font-bold mt-1">Mobile Terminal</p>
          </div>
        </section>

        <section className="bg-surface-container rounded-3xl p-8 border border-outline shadow-2xl space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant ml-1">Access ID</label>
              <div className="relative">
                <input className="w-full h-14 bg-surface-container-low text-white border border-outline rounded-xl px-4 focus:border-tertiary/60 outline-none transition-all placeholder:text-on-surface-variant/30 text-sm" placeholder="commander@orion.net" type="email" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant ml-1">Security Pulse</label>
              <div className="grid grid-cols-4 gap-3">
                {[1,2,3,4].map(i => (
                  <input key={i} className="w-full aspect-square text-center bg-surface-container-low text-white border border-outline rounded-xl text-xl font-bold focus:border-tertiary/60 outline-none transition-all" maxLength={1} placeholder="·" type="text" />
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={onLogin}
            className="w-full h-14 bg-tertiary text-on-tertiary font-bold rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all shadow-[0_10px_20px_rgba(6,182,212,0.2)]"
          >
            <span>Initialize Access</span>
            <span className="material-symbols-outlined text-sm">login</span>
          </button>
        </section>

        <div className="text-center">
          <button className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold hover:text-tertiary transition-colors">Emergency Recovery</button>
        </div>
      </motion.main>
    </div>
  );
}
