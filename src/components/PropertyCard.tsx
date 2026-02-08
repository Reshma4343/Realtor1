import { Bed, Bath, Maximize, Heart, Eye } from 'lucide-react';
import { Property } from '../types';
import { useState } from 'react';

interface PropertyCardProps {
  property: Property;
  onFavorite?: (propertyId: string) => void;
  isFavorited?: boolean;
}

export function PropertyCard({ property, onFavorite, isFavorited }: PropertyCardProps) {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const getStatusBadge = () => {
    const badges = {
      new: { label: 'New Construction', color: 'bg-emerald-500' },
      price_drop: { label: 'Price Drop', color: 'bg-amber-500' },
      open_house: { label: 'Open House', color: 'bg-rose-500' },
      sold: { label: 'Sold', color: 'bg-slate-500' },
      active: { label: 'Active', color: 'bg-blue-500' },
    };

    const badge = badges[property.status] || badges.active;

    return (
      <div className={`${badge.color} text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wide shadow-lg`}>
        {badge.label}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-100 group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      <div className="relative h-72 overflow-hidden">
        {!isImageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300 animate-pulse"></div>
        )}
        <img
          src={property.image_url}
          alt={property.title}
          className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ${isImageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setIsImageLoaded(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        <div className="absolute top-4 left-4">
          {getStatusBadge()}
        </div>

        <div className="absolute top-4 right-4 flex gap-2">
          {property.virtual_tour_url && (
            <button className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-xl text-xs font-bold shadow-lg hover:bg-white transition-all hover:scale-105 flex items-center gap-1">
              <Eye className="w-4 h-4 text-emerald-600" />
              <span>Virtual Tour</span>
            </button>
          )}
        </div>

        <button
          onClick={() => onFavorite?.(property.id)}
          className="absolute bottom-4 right-4 w-12 h-12 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        >
          <Heart
            className={`w-5 h-5 ${isFavorited ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`}
          />
        </button>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-3xl font-black text-slate-900">
              ${property.price.toLocaleString()}
            </h3>
            <p className="text-sm text-slate-500 font-semibold mt-1">{property.title}</p>
          </div>
        </div>

        <p className="text-slate-600 font-bold text-sm flex items-center gap-1">
          {property.address}, {property.city}, {property.state} {property.zip_code}
        </p>

        <div className="flex justify-between items-center pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 text-slate-600">
            <Bed className="w-5 h-5 text-emerald-600" />
            <span className="font-bold text-sm">{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Bath className="w-5 h-5 text-emerald-600" />
            <span className="font-bold text-sm">{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Maximize className="w-5 h-5 text-emerald-600" />
            <span className="font-bold text-sm">{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>

        <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl hover:scale-105 transition-all">
          View Details
        </button>
      </div>
    </div>
  );
}
