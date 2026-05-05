import { motion } from "motion/react";
import logo from "/src/assets/logo.png";

interface LoginProps {
  onLogin: (role: "member" | "admin" | "mobile") => void;
}

export default function DesktopLogin({ onLogin }: LoginProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-slate-900">
      {/* Subtle gradient backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-green-500/5 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/5 blur-[100px] rounded-full"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[420px] bg-slate-800/80 border border-white/5 rounded-2xl p-8 md:p-10 shadow-xl relative z-10"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/20">
            <img src={logo} alt="Orion Marketing" className="w-12 h-12 rounded-full object-cover" />
          </div>
          <h1 className="font-display text-2xl font-bold text-white mb-2">ORION MARKETING</h1>
          <p className="text-slate-500 text-sm">Distributor Login</p>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Distributor ID</label>
            <div className="relative">
              <input 
                className="w-full h-12 bg-slate-950 border border-white/10 rounded-xl px-4 text-white focus:border-green-500 outline-none text-sm" 
                placeholder="RMXXXXXXXX"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Password</label>
              <button className="text-xs text-green-500 font-medium hover:underline">Forgot?</button>
            </div>
            <input 
              type="password"
              className="w-full h-12 bg-slate-950 border border-white/10 rounded-xl px-4 text-white focus:border-green-500 outline-none text-sm" 
              placeholder="••••••••"
            />
          </div>

          <button 
            onClick={() => onLogin("member")}
            className="w-full h-12 bg-green-500 text-slate-900 font-display font-semibold rounded-xl hover:bg-green-400 transition-all"
          >
            Login
          </button>

          <div className="flex items-center gap-4 py-2">
            <div className="flex-1 h-px bg-white/10"></div>
            <span className="text-xs text-slate-500">Or</span>
            <div className="flex-1 h-px bg-white/10"></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => onLogin("admin")}
              className="h-11 border border-white/10 rounded-xl text-sm text-slate-300 font-medium hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
            >
              Admin Login
            </button>
            <button 
              onClick={() => onLogin("mobile")}
              className="h-11 border border-white/10 rounded-xl text-sm text-slate-300 font-medium hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
            >
              Mobile App
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          New distributor? <span onClick={() => onLogin("register" as any)} className="text-green-500 font-medium cursor-pointer hover:underline">Register now</span>
        </p>
      </motion.div>
    </div>
  );
}