/*
  # Real Estate Platform Database Schema

  1. New Tables
    - `properties`
      - `id` (uuid, primary key)
      - `title` (text)
      - `price` (numeric)
      - `address` (text)
      - `city` (text)
      - `state` (text)
      - `zip_code` (text)
      - `beds` (integer)
      - `baths` (numeric)
      - `sqft` (integer)
      - `description` (text)
      - `image_url` (text)
      - `status` (text) - new, price_drop, open_house, sold
      - `property_type` (text) - single_family, condo, townhouse, luxury
      - `featured` (boolean)
      - `virtual_tour_url` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `favorites`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `property_id` (uuid, references properties)
      - `created_at` (timestamptz)
    
    - `contact_inquiries`
      - `id` (uuid, primary key)
      - `first_name` (text)
      - `last_name` (text)
      - `email` (text)
      - `phone` (text)
      - `inquiry_type` (text) - buy, sell, investment
      - `message` (text)
      - `property_id` (uuid, nullable, references properties)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Properties are readable by everyone
    - Favorites require authentication
    - Contact inquiries can be created by anyone
*/

CREATE TABLE IF NOT EXISTS properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  price numeric NOT NULL,
  address text NOT NULL,
  city text NOT NULL,
  state text DEFAULT 'FL',
  zip_code text NOT NULL,
  beds integer NOT NULL,
  baths numeric NOT NULL,
  sqft integer NOT NULL,
  description text DEFAULT '',
  image_url text NOT NULL,
  status text DEFAULT 'active',
  property_type text DEFAULT 'single_family',
  featured boolean DEFAULT false,
  virtual_tour_url text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, property_id)
);

CREATE TABLE IF NOT EXISTS contact_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  inquiry_type text NOT NULL,
  message text DEFAULT '',
  property_id uuid REFERENCES properties(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Properties are viewable by everyone"
  ON properties FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can view own favorites"
  ON favorites FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can add favorites"
  ON favorites FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove own favorites"
  ON favorites FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Anyone can submit contact inquiries"
  ON contact_inquiries FOR INSERT
  TO public
  WITH CHECK (true);

INSERT INTO properties (title, price, address, city, zip_code, beds, baths, sqft, image_url, status, featured, virtual_tour_url) VALUES
('Modern Waterfront Estate', 1245000, '4422 Blue Water Dr', 'Orlando', '32819', 4, 3.5, 3100, 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80', 'new', true, 'https://example.com/tour'),
('Coral Gables Retreat', 875000, '891 Coral Gables Way', 'Miami', '33134', 3, 2, 2450, 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80', 'price_drop', true, ''),
('Luxury Ocean View', 2100000, '12 Ocean View Cir', 'Naples', '34102', 5, 5, 4800, 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80', 'open_house', true, 'https://example.com/tour'),
('Contemporary Beach Home', 1650000, '777 Coastal Blvd', 'Fort Myers', '33931', 4, 4, 3800, 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=800&q=80', 'active', false, ''),
('Downtown Luxury Condo', 625000, '223 Urban Ave', 'Tampa', '33602', 2, 2, 1850, 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=800&q=80', 'active', false, ''),
('Golf Course Villa', 950000, '456 Fairway Dr', 'Sarasota', '34231', 3, 3, 2900, 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80', 'active', false, '');