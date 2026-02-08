export interface Property {
  id: string;
  title: string;
  price: number;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  beds: number;
  baths: number;
  sqft: number;
  description: string;
  image_url: string;
  status: 'active' | 'new' | 'price_drop' | 'open_house' | 'sold';
  property_type: string;
  featured: boolean;
  virtual_tour_url: string;
  created_at: string;
  updated_at: string;
}

export interface ContactInquiry {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  inquiry_type: 'buy' | 'sell' | 'investment';
  message?: string;
  property_id?: string;
}

export interface SearchFilters {
  query: string;
  minPrice: number;
  maxPrice: number;
  beds: number;
  baths: number;
  propertyType: string;
}
