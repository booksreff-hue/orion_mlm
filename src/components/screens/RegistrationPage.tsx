import { useState } from "react";
import { motion } from "motion/react";

interface RegistrationPageProps {
  onBack: () => void;
  onSuccess: (distributorId: string) => void;
}

export default function RegistrationPage({ onBack, onSuccess }: RegistrationPageProps) {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-body p-4 md:p-8 selection:bg-green-500/30">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <button onClick={onBack} className="text-green-500 text-sm font-medium flex items-center gap-2 mb-4 hover:underline">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </button>
          <h1 className="font-display text-2xl font-bold text-white">New Registration</h1>
          <p className="text-slate-500 text-sm mt-1">Join Orion Marketing and start earning daily</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-8 space-y-6">
            <section className="bg-slate-800/50 border border-white/5 rounded-2xl p-6 space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center font-bold">1</div>
                <h3 className="font-semibold text-white">Sponsor Details</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Sponsor ID</label>
                  <div className="flex gap-2">
                    <input 
                      className="flex-1 h-11 bg-slate-950 border border-white/10 rounded-lg px-4 text-white focus:border-green-500 outline-none text-sm" 
                      placeholder="RMXXXXXXXX" 
                      defaultValue="RM5285799"
                    />
                    <button className="px-4 bg-green-500/10 border border-green-500/20 text-green-500 text-sm font-medium rounded-lg hover:bg-green-500/20 transition-colors">
                      Verify
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Sponsor Name</label>
                  <input 
                    readOnly 
                    className="w-full h-11 bg-slate-800 border border-white/10 rounded-lg px-4 text-white text-sm" 
                    value="Rajesh Kumar"
                  />
                </div>
              </div>

              {/* Position */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Select Position</label>
                <div className="flex gap-3">
                  <label className="flex-1 cursor-pointer">
                    <input type="radio" name="position" className="hidden peer" defaultChecked />
                    <div className="h-14 border border-white/10 rounded-xl flex items-center justify-center gap-3 peer-checked:border-green-500 peer-checked:bg-green-500/10 transition-all">
                      <div className="w-4 h-4 rounded-full border border-slate-600 flex items-center justify-center peer-checked:border-green-500">
                        <div className="w-2 h-2 rounded-full bg-green-500 scale-0 peer-checked:scale-100 transition-all"></div>
                      </div>
                      <span className="text-sm font-medium text-white">Left (Org 1)</span>
                    </div>
                  </label>
                  <label className="flex-1 cursor-pointer">
                    <input type="radio" name="position" className="hidden peer" />
                    <div className="h-14 border border-white/10 rounded-xl flex items-center justify-center gap-3 peer-checked:border-green-500 peer-checked:bg-green-500/10 transition-all">
                      <div className="w-4 h-4 rounded-full border border-slate-600 flex items-center justify-center peer-checked:border-green-500">
                        <div className="w-2 h-2 rounded-full bg-green-500 scale-0 peer-checked:scale-100 transition-all"></div>
                      </div>
                      <span className="text-sm font-medium text-white">Right (Org 2)</span>
                    </div>
                  </label>
                </div>
              </div>
            </section>

            {/* Personal Details */}
            <section className="bg-slate-800/50 border border-white/5 rounded-2xl p-6 space-y-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center font-bold">2</div>
                <h3 className="font-semibold text-white">Personal Details</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Full Name</label>
                  <input className="w-full h-11 bg-slate-950 border border-white/10 rounded-lg px-4 text-white focus:border-green-500 outline-none text-sm" placeholder="As per Aadhaar" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Mobile Number</label>
                  <input className="w-full h-11 bg-slate-950 border border-white/10 rounded-lg px-4 text-white focus:border-green-500 outline-none text-sm" placeholder="9876543210" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Email</label>
                  <input className="w-full h-11 bg-slate-950 border border-white/10 rounded-lg px-4 text-white focus:border-green-500 outline-none text-sm" placeholder="email@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Date of Birth</label>
                  <input type="date" className="w-full h-11 bg-slate-950 border border-white/10 rounded-lg px-4 text-white focus:border-green-500 outline-none text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Gender</label>
                  <select className="w-full h-11 bg-slate-950 border border-white/10 rounded-lg px-4 text-white focus:border-green-500 outline-none text-sm">
                    <option value="">Select Gender</option>
                    <option value="M">Male</option>
                    <option value="F">Female</option>
                    <option value="O">Other</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Bank Details */}
            <section className="bg-slate-800/50 border border-white/5 rounded-2xl p-6 space-y-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center font-bold">3</div>
                <h3 className="font-semibold text-white">Bank Details (For Payouts)</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">IFSC Code</label>
                  <input className="w-full h-11 bg-slate-950 border border-white/10 rounded-lg px-4 text-white focus:border-green-500 outline-none text-sm font-mono" placeholder="SBIN0001234" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Bank Name</label>
                  <input readOnly className="w-full h-11 bg-slate-800 border border-white/10 rounded-lg px-4 text-white text-sm" value="State Bank of India" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Account Number</label>
                  <input className="w-full h-11 bg-slate-950 border border-white/10 rounded-lg px-4 text-white focus:border-green-500 outline-none text-sm" placeholder="XXXXXXXXXXXX" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Re-enter Account</label>
                  <input className="w-full h-11 bg-slate-950 border border-white/10 rounded-lg px-4 text-white focus:border-green-500 outline-none text-sm" placeholder="XXXXXXXXXXXX" />
                </div>
              </div>
            </section>

            {/* Submit */}
            <button 
              onClick={() => onSuccess("RM5285799")}
              className="w-full h-14 bg-green-500 text-slate-900 font-display font-bold text-lg rounded-xl hover:bg-green-400 transition-all"
            >
              Complete Registration - ₹1,499
            </button>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <section className="bg-slate-800/50 border border-white/5 rounded-2xl p-6 sticky top-8">
              <h3 className="font-display text-lg font-semibold text-white mb-6">Registration Summary</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Registration Fee</span>
                  <span className="text-white font-semibold">₹1,499</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Validity</span>
                  <span className="text-white font-semibold">1 Year</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Status</span>
                  <span className="text-green-500 text-sm font-medium">Active</span>
                </div>
              </div>

              <div className="h-px bg-white/10 my-6"></div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">Payment Methods</p>
                <div className="flex gap-3">
                  <button className="flex-1 py-2 bg-slate-700/50 border border-white/10 rounded-lg text-xs text-white hover:bg-slate-700 transition-colors">
                    UPI
                  </button>
                  <button className="flex-1 py-2 bg-slate-700/50 border border-white/10 rounded-lg text-xs text-white hover:bg-slate-700 transition-colors">
                    Bank
                  </button>
                  <button className="flex-1 py-2 bg-slate-700/50 border border-white/10 rounded-lg text-xs text-white hover:bg-slate-700 transition-colors">
                    QR Code
                  </button>
                </div>
              </div>

              <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                <p className="text-xs text-green-500 font-medium mb-2">Important</p>
                <p className="text-xs text-slate-400">By registering, you agree to Orion Marketing's terms and income plan. Make sure to verify sponsor before payment.</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}