import React from 'react';
import { Shield, Target, Users, Landmark, MapPin, Phone, Mail, Clock } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { label: 'Years of Excellence', value: '15+' },
    { label: 'Vehicles Sold', value: '12,000+' },
    { label: 'Happy Customers', value: '9,500+' },
    { label: 'Certified Staff', value: '45+' },
  ];

  const values = [
    {
      icon: <Shield className="w-8 h-8 text-primary-500" />,
      title: 'Integrity First',
      description: 'We believe in complete transparency. No hidden fees, no gimmicks—just honest deals every time.',
    },
    {
      icon: <Target className="w-8 h-8 text-primary-500" />,
      title: 'Quality Focused',
      description: 'Every vehicle in our inventory passes a rigorous 150-point inspection to ensure premium safety and performance.',
    },
    {
      icon: <Users className="w-8 h-8 text-primary-500" />,
      title: 'Customer Centric',
      description: 'Our relationship doesn\'t end when you drive off the lot. We\'re here for the long haul.',
    },
  ];

  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=1920&q=80"
            alt="Dealership Office"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
            Our Story, Your <span className="text-primary-500">Journey</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Founded in 2011, GSMotors has grown from a small family lot to one of the region's most trusted premium pre-owned dealerships.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-slate-800 bg-slate-850">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center group">
                <p className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:text-primary-500 transition-colors">
                  {stat.value}
                </p>
                <p className="text-slate-500 uppercase tracking-widest text-xs font-semibold">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-white leading-tight">
                Redefining the <br />
                <span className="text-primary-500">Car Buying Experience</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                At GSMotors, we understand that buying a vehicle is more than just a transaction—it's an investment in your lifestyle and safety. That's why we've spent over a decade perfecting a process that puts you in the driver's seat.
              </p>
              <div className="space-y-4">
                {values.map((v, i) => (
                  <div key={i} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-700">
                    <div className="mt-1">{v.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{v.title}</h3>
                      <p className="text-slate-500">{v.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-primary-600/20 rounded-2xl blur-2xl"></div>
              <img
                src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80"
                alt="Premium Vehicle"
                className="relative rounded-2xl shadow-2xl border border-slate-700"
              />
              <div className="absolute -bottom-10 -right-10 bg-slate-800 p-6 rounded-2xl shadow-2xl border border-slate-700 hidden md:block">
                <div className="flex items-center space-x-4">
                  <Landmark className="w-10 h-10 text-primary-500" />
                  <div>
                    <p className="text-white font-bold">Authorized Dealer</p>
                    <p className="text-slate-500 text-sm">Certified Pre-Owned Specialist</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 bg-slate-850">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 text-white">
            <div className="lg:col-span-1 space-y-8">
              <h2 className="text-3xl font-bold">Visit Our Showroom</h2>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700">
                    <MapPin className="text-primary-500" />
                  </div>
                  <div>
                    <p className="font-bold">Address</p>
                    <p className="text-slate-400">123 Luxury Drive, Suite 100<br />Automotive Hills, CA 90210</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700">
                    <Phone className="text-primary-500" />
                  </div>
                  <div>
                    <p className="font-bold">Phone</p>
                    <p className="text-slate-400">1-800-GSM-AUTO</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700">
                    <Clock className="text-primary-500" />
                  </div>
                  <div>
                    <p className="font-bold">Business Hours</p>
                    <p className="text-slate-400">Mon-Sat: 9am - 7pm<br />Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2 h-[400px] rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-800 flex items-center justify-center relative group">
                <img 
                    src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80" 
                    alt="Map Placeholder" 
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-slate-900/80 backdrop-blur-md p-6 rounded-xl border border-slate-700 text-center">
                        <MapPin className="w-10 h-10 text-primary-500 mx-auto mb-2" />
                        <p className="font-bold text-lg">Interactive Map Coming Soon</p>
                        <p className="text-slate-400 text-sm">We are finalizing our location details</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
