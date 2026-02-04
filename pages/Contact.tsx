import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Contact: React.FC = () => {
  const { addToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      addToast('Message sent! We will respond within 24 hours.', 'success');
  }

  return (
    <div className="bg-slate-900 min-h-screen pb-12">
      <div className="bg-slate-850 py-12 border-b border-slate-800">
        <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Contact Us</h1>
            <p className="text-slate-400">We are here to help with all your automotive needs.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Info */}
            <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-primary-500/50 transition-colors">
                        <Phone className="w-8 h-8 text-primary-500 mb-4" />
                        <h3 className="text-lg font-bold text-white mb-2">Phone</h3>
                        <p className="text-slate-400 text-sm mb-1">Sales: 1-800-GSM-AUTO</p>
                        <p className="text-slate-400 text-sm">Service: 1-800-GSM-SERV</p>
                    </div>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-primary-500/50 transition-colors">
                        <Mail className="w-8 h-8 text-primary-500 mb-4" />
                        <h3 className="text-lg font-bold text-white mb-2">Email</h3>
                        <p className="text-slate-400 text-sm mb-1">sales@gsmotors.com</p>
                        <p className="text-slate-400 text-sm">support@gsmotors.com</p>
                    </div>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-primary-500/50 transition-colors">
                        <MapPin className="w-8 h-8 text-primary-500 mb-4" />
                        <h3 className="text-lg font-bold text-white mb-2">Location</h3>
                        <p className="text-slate-400 text-sm">123 Auto Park Blvd</p>
                        <p className="text-slate-400 text-sm">Los Angeles, CA 90012</p>
                    </div>
                     <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-primary-500/50 transition-colors">
                        <Clock className="w-8 h-8 text-primary-500 mb-4" />
                        <h3 className="text-lg font-bold text-white mb-2">Hours</h3>
                        <p className="text-slate-400 text-sm">Mon-Fri: 9am - 8pm</p>
                        <p className="text-slate-400 text-sm">Sat: 10am - 6pm</p>
                    </div>
                </div>

                {/* Map Placeholder */}
                <div className="bg-slate-800 h-64 rounded-xl border border-slate-700 overflow-hidden relative group shadow-lg">
                    <img 
                        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                        alt="Map" 
                        className="w-full h-full object-cover opacity-50 group-hover:opacity-60 transition-opacity duration-500"
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="bg-slate-900/90 px-5 py-3 rounded-lg text-white font-medium border border-slate-700 shadow-xl backdrop-blur-sm">View on Google Maps</div>
                    </div>
                </div>
            </div>

            {/* Form */}
            <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 shadow-xl">
                <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-4">
                        <input required type="text" placeholder="First Name" className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-primary-500 outline-none transition-shadow focus:ring-1 focus:ring-primary-500" />
                        <input required type="text" placeholder="Last Name" className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-primary-500 outline-none transition-shadow focus:ring-1 focus:ring-primary-500" />
                    </div>
                    <input required type="email" placeholder="Email Address" className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-primary-500 outline-none transition-shadow focus:ring-1 focus:ring-primary-500" />
                    <select className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-primary-500 outline-none transition-shadow focus:ring-1 focus:ring-primary-500">
                        <option>Inquiry Type</option>
                        <option>Sales</option>
                        <option>Service</option>
                        <option>Wholesale</option>
                        <option>Financing</option>
                    </select>
                    <textarea rows={5} placeholder="How can we help you?" className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-primary-500 outline-none resize-none transition-shadow focus:ring-1 focus:ring-primary-500"></textarea>
                    
                    <button type="submit" className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40">
                        Send Message
                    </button>
                </form>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;