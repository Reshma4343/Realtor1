import { Home, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-slate-900 text-white py-2 px-6 text-xs font-bold uppercase tracking-widest flex justify-between items-center">
        <span className="flex items-center gap-2">
          <Home className="w-3 h-3" />
          Equal Housing Opportunity
        </span>
        <span className="hidden md:block">Licensed Florida Brokerage #BK1234567</span>
        <a href="tel:+12393349922" className="hover:text-emerald-400 transition-colors">
          (239) 334-9922
        </a>
      </div>

      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-slate-200 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-slate-900">
                SWFL<span className="text-emerald-600">HOMES</span>
              </span>
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Southwest Florida</p>
            </div>
          </div>

          <div className="hidden lg:flex gap-8 font-bold text-sm text-slate-700">
            <a href="#properties" className="hover:text-emerald-600 transition-colors">Search Homes</a>
            <a href="#mortgage" className="hover:text-emerald-600 transition-colors">Mortgage Calculator</a>
            <a href="#about" className="hover:text-emerald-600 transition-colors">About Us</a>
            <a href="#contact" className="hover:text-emerald-600 transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:block text-slate-700 font-bold text-sm hover:text-emerald-600 transition-colors">
              Sign In
            </button>
            <button className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-emerald-200 hover:shadow-xl hover:scale-105 transition-all">
              List Property
            </button>
            <button
              className="lg:hidden text-slate-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 py-4 border-t border-slate-200">
            <div className="flex flex-col gap-4 font-bold text-sm text-slate-700">
              <a href="#properties" className="hover:text-emerald-600 transition-colors">Search Homes</a>
              <a href="#mortgage" className="hover:text-emerald-600 transition-colors">Mortgage Calculator</a>
              <a href="#about" className="hover:text-emerald-600 transition-colors">About Us</a>
              <a href="#contact" className="hover:text-emerald-600 transition-colors">Contact</a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
