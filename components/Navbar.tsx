import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Car, Phone, DollarSign, Users, Search } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Inventory', path: '/inventory' },
    { name: 'Services', path: '/services' },
    { name: 'Financing', path: '/financing' },
    { name: 'Trade-In', path: '/trade-in' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 w-full z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-primary-600/50 transition-all duration-300">
              <Car className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white leading-none">GSMOTORS</span>
              <span className="text-[0.65rem] text-slate-400 uppercase tracking-widest">Premium Auto</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 ${isActive(link.path)
                    ? 'text-primary-500'
                    : 'text-slate-300 hover:text-white'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Call to Action */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-slate-300">
              <Phone className="w-4 h-4 text-primary-500" />
              <span className="text-sm font-semibold hover:text-white cursor-pointer transition-colors">1-800-GSM-AUTO</span>
            </div>
            <button
              onClick={() => navigate('/inventory')}
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md text-sm font-semibold shadow-md transition-transform active:scale-95"
            >
              View Inventory
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-850 border-b border-slate-700 shadow-xl animate-in slide-in-from-top-2">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive(link.path)
                    ? 'bg-primary-900/20 text-primary-500'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 pb-2 border-t border-slate-700 mt-2">
              <div className="flex items-center space-x-2 px-3 text-slate-300 mb-3">
                <Phone className="w-5 h-5 text-primary-500" />
                <span className="font-semibold">1-800-GSM-AUTO</span>
              </div>
              <button
                onClick={() => {
                  navigate('/inventory');
                  setIsOpen(false);
                }}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white px-4 py-3 rounded-md font-semibold text-center"
              >
                Search Inventory
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;