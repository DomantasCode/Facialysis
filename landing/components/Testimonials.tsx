import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    age: 58,
    role: "Retired Teacher",
    content: "The accuracy was frighteningly good. It pinpointed my health sensitivities and my natural leadership style perfectly.",
    rating: 5,
    image: "https://picsum.photos/id/1011/150/150"
  },
  {
    id: 2,
    name: "Robert Chen",
    age: 62,
    role: "Architect",
    content: "As someone who works with structure, I found the facial geometry analysis fascinating. The insights were validating.",
    rating: 5,
    image: "https://picsum.photos/id/1025/150/150"
  },
  {
    id: 3,
    name: "Eleanor Rigby",
    age: 71,
    role: "Artist",
    content: "Finding out about my ancestral heritage markers explained so much about my intuition. It felt like meeting myself.",
    rating: 5,
    image: "https://picsum.photos/id/338/150/150"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 lg:py-20 bg-navy-900 relative overflow-hidden">
       {/* Background Elements */}
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />
       
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
           <h2 className="text-3xl md:text-5xl font-serif font-medium text-white max-w-lg">
            Stories from our <br/><span className="text-gold-400 italic">Community</span>
          </h2>
          <div className="flex items-center gap-4 text-white/50">
            <div className="h-px w-12 bg-white/20"></div>
            <span>Join 12,000+ others</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white/[0.03] backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:bg-white/[0.06] transition-colors duration-300">
              <div className="flex text-gold-500 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              
              <Quote className="w-8 h-8 text-white/10 mb-4" />
              
              <p className="text-gray-300 mb-8 leading-relaxed min-h-[80px]">"{testimonial.content}"</p>
              
              <div className="flex items-center border-t border-white/10 pt-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-10 h-10 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-white text-sm">{testimonial.name}</h4>
                  <p className="text-xs text-gray-400">{testimonial.role}, {testimonial.age}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};