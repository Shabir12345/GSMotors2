import React, { useState, useEffect } from 'react';
import { DollarSign, CheckCircle, Calculator } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Financing: React.FC = () => {
  // Calculator State
  const [vehiclePrice, setVehiclePrice] = useState(25000);
  const [downPayment, setDownPayment] = useState(5000);
  const [term, setTerm] = useState(60);
  const [interestRate, setInterestRate] = useState(5.9);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const { addToast } = useToast();

  useEffect(() => {
    const principal = vehiclePrice - downPayment;
    const r = interestRate / 100 / 12;
    const n = term;
    
    if (principal > 0 && r > 0) {
        const payment = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        setMonthlyPayment(payment);
    } else {
        setMonthlyPayment(0);
    }
  }, [vehiclePrice, downPayment, term, interestRate]);

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      addToast('Application submitted successfully! We will contact you soon.', 'success');
  }

  return (
    <div className="bg-slate-900 min-h-screen">
      <div className="bg-slate-850 py-12 border-b border-slate-800">
        <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Financing Made Simple</h1>
            <p className="text-slate-400 max-w-2xl mx-auto">Whether you have perfect credit or are rebuilding, GSMotors works with top lenders to get you the best rates possible.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Calculator */}
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 shadow-xl h-fit">
                <div className="flex items-center space-x-3 mb-8 border-b border-slate-700 pb-4">
                    <Calculator className="text-primary-500 w-6 h-6" />
                    <h2 className="text-2xl font-bold text-white">Payment Calculator</h2>
                </div>

                <div className="space-y-8">
                    <div>
                        <label className="flex justify-between text-sm font-medium text-slate-300 mb-2">
                            <span>Vehicle Price</span>
                            <span className="text-white font-bold">${vehiclePrice.toLocaleString()}</span>
                        </label>
                        <input 
                            type="range" min="5000" max="100000" step="500"
                            value={vehiclePrice}
                            onChange={(e) => setVehiclePrice(Number(e.target.value))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary-500 hover:accent-primary-400 transition-colors"
                        />
                    </div>

                    <div>
                        <label className="flex justify-between text-sm font-medium text-slate-300 mb-2">
                            <span>Down Payment</span>
                            <span className="text-white font-bold">${downPayment.toLocaleString()}</span>
                        </label>
                        <input 
                            type="range" min="0" max={vehiclePrice} step="500"
                            value={downPayment}
                            onChange={(e) => setDownPayment(Number(e.target.value))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary-500 hover:accent-primary-400 transition-colors"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div>
                             <label className="block text-sm font-medium text-slate-300 mb-2">Term (Months)</label>
                             <select 
                                value={term}
                                onChange={(e) => setTerm(Number(e.target.value))}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary-500 outline-none"
                             >
                                 <option value="36">36 Months</option>
                                 <option value="48">48 Months</option>
                                 <option value="60">60 Months</option>
                                 <option value="72">72 Months</option>
                                 <option value="84">84 Months</option>
                             </select>
                        </div>
                         <div>
                             <label className="block text-sm font-medium text-slate-300 mb-2">Interest Rate (%)</label>
                             <input 
                                type="number" 
                                value={interestRate}
                                step="0.1"
                                onChange={(e) => setInterestRate(Number(e.target.value))}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary-500 outline-none"
                             />
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-xl p-6 mt-8 text-center border border-slate-700 shadow-inner">
                        <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider">Estimated Monthly Payment</p>
                        <p className="text-5xl font-bold text-white tracking-tight">${monthlyPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                        <p className="text-xs text-slate-600 mt-2">*Estimated payment. Taxes and fees not included.</p>
                    </div>
                </div>
            </div>

            {/* Application Form */}
            <div>
                 <h2 className="text-2xl font-bold text-white mb-6">Get Pre-Approved</h2>
                 <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-4">
                        <input required type="text" placeholder="First Name" className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white w-full focus:border-primary-500 outline-none focus:ring-1 focus:ring-primary-500 transition-shadow" />
                        <input required type="text" placeholder="Last Name" className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white w-full focus:border-primary-500 outline-none focus:ring-1 focus:ring-primary-500 transition-shadow" />
                    </div>
                    <input required type="email" placeholder="Email Address" className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white w-full focus:border-primary-500 outline-none focus:ring-1 focus:ring-primary-500 transition-shadow" />
                    <input required type="tel" placeholder="Phone Number" className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white w-full focus:border-primary-500 outline-none focus:ring-1 focus:ring-primary-500 transition-shadow" />
                    
                    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
                        <p className="text-sm text-slate-300 mb-2 font-medium">Employment Status</p>
                        <div className="flex space-x-6">
                            <label className="flex items-center space-x-2 text-slate-400 cursor-pointer hover:text-white transition-colors">
                                <input type="radio" name="employment" className="accent-primary-500 w-4 h-4" defaultChecked /> <span>Employed</span>
                            </label>
                             <label className="flex items-center space-x-2 text-slate-400 cursor-pointer hover:text-white transition-colors">
                                <input type="radio" name="employment" className="accent-primary-500 w-4 h-4" /> <span>Self-Employed</span>
                            </label>
                        </div>
                    </div>
                    
                    <button type="submit" className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-lg transition-all shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40 hover:-translate-y-0.5">
                        Submit Application
                    </button>
                    <p className="text-xs text-slate-500 text-center mt-4">By clicking Submit, you agree to our Terms and Privacy Policy.</p>
                 </form>

                 <div className="mt-8 space-y-4 bg-slate-800/50 p-6 rounded-xl border border-slate-700/50">
                     <div className="flex items-center space-x-3">
                         <CheckCircle className="text-green-500 w-5 h-5 shrink-0" />
                         <span className="text-slate-300 text-sm">No impact to your credit score to check rates</span>
                     </div>
                      <div className="flex items-center space-x-3">
                         <CheckCircle className="text-green-500 w-5 h-5 shrink-0" />
                         <span className="text-slate-300 text-sm">Fast, secure, and confidential process</span>
                     </div>
                 </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default Financing;