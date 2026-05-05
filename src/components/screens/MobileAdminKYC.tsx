import { motion } from "motion/react";

interface NavProps {
  onNavigate: (view: string) => void;
}

export default function MobileAdminKYC({ onNavigate }: NavProps) {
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
          <span className="material-symbols-outlined text-on-surface-variant text-xl">admin_panel_settings</span>
        </div>
      </header>

      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="pt-24 px-6 space-y-8 max-w-md mx-auto"
      >
        <div className="space-y-1">
          <p className="text-accent font-label text-[10px] uppercase tracking-[0.2em] font-bold">Protocol Validation</p>
          <h1 className="font-display text-2xl font-black tracking-tight text-white uppercase">KYC Command</h1>
        </div>

        <div className="bg-surface p-6 rounded-3xl border border-outline shadow-lg space-y-4">
           <div className="flex items-center justify-between">
              <p className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold">Validation Queue</p>
              <div className="px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-accent text-[8px] font-bold uppercase tracking-widest">12 PENDING</div>
           </div>
           
           <div className="space-y-3">
             {[
               { name: "Suresh Commander", id: "RM77281", type: "PAN Verification" },
               { name: "Priya Relay", id: "RM99211", type: "Address Sync" }
             ].map((item, i) => (
                <div key={i} className="p-4 rounded-xl bg-bg border border-outline space-y-3">
                   <div className="flex justify-between items-start">
                      <div>
                         <p className="text-xs font-black text-white uppercase tracking-tight">{item.name}</p>
                         <p className="text-[9px] text-on-surface-variant italic font-bold">Node: {item.id}</p>
                      </div>
                      <span className="material-symbols-outlined text-on-surface-variant text-sm">visibility</span>
                   </div>
                   <div className="flex items-center gap-2 text-[8px] font-bold text-accent uppercase tracking-widest">
                      <span className="material-symbols-outlined text-xs">description</span>
                      {item.type}
                   </div>
                   <div className="grid grid-cols-2 gap-2 pt-2">
                      <button className="py-2 bg-success text-bg font-black rounded-lg text-[9px] uppercase tracking-widest shadow-sm">Authorize</button>
                      <button className="py-2 bg-bg border border-outline text-error font-black rounded-lg text-[9px] uppercase tracking-widest">Reject</button>
                   </div>
                </div>
             ))}
           </div>
        </div>

        <div className="space-y-4">
           <h3 className="font-display text-[9px] font-bold text-on-surface-variant uppercase tracking-[0.3em]">Network Integrity</h3>
           <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface p-5 rounded-2xl border border-outline text-center space-y-2">
                 <p className="text-[8px] font-bold uppercase tracking-widest text-on-surface-variant">Validated</p>
                 <p className="text-xl font-display font-black text-white italic">842</p>
              </div>
              <div className="bg-surface p-5 rounded-2xl border border-outline text-center space-y-2">
                 <p className="text-[8px] font-bold uppercase tracking-widest text-on-surface-variant">Suspended</p>
                 <p className="text-xl font-display font-black text-error italic">03</p>
              </div>
           </div>
        </div>
      </motion.main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 py-4 bg-surface/80 backdrop-blur-md border-t border-outline shadow-2xl rounded-t-[2.5rem]">
        <button onClick={() => onNavigate("dashboard")} className="flex flex-col items-center justify-center text-on-surface-variant/40">
          <span className="material-symbols-outlined text-xl">dashboard</span>
          <span className="text-[8px] uppercase tracking-widest mt-1 font-bold">Observatory</span>
        </button>
        <button onClick={() => onNavigate("history")} className="flex flex-col items-center justify-center text-on-surface-variant/40">
          <span className="material-symbols-outlined text-xl">payments</span>
          <span className="text-[8px] uppercase tracking-widest mt-1 font-bold">Income</span>
        </button>
        <button onClick={() => onNavigate("kyc")} className="flex flex-col items-center justify-center text-accent">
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
