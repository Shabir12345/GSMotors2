import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { VEHICLES } from '../constants';
import { Check, Calendar, Gauge, Fuel, Shield, MessageSquare, Tag, ChevronLeft, ChevronRight } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const VehicleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const vehicle = VEHICLES.find(v => v.id === id);
  const [activeImage, setActiveImage] = useState(vehicle?.image);
  const { addToast } = useToast();

  if (!vehicle) {
    return <div className="p-20 text-center text-white">Vehicle not found.</div>;
  }

  const handleAction = (action: string) => {
    addToast(`${action} request received! We'll contact you shortly.`, 'success');
  };

  return (
    <div className="bg-slate-900 min-h-screen pb-12">
      {/* Breadcrumb */}
      <div className="bg-slate-850 py-4 border-b border-slate-800">
        <div className="container mx-auto px-4">
            <div className="text-sm text-slate-400">
                <Link to="/" className="hover:text-primary-400 transition-colors">Home</Link> / <Link to="/inventory" className="hover:text-primary-400 transition-colors">Inventory</Link> / <span className="text-white font-medium">{vehicle.year} {vehicle.make} {vehicle.model}</span>
            </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Images & Desc */}
            <div className="lg:col-span-2 space-y-8">
                {/* Image Gallery */}
                <div className="space-y-4">
                    <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-800 border border-slate-700 shadow-xl relative group">
                        <img src={activeImage || vehicle.image} alt={vehicle.model} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                    </div>
                    <div className="flex space-x-3 overflow-x-auto pb-4 scrollbar-thin">
                        {vehicle.images.map((img, idx) => (
                            <button 
                                key={idx} 
                                onClick={() => setActiveImage(img)}
                                className={`flex-shrink-0 w-28 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${activeImage === img ? 'border-primary-500 ring-2 ring-primary-500/30 scale-105' : 'border-slate-700 opacity-60 hover:opacity-100'}`}
                            >
                                <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tabs / Info */}
                <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 shadow-lg">
                    <h3 className="text-2xl font-bold text-white mb-4">Vehicle Description</h3>
                    <p className="text-slate-300 leading-relaxed mb-8 text-lg">{vehicle.description}</p>
                    
                    <h3 className="text-2xl font-bold text-white mb-6">Key Features</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {vehicle.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center space-x-3 text-slate-300 bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                                <div className="bg-green-900/30 p-1 rounded-full">
                                    <Check className="w-4 h-4 text-green-500" />
                                </div>
                                <span className="font-medium">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Column: Pricing & Contact */}
            <div className="space-y-6">
                <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-xl sticky top-24">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-white mb-2">{vehicle.year} {vehicle.make} {vehicle.model}</h1>
                        <p className="text-slate-400 text-lg">{vehicle.mileage.toLocaleString()} miles</p>
                    </div>

                    <div className="flex justify-between items-center mb-8 pb-6 border-b border-slate-700">
                        <div>
                             <p className="text-sm text-slate-400 font-medium uppercase tracking-wide">Our Price</p>
                             <p className="text-4xl font-bold text-white">${vehicle.price.toLocaleString()}</p>
                        </div>
                        {vehicle.isCertified && (
                            <div className="bg-green-900/20 border border-green-500/30 text-green-400 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center shadow-[0_0_15px_rgba(34,197,94,0.1)]">
                                <Shield className="w-4 h-4 mr-2" /> Certified
                            </div>
                        )}
                    </div>

                    {/* Quick Specs */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-700">
                            <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Body Type</p>
                            <p className="font-semibold text-white">{vehicle.bodyType}</p>
                        </div>
                         <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-700">
                            <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Fuel</p>
                            <p className="font-semibold text-white">{vehicle.fuelType}</p>
                        </div>
                        <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-700">
                            <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Transmission</p>
                            <p className="font-semibold text-white">{vehicle.transmission}</p>
                        </div>
                         <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-700">
                            <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">VIN</p>
                            <p className="font-semibold text-white text-xs truncate" title={vehicle.vin}>{vehicle.vin}</p>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-4">
                        <button 
                            onClick={() => handleAction('Availability check')}
                            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40 hover:scale-[1.02] active:scale-[0.98]"
                        >
                            Confirm Availability
                        </button>
                        <Link to="/financing" className="block w-full text-center bg-slate-700 hover:bg-slate-600 text-white font-bold py-4 rounded-xl transition-all border border-slate-600 hover:border-slate-500">
                            Calculate Financing
                        </Link>
                         <button 
                            onClick={() => handleAction('Offer')}
                            className="w-full bg-transparent border-2 border-primary-600 text-primary-500 hover:bg-primary-600/10 font-bold py-4 rounded-xl transition-colors flex items-center justify-center"
                        >
                            <MessageSquare className="w-5 h-5 mr-2" /> Make an Offer
                        </button>
                    </div>

                    <div className="mt-8 text-center pt-6 border-t border-slate-700">
                         <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Questions?</p>
                         <a href="tel:1-800-GSM-AUTO" className="text-xl font-bold text-white hover:text-primary-400 transition-colors">1-800-GSM-AUTO</a>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;