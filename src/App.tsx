import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { PropertyGrid } from './components/PropertyGrid';
import { AboutSection } from './components/AboutSection';
import { MortgageCalculator } from './components/MortgageCalculator';
import { Testimonials } from './components/Testimonials';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState('');

  const handleSearch = (query: string, range: string) => {
    setSearchQuery(query);
    setPriceRange(range);

    const propertiesSection = document.getElementById('properties');
    if (propertiesSection) {
      propertiesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero onSearch={handleSearch} />
      <PropertyGrid searchQuery={searchQuery} priceRange={priceRange} />
      <AboutSection />
      <MortgageCalculator />
      <Testimonials />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
