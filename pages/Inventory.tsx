import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, Search, CarFront } from 'lucide-react';
import { VEHICLES, MAKES } from '../constants';
import VehicleCard from '../components/VehicleCard';
import { BodyType } from '../types';

const Inventory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMake, setSelectedMake] = useState('All');
  const [selectedBody, setSelectedBody] = useState('All');
  const [maxPrice, setMaxPrice] = useState<number>(100000);
  const [sortOrder, setSortOrder] = useState('newest'); // 'newest', 'price-asc', 'price-desc'

  const filteredVehicles = useMemo(() => {
    return VEHICLES.filter((vehicle) => {
      const matchesSearch = 
        vehicle.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicle.model.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesMake = selectedMake === 'All' || vehicle.make === selectedMake;
      const matchesBody = selectedBody === 'All' || vehicle.bodyType === selectedBody;
      const matchesPrice = vehicle.price <= maxPrice;

      return matchesSearch && matchesMake && matchesBody && matchesPrice;
    }).sort((a, b) => {
        if (sortOrder === 'price-asc') return a.price - b.price;
        if (sortOrder === 'price-desc') return b.price - a.price;
        // Default newest
        return b.year - a.year;
    });
  }, [searchTerm, selectedMake, selectedBody, maxPrice, sortOrder]);

  return (
    <div className="bg-slate-900 min-h-screen pb-12">
      {/* Header */}
      <div className="bg-slate-850 border-b border-slate-800 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-white mb-2">Our Inventory</h1>
          <p className="text-slate-400 text-lg">Browse our collection of high-quality pre-owned vehicles.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-1/4 space-y-6">
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 sticky top-24 shadow-xl">
                <div className="flex items-center space-x-2 mb-6 border-b border-slate-700 pb-4">
                    <Filter className="w-5 h-5 text-primary-500" />
                    <h2 className="text-lg font-semibold text-white">Filters</h2>
                </div>

                {/* Search */}
                <div className="mb-6">
                    <label className="block text-sm font-medium text-slate-300 mb-2">Search</label>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-4 h-4" />
                        <input 
                            type="text" 
                            placeholder="Make, Model..." 
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 pl-9 pr-3 text-sm text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Make */}
                <div className="mb-6">
                     <label className="block text-sm font-medium text-slate-300 mb-2">Make</label>
                     <select 
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-3 text-sm text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                        value={selectedMake}
                        onChange={(e) => setSelectedMake(e.target.value)}
                     >
                         <option value="All">All Makes</option>
                         {MAKES.map(make => (
                             <option key={make} value={make}>{make}</option>
                         ))}
                     </select>
                </div>

                {/* Body Type */}
                 <div className="mb-6">
                     <label className="block text-sm font-medium text-slate-300 mb-2">Body Type</label>
                     <select 
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-3 text-sm text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                        value={selectedBody}
                        onChange={(e) => setSelectedBody(e.target.value)}
                     >
                         <option value="All">All Types</option>
                         {Object.values(BodyType).map(type => (
                             <option key={type} value={type}>{type}</option>
                         ))}
                     </select>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                    <div className="flex justify-between mb-2">
                         <label className="block text-sm font-medium text-slate-300">Max Price</label>
                         <span className="text-sm text-primary-400 font-bold">${maxPrice.toLocaleString()}</span>
                    </div>
                    <input 
                        type="range" 
                        min="5000" 
                        max="100000" 
                        step="1000"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(Number(e.target.value))}
                        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary-500"
                    />
                </div>

                <button 
                    onClick={() => {
                        setSearchTerm('');
                        setSelectedMake('All');
                        setSelectedBody('All');
                        setMaxPrice(100000);
                        setSortOrder('newest');
                    }}
                    className="w-full py-2.5 text-sm text-slate-400 hover:text-white border border-slate-600 hover:border-slate-500 rounded-lg transition-colors font-medium"
                >
                    Reset Filters
                </button>
            </div>
        </aside>

        {/* Results Grid */}
        <main className="w-full lg:w-3/4">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-md">
                <span className="text-slate-300 text-sm mb-2 sm:mb-0">Showing <span className="font-bold text-white">{filteredVehicles.length}</span> vehicles</span>
                
                <div className="flex items-center space-x-2">
                    <SlidersHorizontal className="w-4 h-4 text-slate-400" />
                    <select 
                        className="bg-slate-900 border border-slate-700 rounded-lg py-1.5 px-3 text-sm text-white focus:outline-none focus:border-primary-500"
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                    >
                        <option value="newest">Newest First</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                    </select>
                </div>
            </div>

            {filteredVehicles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredVehicles.map(vehicle => (
                        <VehicleCard key={vehicle.id} vehicle={vehicle} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-32 bg-slate-800/50 rounded-xl border-2 border-slate-700 border-dashed flex flex-col items-center justify-center">
                    <div className="bg-slate-700/50 p-4 rounded-full mb-4">
                        <CarFront className="w-10 h-10 text-slate-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">No vehicles found</h3>
                    <p className="text-slate-400 max-w-sm mx-auto">We couldn't find any vehicles matching your criteria. Try adjusting your filters or check back later.</p>
                </div>
            )}
        </main>
      </div>
    </div>
  );
};

export default Inventory;