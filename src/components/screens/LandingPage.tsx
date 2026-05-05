import { motion } from "motion/react";
import logo from "/src/assets/logo.png";

interface LandingPageProps {
  onJoin: () => void;
  onLogin: () => void;
}

export default function LandingPage({ onJoin, onLogin }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-main font-body flex flex-col">
      {/* Header - Dark bar */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-slate-900/95 backdrop-blur-md border-b border-white/5">
        <div className="h-full flex items-center justify-between px-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-green-500 shadow-md">
              <img src={logo} alt="Orion Marketing" className="w-full h-full object-cover" />
            </div>
            <span className="font-display font-bold text-xl tracking-widest">ORION</span>
          </div>
          <button onClick={onLogin} className="text-sm font-medium text-slate-400 hover:text-green-500 transition-colors">
            Login
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <img 
            src={logo} 
            alt="Orion Marketing" 
            className="w-32 h-32 rounded-full mx-auto shadow-lg shadow-green-500/20"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display text-4xl md:text-5xl font-bold text-white mb-4"
        >
          Grow Your <span className="text-green-500">Network</span>, Earn Real Money
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-slate-400 text-lg md:text-xl max-w-xl mb-8"
        >
          Join India's trusted business network. Earn daily income, build your team, and achieve financial freedom.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 w-full max-w-sm"
        >
          <button
            onClick={onJoin}
            className="flex-1 bg-green-500 text-slate-900 font-display font-bold py-3.5 px-8 rounded-xl hover:bg-green-400 transition-all"
          >
            Join Now
          </button>
          <button
            onClick={onLogin}
            className="flex-1 border border-slate-600 text-white font-display font-medium py-3.5 px-8 rounded-xl hover:bg-white/5 transition-all"
          >
            Login
          </button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span>10,000+ Active Members</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span>Instant Payouts</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            <span>24/7 Support</span>
          </div>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-white text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: "1", title: "Register", desc: "Sign up with your sponsor ID and pay one-time registration fee" },
              { num: "2", title: "Build Team", desc: "Add members to your left and right organization" },
              { num: "3", title: "Earn Daily", desc: "Get paid every day through binary matching bonus" }
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-800/50 border border-white/5 p-6 rounded-2xl"
              >
                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 font-display font-bold text-xl mb-4">
                  {step.num}
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Income Plans */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-white text-center mb-4">Income Plan</h2>
          <p className="text-slate-400 text-center mb-12">Multiple ways to earn with Orion Marketing</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Binary Income", percent: "₹10/pair", desc: "Daily matching bonus" },
              { title: "Direct Bonus", percent: "10%", desc: "On direct referral" },
              { title: "Level Income", percent: "5%", desc: "Up to 5 levels" },
              { title: "Rank Bonus", percent: "₹50K", desc: "Monthly rewards" }
            ].map((plan, i) => (
              <div key={i} className="bg-slate-800/50 border border-white/5 p-5 rounded-xl hover:border-green-500/30 transition-colors">
                <div className="text-green-500 font-display font-bold text-xl mb-1">{plan.percent}</div>
                <div className="font-semibold text-white text-sm mb-1">{plan.title}</div>
                <div className="text-slate-500 text-xs">{plan.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto bg-gradient-to-r from-green-600 to-green-500 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">Ready to Start Earning?</h2>
          <p className="text-slate-800 mb-8">Join thousands of Indians building their network and earning daily income.</p>
          <button
            onClick={onJoin}
            className="bg-slate-900 text-white font-display font-semibold py-3.5 px-10 rounded-xl hover:bg-slate-800 transition-all"
          >
            Register Now - ₹1,499
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-12 px-4 border-t border-white/5">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Orion Marketing" className="h-8 w-8 rounded-full object-cover" />
            <span className="font-display font-bold text-white text-sm">ORION MARKETING</span>
          </div>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">About</a>
            <a href="#" className="hover:text-white transition-colors">Plan</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-slate-600 text-xs">© 2025 Orion Marketing. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}