import { Search } from 'lucide-react';

interface HeroProps {
  onSearch: (query: string, priceRange: string) => void;
}

export function Hero({ onSearch }: HeroProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('query') as string;
    const priceRange = formData.get('priceRange') as string;
    onSearch(query, priceRange);
  };

  return (
    <section
      className="relative min-h-[70vh] flex items-center justify-center px-6 py-20 bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.75), rgba(6, 78, 59, 0.75)), url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=80')`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/20"></div>

      <div className="relative max-w-5xl w-full text-center space-y-8">
        <div className="space-y-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tight">
            Discover Your Dream Home in
            <span className="block mt-2 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Southwest Florida
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-emerald-100 font-medium max-w-3xl mx-auto">
            Exclusive access to luxury properties in Fort Myers, Naples, Cape Coral & Beyond
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-3 rounded-3xl shadow-2xl flex flex-col md:flex-row gap-3 max-w-4xl mx-auto animate-slide-up">
          <div className="flex-grow flex items-center px-6 py-2 border-b md:border-b-0 md:border-r border-slate-200">
            <Search className="w-5 h-5 text-slate-400 mr-3" />
            <input
              type="text"
              name="query"
              placeholder="City, Zip Code, or Neighborhood"
              className="w-full py-2 bg-transparent font-medium text-slate-900 placeholder-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex gap-3 items-center px-3">
            <select
              name="priceRange"
              className="bg-slate-50 px-6 py-3 rounded-2xl font-bold text-sm text-slate-700 cursor-pointer border-2 border-transparent hover:border-emerald-200 focus:outline-none focus:border-emerald-400 transition-colors"
            >
              <option value="">Any Price</option>
              <option value="0-500000">Under $500k</option>
              <option value="500000-1000000">$500k - $1M</option>
              <option value="1000000-2000000">$1M - $2M</option>
              <option value="2000000-999999999">$2M+</option>
            </select>

            <button
              type="submit"
              className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-10 py-3 rounded-2xl font-black uppercase tracking-widest text-sm hover:scale-105 transition-transform shadow-lg hover:shadow-xl"
            >
              Search
            </button>
          </div>
        </form>

        <div className="flex flex-wrap justify-center gap-6 text-white/90 text-sm font-semibold pt-8">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <span>2,500+ Active Listings</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
            <span>Virtual Tours Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <span>Expert Local Agents</span>
          </div>
        </div>
      </div>
    </section>
  );
}
