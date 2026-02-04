import React from 'react';
import { ShoppingBag, Landmark, Truck, ShieldCheck, Car, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
    const services = [
        {
            icon: <ShoppingBag className="w-10 h-10 text-primary-500" />,
            title: 'Retail Sales',
            description: 'Find your next vehicle from our curated selection of premium pre-owned cars, SUVs, and trucks. Each vehicle is cleaned, detailed, and ready for the road.',
            link: '/inventory',
            cta: 'Browse Inventory'
        },
        {
            icon: <Landmark className="w-10 h-10 text-primary-500" />,
            title: 'Financing Solutions',
            description: 'We work with a network of trusted lenders to provide competitive rates and flexible terms for all credit types. Get pre-approved in minutes.',
            link: '/financing',
            cta: 'Apply for Financing'
        },
        {
            icon: <Car className="w-10 h-10 text-primary-500" />,
            title: 'Wholesale Program',
            description: 'Exclusive access for licensed dealers to our wholesale inventory. Volume discounts and streamlined bidding processes available.',
            link: '/wholesale',
            cta: 'Wholesale Portal'
        },
        {
            icon: <Truck className="w-10 h-10 text-primary-500" />,
            title: 'Trade-In Services',
            description: 'Get an instant, fair-market cash offer for your current vehicle. We make trading up simple and transparent.',
            link: '/trade-in',
            cta: 'Value Your Trade'
        },
        {
            icon: <ShieldCheck className="w-10 h-10 text-primary-500" />,
            title: '150-Point Inspection',
            description: 'Every vehicle we sell undergoes a comprehensive mechanical and safety inspection. We don\'t sell anything we wouldn\'t drive ourselves.',
            link: '/contact',
            cta: 'Learn More'
        },
        {
            icon: <HelpCircle className="w-10 h-10 text-primary-500" />,
            title: 'Concierge Sourcing',
            description: 'Looking for something specific? Our team can source the exact make, model, and trim you desire through our nationwide network.',
            link: '/contact',
            cta: 'Consignment Inquiry'
        }
    ];

    return (
        <div className="bg-slate-900 min-h-screen">
            {/* Hero Section */}
            <section className="relative py-24 overflow-hidden border-b border-slate-800">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent"></div>
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
                        Comprehensive <span className="text-primary-500">Auto Services</span>
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        From finding your dream car to securing the best financing, we provide end-to-end solutions for your automotive needs.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, idx) => (
                            <div key={idx} className="bg-slate-850 p-10 rounded-2xl border border-slate-700/50 hover:border-primary-500/50 transition-all duration-300 group hover:-translate-y-2 shadow-xl shadow-slate-950/20">
                                <div className="mb-6 bg-slate-900 w-20 h-20 rounded-2xl flex items-center justify-center border border-slate-700 group-hover:scale-110 transition-transform">
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                                <p className="text-slate-400 leading-relaxed mb-8 h-24">
                                    {service.description}
                                </p>
                                <Link
                                    to={service.link}
                                    className="inline-flex items-center text-primary-500 font-bold hover:text-primary-400 transition-colors"
                                >
                                    {service.cta} <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Banner */}
            <section className="py-24 bg-primary-900/10 border-y border-primary-900/20 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary-600/5 backdrop-blur-3xl"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h2 className="text-4xl font-bold text-white mb-8">Ready to get started?</h2>
                    <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
                        Our team is standing by to help you with any questions. Connect with an automotive specialist today.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                        <Link to="/contact" className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 px-10 rounded-xl shadow-lg transition-all hover:scale-105">
                            Contact Specialist
                        </Link>
                        <Link to="/inventory" className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 px-10 rounded-xl shadow-lg transition-all border border-slate-700">
                            View Inventory
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
