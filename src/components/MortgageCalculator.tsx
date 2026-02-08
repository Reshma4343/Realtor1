import { useState, useEffect } from 'react';
import { Calculator, TrendingUp } from 'lucide-react';

export function MortgageCalculator() {
  const [price, setPrice] = useState(750000);
  const [rate, setRate] = useState(6.5);
  const [downPayment, setDownPayment] = useState(20);
  const [results, setResults] = useState({
    monthly: 0,
    principal: 0,
    tax: 0,
    insurance: 0,
  });

  useEffect(() => {
    calculateMortgage();
  }, [price, rate, downPayment]);

  const calculateMortgage = () => {
    const principal = price * (1 - downPayment / 100);
    const monthlyRate = rate / 100 / 12;
    const term = 30 * 12;

    let monthlyPI = 0;
    if (monthlyRate > 0) {
      monthlyPI = principal * (monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
    } else {
      monthlyPI = principal / term;
    }

    const monthlyTax = (price * 0.009) / 12;
    const monthlyIns = (price * 0.0024) / 12;
    const total = monthlyPI + monthlyTax + monthlyIns;

    setResults({
      monthly: Math.round(total),
      principal: Math.round(monthlyPI),
      tax: Math.round(monthlyTax),
      insurance: Math.round(monthlyIns),
    });
  };

  return (
    <section id="mortgage" className="py-24 bg-gradient-to-br from-slate-900 via-emerald-900 to-teal-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDEzNGgxMnYxMkg0OHYxMmgtMTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 backdrop-blur-sm px-6 py-3 rounded-full border border-emerald-400/30 mb-6">
            <Calculator className="w-5 h-5 text-emerald-300" />
            <span className="text-emerald-200 font-bold text-sm uppercase tracking-wider">Mortgage Calculator</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-4 leading-tight">
            Plan Your Monthly
            <span className="block bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Investment
            </span>
          </h2>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
            Calculate your payment including Florida property taxes and insurance estimates
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-10">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold uppercase tracking-widest text-xs text-emerald-300">Home Price</span>
                <span className="text-3xl font-black">${price.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="100000"
                max="5000000"
                step="10000"
                value={price}
                onChange={(e) => setPrice(parseInt(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-emerald-400 [&::-webkit-slider-thumb]:to-teal-400 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-emerald-500/50 [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block font-bold uppercase tracking-widest text-xs text-emerald-300 mb-4">
                  Interest Rate (%)
                </label>
                <input
                  type="number"
                  value={rate}
                  onChange={(e) => setRate(parseFloat(e.target.value))}
                  step="0.1"
                  className="w-full bg-white/5 border-2 border-white/10 rounded-xl p-4 font-bold text-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-widest text-xs text-emerald-300 mb-4">
                  Down Payment (%)
                </label>
                <input
                  type="number"
                  value={downPayment}
                  onChange={(e) => setDownPayment(parseInt(e.target.value))}
                  className="w-full bg-white/5 border-2 border-white/10 rounded-xl p-4 font-bold text-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                <span className="font-bold text-emerald-300">Market Insights</span>
              </div>
              <p className="text-sm text-emerald-100 leading-relaxed">
                Current average interest rates in Southwest Florida are around 6.5%. Property values have increased 12% year-over-year, making now a strategic time to invest.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 blur-3xl rounded-full"></div>
            <div className="relative bg-white text-slate-900 p-10 rounded-[2.5rem] shadow-2xl">
              <div className="text-center mb-10 pb-8 border-b-2 border-slate-100">
                <p className="text-slate-500 font-bold uppercase text-xs tracking-widest mb-3">
                  Estimated Monthly Payment
                </p>
                <h3 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  ${results.monthly.toLocaleString()}
                </h3>
              </div>

              <div className="space-y-5 mb-8">
                <div className="flex justify-between items-center py-3 border-b border-slate-100">
                  <span className="text-slate-600 font-semibold">Principal & Interest</span>
                  <span className="font-black text-lg">${results.principal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-100">
                  <span className="text-slate-600 font-semibold">Property Tax (FL Avg)</span>
                  <span className="font-black text-lg">${results.tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-100">
                  <span className="text-slate-600 font-semibold">Homeowners Insurance</span>
                  <span className="font-black text-lg">${results.insurance.toLocaleString()}</span>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl hover:shadow-2xl hover:scale-105 transition-all mb-4">
                Get Pre-Approved Now
              </button>

              <p className="text-[10px] text-slate-400 text-center leading-relaxed">
                *Estimates based on Florida averages. Actual rates may vary by county and property location.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
