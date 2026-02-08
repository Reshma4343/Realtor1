import { Home, Mail, Phone, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <Home className="w-6 h-6" />
              </div>
              <div>
                <span className="text-2xl font-black tracking-tight">
                  SWFL<span className="text-emerald-400">HOMES</span>
                </span>
                <p className="text-[10px] text-emerald-300 font-semibold uppercase tracking-wider">Southwest Florida</p>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-md mb-6">
              Your trusted partner in Southwest Florida real estate. Specializing in luxury homes, waterfront properties, and investment opportunities across Fort Myers, Naples, Cape Coral, and beyond.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-emerald-500 rounded-xl flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-emerald-500 rounded-xl flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-emerald-500 rounded-xl flex items-center justify-center transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-emerald-500 rounded-xl flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h5 className="font-black uppercase text-xs tracking-widest mb-6 text-emerald-400">Quick Links</h5>
            <ul className="space-y-3">
              <li><a href="#properties" className="text-slate-400 hover:text-emerald-400 transition-colors font-semibold">Search Properties</a></li>
              <li><a href="#mortgage" className="text-slate-400 hover:text-emerald-400 transition-colors font-semibold">Mortgage Calculator</a></li>
              <li><a href="#about" className="text-slate-400 hover:text-emerald-400 transition-colors font-semibold">About Us</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-emerald-400 transition-colors font-semibold">Contact</a></li>
              <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors font-semibold">Careers</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-black uppercase text-xs tracking-widest mb-6 text-emerald-400">Contact Info</h5>
            <div className="space-y-4">
              <a href="tel:+12393349922" className="flex items-center gap-3 text-slate-400 hover:text-emerald-400 transition-colors group">
                <div className="w-10 h-10 bg-white/10 group-hover:bg-emerald-500 rounded-lg flex items-center justify-center transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Call Us</p>
                  <p className="font-black">(239) 334-9922</p>
                </div>
              </a>
              <a href="mailto:info@swflhomes.com" className="flex items-center gap-3 text-slate-400 hover:text-emerald-400 transition-colors group">
                <div className="w-10 h-10 bg-white/10 group-hover:bg-emerald-500 rounded-lg flex items-center justify-center transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">Email Us</p>
                  <p className="font-bold text-sm">info@swflhomes.com</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-8 items-center">
            <div className="flex items-center gap-2">
              <Home className="w-6 h-6 text-slate-500" />
              <span className="text-xs text-slate-500 font-bold">Equal Housing Opportunity</span>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-xs text-slate-500 font-medium max-w-2xl mb-2">
              Disclaimer: All information deemed reliable but not guaranteed. Properties subject to prior sale, change, or withdrawal. Neither listing broker(s) nor SWFL Homes shall be responsible for any typographical errors, misinformation, or misprints.
            </p>
            <p className="text-xs text-slate-500">
              &copy; 2026 SWFL Homes. All Rights Reserved. | Licensed Florida Brokerage #BK1234567
            </p>
          </div>
        </div>
      </div>

      <a
        href="tel:+12393349922"
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-2xl rounded-full flex items-center justify-center hover:scale-110 transition-transform z-50 shadow-emerald-500/50"
      >
        <Phone className="w-6 h-6" />
      </a>
    </footer>
  );
}
