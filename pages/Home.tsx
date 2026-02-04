import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Star, ThumbsUp, Truck, Users, Award, ChevronRight, Quote, Search, Car, Clock } from 'lucide-react';
import { VEHICLES, MAKES } from '../constants';
import VehicleCard from '../components/VehicleCard';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const featuredVehicles = VEHICLES.slice(0, 3);

  return (
    <div className="flex flex-col page-transition">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Luxury Car Close-up"
            className="w-full h-full object-cover animate-slow-zoom opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/80 to-slate-900"></div>

          {/* Animated Background Elements */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-600/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[150px] animate-pulse delay-700"></div>
        </div>

        <div className="container mx-auto px-4 z-10 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full glass-light text-primary-400 text-xs font-bold uppercase tracking-[0.2em] border border-white/10 shadow-2xl">
                <Star className="w-3 h-3 mr-2 fill-primary-400" />
                Excellence in Motion
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-8 tracking-tighter leading-none italic uppercase">
              Drive the <span className="text-gradient">Extraordinary</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              Experience a new standard of automotive excellence. Hand-selected premium vehicles, tailored for those who demand more.
            </p>

            <div className="glass p-2 rounded-2xl shadow-2xl border border-white/10 max-w-3xl mx-auto transform hover:scale-[1.02] transition-transform duration-500">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                <div className="relative group">
                  <select className="appearance-none w-full bg-slate-900/50 text-white p-4 rounded-xl border border-white/5 focus:border-primary-500/50 outline-none transition-all cursor-pointer text-sm">
                    <option value="">Select Make</option>
                    {MAKES.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 group-hover:text-primary-400 transition-colors">
                    <ChevronRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
                <div className="relative group">
                  <select className="appearance-none w-full bg-slate-900/50 text-white p-4 rounded-xl border border-white/5 focus:border-primary-500/50 outline-none transition-all cursor-pointer text-sm">
                    <option value="">Vehicle Type</option>
                    <option value="SUV">SUV</option>
                    <option value="Sedan">Sedan</option>
                    <option value="Truck">Truck</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 group-hover:text-primary-400 transition-colors">
                    <ChevronRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
                <div className="relative group">
                  <select className="appearance-none w-full bg-slate-900/50 text-white p-4 rounded-xl border border-white/5 focus:border-primary-500/50 outline-none transition-all cursor-pointer text-sm">
                    <option value="">Max Price</option>
                    <option value="30000">$30k</option>
                    <option value="50000">$50k</option>
                    <option value="100000">$100k+</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 group-hover:text-primary-400 transition-colors">
                    <ChevronRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
                <button
                  onClick={() => navigate('/inventory')}
                  className="bg-primary-600 hover:bg-primary-500 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-xl shadow-primary-600/20 hover:shadow-primary-600/40 flex items-center justify-center group"
                >
                  <Search className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                  Find Yours
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-40">
          <span className="text-[10px] uppercase tracking-[0.3em] text-white mb-2">Discover More</span>
          <div className="w-px h-12 bg-gradient-to-b from-primary-500 to-transparent"></div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="relative z-20 -mt-16 container mx-auto px-4">
        <div className="glass rounded-3xl p-8 md:p-12 border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] overflow-hidden">
          {/* Background Accent */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/5 blur-[80px] -mr-32 -mt-32"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {[
              {
                label: "Premium Selection",
                value: "150+",
                icon: <Car className="w-6 h-6" />,
                desc: "Hand-picked luxury fleet"
              },
              {
                label: "Trusted Partners",
                value: "24/7",
                icon: <Clock className="w-6 h-6" />,
                desc: "Always available support"
              },
              {
                label: "Client Satisfaction",
                value: "99%",
                icon: <ThumbsUp className="w-6 h-6" />,
                desc: "Rated 5-stars by thousands"
              },
              {
                label: "Years Experience",
                value: "15+",
                icon: <Award className="w-6 h-6" />,
                desc: "A legacy of auto excellence"
              }
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center lg:items-start group">
                <div className="w-12 h-12 rounded-2xl bg-slate-900/50 flex items-center justify-center text-primary-500 mb-6 border border-white/5 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500 shadow-xl group-hover:scale-110 group-hover:rotate-6">
                  {s.icon}
                </div>
                <div className="text-center lg:text-left">
                  <h3 className="text-4xl font-black text-white mb-2 tracking-tight group-hover:text-primary-400 transition-colors uppercase italic">
                    {s.value}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.2em] text-white font-bold mb-2">
                    {s.label}
                  </p>
                  <p className="text-slate-500 text-xs font-medium leading-relaxed">
                    {s.desc}
                  </p>
                </div>
                {i < 3 && (
                  <div className="hidden lg:block absolute right-[-24px] top-1/2 -translate-y-1/2 w-px h-16 bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Fleet */}
      <section className="py-32 bg-slate-900 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-20">
            <div className="text-center md:text-left mb-8 md:mb-0">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 uppercase italic">Elite <span className="text-primary-500">Inventory</span></h2>
              <div className="h-1.5 w-24 bg-primary-600 rounded-full md:mx-0 mx-auto"></div>
            </div>
            <Link to="/inventory" className="group flex items-center bg-slate-800 hover:bg-primary-600 px-8 py-3 rounded-full text-white font-bold transition-all border border-white/10 shadow-xl">
              Explorer Full Collection
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredVehicles.map((vehicle, idx) => (
              <div key={vehicle.id} style={{ animationDelay: `${idx * 150}ms` }} className="page-transition">
                <VehicleCard vehicle={vehicle} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-slate-850 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-600/5 blur-[120px]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary-600/20 rounded-3xl blur-3xl group-hover:opacity-40 transition-opacity opacity-20"></div>
              <img
                src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80"
                alt="High-end interior"
                className="rounded-3xl shadow-2xl relative border border-white/10"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white uppercase italic leading-tight">
                The GSMotors <br /><span className="text-primary-500">Philosophy</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed font-light">
                We don't just sell vehicles; we curate experiences. Every car in our showroom has been hand-selected for its performance, aesthetics, and mechanical integrity. Our mission is to provide an uncompromising journey from first glance to first drive.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: <ShieldCheck className="text-primary-500" />, title: "Precision Inspected", desc: "150+ point mechanical review" },
                  { icon: <Award className="text-primary-500" />, title: "Certified Heritage", desc: "Verifiable service history" }
                ].map((f, i) => (
                  <div key={i} className="flex flex-col p-6 rounded-2xl bg-slate-900/50 border border-white/5 hover:border-primary-500/30 transition-colors">
                    <div className="mb-4">{f.icon}</div>
                    <h4 className="text-white font-bold mb-1">{f.title}</h4>
                    <p className="text-slate-500 text-sm">{f.desc}</p>
                  </div>
                ))}
              </div>
              <Link to="/about" className="inline-block pt-4 text-primary-500 font-bold hover:text-white transition-colors uppercase tracking-widest text-sm underline underline-offset-8">
                Our Full Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Layer */}
      <section className="py-40 relative">
        <div className="absolute inset-0 bg-slate-900">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-3xl mx-auto space-y-10">
            <h2 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter uppercase italic">
              Start Your <span className="text-gradient">Legacy</span>
            </h2>
            <p className="text-xl text-slate-400 font-light">
              Luxury is within reach. Elevate your daily drive with GSMotors.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6 pt-6">
              <Link to="/financing" className="shine-effect bg-primary-600 hover:bg-primary-500 text-white font-black py-5 px-12 rounded-full shadow-2xl transition-all transform hover:scale-105 uppercase tracking-widest text-xs">
                Secure Financing
              </Link>
              <Link to="/trade-in" className="glass hover:bg-white/10 text-white font-black py-5 px-12 rounded-full transition-all transform hover:scale-105 uppercase tracking-widest text-xs border border-white/20">
                Trade Evaluation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Helper for icon
const DollarSign = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" x2="12" y1="2" y2="22" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
)

export default Home;