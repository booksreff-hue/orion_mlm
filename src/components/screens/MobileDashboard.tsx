import { motion } from "motion/react";
import { formatINR } from "../../utils/currency";
import logo from "/src/assets/logo.png";

interface NavProps {
  onNavigate: (view: string) => void;
}

export default function MobileDashboard({ onNavigate }: NavProps) {
  return (
    <div className="bg-slate-900 text-slate-100 font-body min-h-screen selection:bg-green-500/30 pb-24">
      {/* Header - Dark bar */}
      <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-white/5 px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Orion" className="w-9 h-9 rounded-full object-cover" />
            <span className="font-display font-bold text-base tracking-wider">ORION</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-green-500">
              AK
            </div>
          </div>
        </div>
      </header>

      <motion.main 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-4 pt-6 space-y-6"
      >
        {/* Welcome */}
        <section>
          <p className="text-green-500 text-xs font-medium uppercase tracking-wide mb-1">Welcome Back</p>
          <h1 className="font-display text-2xl font-bold text-white mb-1">Alex Kumar</h1>
          <p className="text-slate-500 text-sm">ID: RM5285799</p>
        </section>

        {/* Wallet Card */}
        <section className="bg-gradient-to-br from-green-600 to-green-500 rounded-2xl p-6 shadow-lg">
          <p className="text-green-100 text-xs font-medium uppercase tracking-wide mb-1">Total Earnings</p>
          <div className="text-4xl font-display font-bold text-slate-900 mb-4">{formatINR(42890)}</div>
          <div className="flex gap-3">
            <button className="flex-1 bg-slate-900/20 text-slate-900 font-semibold py-2.5 rounded-xl text-sm hover:bg-slate-900/30 transition-colors">
              Withdraw
            </button>
            <button className="flex-1 bg-slate-900 text-green-500 font-semibold py-2.5 rounded-xl text-sm hover:bg-slate-800 transition-colors">
              Add Member
            </button>
          </div>
        </section>

        {/* SP Tree */}
        <section>
          <h2 className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-3">Business Points (SP)</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-800/50 border border-white/5 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">Left Team</p>
              <p className="font-display text-2xl font-bold text-white">1,034</p>
              <p className="text-green-500 text-xs mt-1">+25 today</p>
            </div>
            <div className="bg-slate-800/50 border border-white/5 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">Right Team</p>
              <p className="font-display text-2xl font-bold text-white">1,185</p>
              <p className="text-slate-500 text-xs mt-1">Stable</p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-3">Quick Actions</h2>
          <div className="grid grid-cols-4 gap-2">
            {[
              { icon: "M12 4v16m-8-8h16", label: "Add" },
              { icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z", label: "Team" },
              { icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z", label: "Wallet" },
              { icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01", label: "History" }
            ].map((action, i) => (
              <button key={i} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-800/30 border border-white/5 hover:bg-slate-800/60 transition-colors">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={action.icon} />
                </svg>
                <span className="text-[10px] text-slate-400">{action.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section>
          <h2 className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-3">Recent Activity</h2>
          <div className="space-y-2">
            {[
              { title: "Binary Income", amount: 1200, time: "2 hours ago", status: "Success" },
              { title: "Direct Bonus", amount: 450, time: "5 hours ago", status: "Success" },
              { title: "Team Join", amount: null, time: "1 day ago", status: "New" }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-800/30 border border-white/5 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <p className="text-xs text-slate-500">{item.time}</p>
                  </div>
                </div>
                {item.amount && (
                  <div className="text-right">
                    <p className="text-sm font-semibold text-green-500">{formatINR(item.amount)}</p>
                    <p className="text-xs text-green-500/70">{item.status}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Rank Info */}
        <section className="bg-slate-800/30 border border-green-500/20 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Silver Star</p>
              <p className="text-xs text-slate-500">Next: Gold Star (need 500 more SP)</p>
            </div>
          </div>
          <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
            <div className="bg-green-500 h-full rounded-full" style={{ width: '65%' }}></div>
          </div>
        </section>
      </motion.main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-t border-white/5 flex justify-around items-center py-3 px-2">
        <button onClick={() => onNavigate("dashboard")} className="flex flex-col items-center gap-1 text-green-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button onClick={() => onNavigate("history")} className="flex flex-col items-center gap-1 text-slate-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-[10px] font-medium">Income</span>
        </button>
        <button onClick={() => onNavigate("tree")} className="flex flex-col items-center gap-1 text-slate-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span className="text-[10px] font-medium">Team</span>
        </button>
        <button onClick={() => onNavigate("profile")} className="flex flex-col items-center gap-1 text-slate-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </nav>
    </div>
  );
}