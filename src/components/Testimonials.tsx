import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    location: 'Naples, FL',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    text: 'The team helped us find our dream beachfront home in Naples. Their knowledge of the local market and dedication to our needs made the entire process smooth and enjoyable.',
  },
  {
    name: 'Michael Chen',
    location: 'Fort Myers, FL',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    text: 'Outstanding service from start to finish! They went above and beyond to negotiate the best deal on our investment property. Highly recommend to anyone looking in SWFL.',
  },
  {
    name: 'Emily Rodriguez',
    location: 'Cape Coral, FL',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    text: 'As first-time homebuyers, we were nervous about the process. The agents were patient, informative, and helped us find the perfect starter home within our budget.',
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 px-6 py-3 rounded-full mb-6">
            <Star className="w-5 h-5 text-emerald-600 fill-emerald-600" />
            <span className="text-emerald-700 font-bold text-sm uppercase tracking-wider">Client Success Stories</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Join hundreds of satisfied homeowners who found their perfect property with us
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-2xl transition-shadow duration-300 relative"
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg rotate-12">
                <Quote className="w-6 h-6 text-white" />
              </div>

              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
              </div>

              <p className="text-slate-700 leading-relaxed mb-6 font-medium">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover ring-4 ring-emerald-100"
                />
                <div>
                  <p className="font-black text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-500 font-semibold">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h3 className="text-3xl md:text-4xl font-black mb-4">
            Ready to Start Your Journey?
          </h3>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join our community of satisfied homeowners and let us help you find your dream property in Southwest Florida
          </p>
          <button className="bg-white text-emerald-600 px-10 py-4 rounded-2xl font-black text-lg shadow-xl hover:scale-105 transition-transform">
            Schedule a Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
