import React from 'react';
import { Camera, Check, RefreshCw } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const TradeIn: React.FC = () => {
  const { addToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Trade-in estimate sent to your email!', 'success');
  };

  return (
    <div className="bg-slate-900 min-h-screen pb-12">
      <div className="bg-slate-850 py-12 border-b border-slate-800">
        <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Value Your Trade</h1>
            <p className="text-slate-400 max-w-2xl mx-auto">Upgrade your ride today. Get an instant estimate for your current vehicle.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12">
        <div className="max-w-3xl mx-auto bg-slate-800 rounded-xl border border-slate-700 p-8 shadow-xl">
            <form className="space-y-8" onSubmit={handleSubmit}>
                {/* Vehicle Info */}
                <div>
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                        <RefreshCw className="w-5 h-5 mr-2 text-primary-500" /> Vehicle Information
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <select className="bg-slate-900 border border-slate-700 rounded p-3 text-white w-full outline-none focus:border-primary-500">
                            <option>Year</option>
                            <option>2022</option>
                            <option>2021</option>
                            <option>2020</option>
                        </select>
                        <select className="bg-slate-900 border border-slate-700 rounded p-3 text-white w-full outline-none focus:border-primary-500">
                            <option>Make</option>
                            <option>Toyota</option>
                            <option>Honda</option>
                            <option>Ford</option>
                        </select>
                        <select className="bg-slate-900 border border-slate-700 rounded p-3 text-white w-full outline-none focus:border-primary-500">
                            <option>Model</option>
                        </select>
                        <select className="bg-slate-900 border border-slate-700 rounded p-3 text-white w-full outline-none focus:border-primary-500">
                            <option>Trim</option>
                        </select>
                         <input type="number" placeholder="Mileage" className="bg-slate-900 border border-slate-700 rounded p-3 text-white w-full outline-none focus:border-primary-500" />
                          <select className="bg-slate-900 border border-slate-700 rounded p-3 text-white w-full outline-none focus:border-primary-500">
                            <option>Condition</option>
                            <option>Excellent</option>
                            <option>Good</option>
                            <option>Fair</option>
                        </select>
                    </div>
                </div>

                {/* Uploads */}
                <div className="border-t border-slate-700 pt-6">
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                        <Camera className="w-5 h-5 mr-2 text-primary-500" /> Upload Photos (Optional)
                    </h2>
                    <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:bg-slate-700/50 transition-colors cursor-pointer group">
                        <p className="text-slate-400 group-hover:text-white transition-colors">Drag and drop photos here, or click to browse.</p>
                        <p className="text-xs text-slate-500 mt-2">Front, Back, Interior, Odometer</p>
                    </div>
                </div>

                {/* Contact */}
                <div className="border-t border-slate-700 pt-6">
                    <h2 className="text-xl font-bold text-white mb-4">Contact Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input required type="text" placeholder="Full Name" className="bg-slate-900 border border-slate-700 rounded p-3 text-white w-full outline-none focus:border-primary-500" />
                        <input required type="email" placeholder="Email" className="bg-slate-900 border border-slate-700 rounded p-3 text-white w-full outline-none focus:border-primary-500" />
                        <input required type="tel" placeholder="Phone" className="bg-slate-900 border border-slate-700 rounded p-3 text-white w-full outline-none focus:border-primary-500" />
                    </div>
                </div>

                <button type="submit" className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary-600/20 transition-transform active:scale-95">
                    Get My Offer
                </button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default TradeIn;