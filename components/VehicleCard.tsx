import React from 'react';
import { Link } from 'react-router-dom';
import { Vehicle } from '../types';
import { Calendar, Gauge, Fuel, CheckCircle } from 'lucide-react';

interface VehicleCardProps {
  vehicle: Vehicle;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/5 shadow-2xl hover:shadow-primary-600/10 hover:border-primary-500/30 transition-all duration-500 group">
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={vehicle.image}
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
        <div className="absolute top-4 left-4 glass-light text-white text-[10px] uppercase font-black px-3 py-1 rounded-full shadow-2xl border border-white/10 tracking-widest">
          {vehicle.bodyType}
        </div>
        {vehicle.isCertified && (
          <div className="absolute top-4 right-4 bg-primary-600 text-white text-[10px] uppercase font-black px-3 py-1 rounded-full shadow-2xl flex items-center space-x-1 tracking-widest">
            <CheckCircle className="w-3 h-3" />
            <span>Certified</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors tracking-tight">
            {vehicle.year} {vehicle.make} {vehicle.model}
          </h3>
          <p className="text-slate-500 text-xs uppercase tracking-widest font-bold mt-1">{vehicle.transmission} • {vehicle.color}</p>
        </div>

        <div className="flex justify-between items-baseline mb-6">
          <span className="text-2xl font-black text-white">${vehicle.price.toLocaleString()}</span>
          <span className="text-slate-600 text-xs line-through font-medium">${(vehicle.price * 1.05).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-1 mb-6 border-y border-white/5 py-4">
          <div className="flex flex-col items-center text-slate-400 border-r border-white/5">
            <Gauge className="w-4 h-4 text-primary-500 mb-1" />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{vehicle.mileage.toLocaleString()} mi</span>
          </div>
          <div className="flex flex-col items-center text-slate-400 border-r border-white/5">
            <Calendar className="w-4 h-4 text-primary-500 mb-1" />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{vehicle.year}</span>
          </div>
          <div className="flex flex-col items-center text-slate-400">
            <Fuel className="w-4 h-4 text-primary-500 mb-1" />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{vehicle.fuelType.split(' ')[0]}</span>
          </div>
        </div>

        <Link
          to={`/vehicle/${vehicle.id}`}
          className="shine-effect block w-full text-center bg-transparent hover:bg-primary-600 text-white py-3 rounded-xl font-black uppercase text-xs tracking-widest transition-all duration-300 border border-white/10 hover:border-primary-600 shadow-xl"
        >
          View Masterpiece
        </Link>
      </div>
    </div>
  );
};

export default VehicleCard;