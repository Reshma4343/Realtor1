import { useEffect, useState } from 'react';
import { Property } from '../types';
import { PropertyCard } from './PropertyCard';
import { supabase } from '../lib/supabase';
import { SlidersHorizontal, Home, Building2, TrendingUp } from 'lucide-react';

interface PropertyGridProps {
  searchQuery?: string;
  priceRange?: string;
}

export function PropertyGrid({ searchQuery, priceRange }: PropertyGridProps) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    beds: '',
    baths: '',
    propertyType: '',
  });

  useEffect(() => {
    fetchProperties();
  }, [searchQuery, priceRange, filters]);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      let query = supabase.from('properties').select('*').order('created_at', { ascending: false });

      if (searchQuery) {
        query = query.or(`city.ilike.%${searchQuery}%,zip_code.ilike.%${searchQuery}%,address.ilike.%${searchQuery}%`);
      }

      if (priceRange) {
        const [min, max] = priceRange.split('-').map(Number);
        query = query.gte('price', min).lte('price', max);
      }

      if (filters.beds) {
        query = query.gte('beds', parseInt(filters.beds));
      }

      if (filters.baths) {
        query = query.gte('baths', parseInt(filters.baths));
      }

      if (filters.propertyType) {
        query = query.eq('property_type', filters.propertyType);
      }

      const { data, error } = await query;

      if (error) throw error;
      setProperties(data || []);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = (propertyId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(propertyId)) {
        newFavorites.delete(propertyId);
      } else {
        newFavorites.add(propertyId);
      }
      return newFavorites;
    });
  };

  return (
    <section id="properties" className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-2">
              Featured <span className="text-emerald-600">Properties</span>
            </h2>
            <p className="text-slate-600 font-medium text-lg">
              {properties.length} homes available in Southwest Florida
            </p>
          </div>

          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-slate-200 rounded-xl font-bold text-slate-700 hover:border-emerald-400 transition-colors shadow-sm"
          >
            <SlidersHorizontal className="w-5 h-5" />
            Filters
          </button>
        </div>

        {filterOpen && (
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 mb-8 animate-slide-down">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Min Bedrooms</label>
                <select
                  value={filters.beds}
                  onChange={(e) => setFilters({ ...filters, beds: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl font-semibold focus:outline-none focus:border-emerald-400 transition-colors"
                >
                  <option value="">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Min Bathrooms</label>
                <select
                  value={filters.baths}
                  onChange={(e) => setFilters({ ...filters, baths: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl font-semibold focus:outline-none focus:border-emerald-400 transition-colors"
                >
                  <option value="">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Property Type</label>
                <select
                  value={filters.propertyType}
                  onChange={(e) => setFilters({ ...filters, propertyType: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl font-semibold focus:outline-none focus:border-emerald-400 transition-colors"
                >
                  <option value="">All Types</option>
                  <option value="single_family">Single Family</option>
                  <option value="condo">Condo</option>
                  <option value="townhouse">Townhouse</option>
                  <option value="luxury">Luxury Estate</option>
                </select>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-8 rounded-3xl text-white shadow-xl">
            <Home className="w-12 h-12 mb-4 opacity-90" />
            <h3 className="text-3xl font-black mb-2">2,500+</h3>
            <p className="text-emerald-100 font-semibold">Active Listings</p>
          </div>

          <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-8 rounded-3xl text-white shadow-xl">
            <Building2 className="w-12 h-12 mb-4 opacity-90" />
            <h3 className="text-3xl font-black mb-2">$850M</h3>
            <p className="text-amber-100 font-semibold">Properties Sold</p>
          </div>

          <div className="bg-gradient-to-br from-rose-500 to-pink-600 p-8 rounded-3xl text-white shadow-xl">
            <TrendingUp className="w-12 h-12 mb-4 opacity-90" />
            <h3 className="text-3xl font-black mb-2">98%</h3>
            <p className="text-rose-100 font-semibold">Client Satisfaction</p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-100">
                <div className="h-72 bg-gradient-to-br from-slate-200 to-slate-300 animate-pulse"></div>
                <div className="p-6 space-y-4">
                  <div className="h-8 bg-slate-200 rounded animate-pulse"></div>
                  <div className="h-4 bg-slate-200 rounded animate-pulse w-3/4"></div>
                  <div className="h-4 bg-slate-200 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        ) : properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onFavorite={handleFavorite}
                isFavorited={favorites.has(property.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-2xl font-bold text-slate-400">No properties found matching your criteria</p>
          </div>
        )}
      </div>
    </section>
  );
}
