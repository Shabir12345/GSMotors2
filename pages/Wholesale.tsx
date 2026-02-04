import React, { useState } from 'react';
import { Lock, Briefcase, Globe, BarChart, ChevronRight } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Wholesale: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { addToast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if(email && password) {
        setIsLoggedIn(true);
        addToast('Welcome back, Partner!', 'success');
    } else {
        addToast('Please enter credentials', 'error');
    }
  };

  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-800 py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-900/10 skew-x-12 transform translate-x-1/2"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">GSMotors Wholesale Network</h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                Exclusive access for dealers, exporters, and fleet managers. Bulk pricing, logistics support, and priority inventory.
            </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Benefits */}
            <div className="space-y-12">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-6">Partner Benefits</h2>
                    <div className="space-y-6">
                        <div className="flex items-start bg-slate-800/50 p-4 rounded-lg border border-slate-700/50 hover:border-primary-500/50 transition-colors">
                            <div className="bg-primary-900/30 p-3 rounded-lg mr-4">
                                <Globe className="w-6 h-6 text-primary-500" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white">Global Export Support</h3>
                                <p className="text-slate-400 mt-1">We handle documentation, port delivery, and customs clearance assistance for our international partners.</p>
                            </div>
                        </div>
                        <div className="flex items-start bg-slate-800/50 p-4 rounded-lg border border-slate-700/50 hover:border-primary-500/50 transition-colors">
                             <div className="bg-primary-900/30 p-3 rounded-lg mr-4">
                                <Briefcase className="w-6 h-6 text-primary-500" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white">Volume Discounts</h3>
                                <p className="text-slate-400 mt-1">Tiered pricing structures for bulk purchases. The more you buy, the more you save.</p>
                            </div>
                        </div>
                         <div className="flex items-start bg-slate-800/50 p-4 rounded-lg border border-slate-700/50 hover:border-primary-500/50 transition-colors">
                             <div className="bg-primary-900/30 p-3 rounded-lg mr-4">
                                <BarChart className="w-6 h-6 text-primary-500" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white">Market Intelligence</h3>
                                <p className="text-slate-400 mt-1">Access to our proprietary market data to help you make informed purchasing decisions.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-800 p-8 rounded-xl border border-slate-700">
                    <h3 className="text-xl font-bold text-white mb-4">Become a Partner</h3>
                    <p className="text-slate-400 mb-6">New to GSMotors Wholesale? Apply today to get access to our dealer-only inventory.</p>
                    <button className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-2.5 rounded-lg font-medium transition-colors border border-slate-600">Apply Now</button>
                </div>
            </div>

            {/* Login Portal */}
            <div className="bg-slate-800 p-8 md:p-12 rounded-2xl border border-slate-700 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-600 to-blue-500"></div>
                {!isLoggedIn ? (
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4 ring-4 ring-slate-800">
                                <Lock className="w-8 h-8 text-primary-500" />
                            </div>
                            <h2 className="text-2xl font-bold text-white">Partner Login</h2>
                            <p className="text-slate-400">Please sign in to view wholesale inventory</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Business Email</label>
                            <input 
                                type="email" 
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg py-3 px-4 text-white focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                                placeholder="name@dealership.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                            <input 
                                type="password" 
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg py-3 px-4 text-white focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                                placeholder="••••••••"
                            />
                        </div>

                        <button 
                            type="submit"
                            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-primary-600/20"
                        >
                            Access Portal
                        </button>
                        
                        <div className="text-center mt-4">
                            <a href="#" className="text-sm text-primary-400 hover:text-primary-300">Forgot password?</a>
                        </div>
                    </form>
                ) : (
                    <div className="text-center py-12 animate-in fade-in zoom-in duration-300">
                        <div className="w-20 h-20 bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/30 shadow-[0_0_20px_rgba(34,197,94,0.2)]">
                             <Briefcase className="w-10 h-10 text-green-500" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-2">Welcome Back!</h2>
                        <p className="text-slate-400 mb-8 text-lg">You have access to <span className="text-white font-bold">154</span> wholesale units.</p>
                        <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40 transition-all flex items-center justify-center mx-auto">
                            View Wholesale Dashboard <ChevronRight className="w-5 h-5 ml-2" />
                        </button>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Wholesale;