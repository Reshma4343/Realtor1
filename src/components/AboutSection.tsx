import { Award, Users, TrendingUp, Shield, MapPin, Heart } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: '25+ Years Experience',
    description: 'Decades of expertise in Southwest Florida real estate market',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    icon: Users,
    title: '50+ Expert Agents',
    description: 'Dedicated professionals who know every neighborhood',
    color: 'from-amber-500 to-orange-600',
  },
  {
    icon: TrendingUp,
    title: '$850M+ Sold',
    description: 'Successfully closed transactions for satisfied clients',
    color: 'from-rose-500 to-pink-600',
  },
  {
    icon: Shield,
    title: 'Full Service Protection',
    description: 'Comprehensive insurance and legal support',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    icon: MapPin,
    title: 'Local Market Experts',
    description: 'Deep knowledge of SWFL communities and trends',
    color: 'from-purple-500 to-violet-600',
  },
  {
    icon: Heart,
    title: '98% Satisfaction Rate',
    description: 'Client happiness is our top priority',
    color: 'from-red-500 to-rose-600',
  },
];

const locations = [
  { name: 'Fort Myers', properties: '1,250+' },
  { name: 'Naples', properties: '890+' },
  { name: 'Cape Coral', properties: '1,100+' },
  { name: 'Bonita Springs', properties: '420+' },
  { name: 'Sanibel Island', properties: '180+' },
  { name: 'Marco Island', properties: '210+' },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white via-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 px-6 py-3 rounded-full mb-6">
            <Award className="w-5 h-5 text-emerald-600" />
            <span className="text-emerald-700 font-bold text-sm uppercase tracking-wider">Why Choose Us</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">
            Southwest Florida's Most
            <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Trusted Real Estate Partner
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We don't just sell homes, we build lasting relationships and help families find their perfect place in paradise
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-6">
              Covering All of
              <span className="block text-emerald-600">Southwest Florida</span>
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              From the pristine beaches of Sanibel Island to the vibrant downtown of Fort Myers, we have properties in every corner of Southwest Florida. Our agents live and work in these communities, giving you insider knowledge that makes all the difference.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {locations.map((location, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-slate-50 to-emerald-50 p-6 rounded-2xl border border-emerald-100 hover:border-emerald-300 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    <h4 className="font-black text-slate-900">{location.name}</h4>
                  </div>
                  <p className="text-2xl font-black text-emerald-600">{location.properties}</p>
                  <p className="text-xs text-slate-500 font-semibold">Active Listings</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 blur-3xl rounded-full"></div>
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80"
              alt="Southwest Florida"
              className="relative rounded-3xl shadow-2xl border-8 border-white"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-3xl font-black text-slate-900">15%</p>
                  <p className="text-sm text-slate-600 font-bold">Market Growth</p>
                  <p className="text-xs text-slate-500">Year over Year</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 bg-gradient-to-r from-slate-900 to-emerald-900 rounded-[3rem] p-12 md:p-16 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDEzNGgxMnYxMkg0OHYxMmgtMTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>
          <div className="relative">
            <h3 className="text-3xl md:text-5xl font-black mb-4">
              Your Dream Home Awaits
            </h3>
            <p className="text-xl text-emerald-200 mb-8 max-w-2xl mx-auto">
              Let our expert team guide you through every step of your real estate journey
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#properties"
                className="bg-white text-emerald-600 px-10 py-4 rounded-2xl font-black text-lg shadow-xl hover:scale-105 transition-transform"
              >
                Browse Properties
              </a>
              <a
                href="#contact"
                className="bg-emerald-500 text-white px-10 py-4 rounded-2xl font-black text-lg shadow-xl hover:scale-105 transition-transform border-2 border-white/20"
              >
                Talk to an Agent
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
