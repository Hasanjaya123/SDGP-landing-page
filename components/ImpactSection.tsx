import React from 'react';
import { Globe, Heart, Paintbrush } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const ImpactSection: React.FC = () => {
  return (
    <section id="impact" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-orange-50/30 skew-y-3 -z-10 transform origin-top-left"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Header */}
        <ScrollReveal direction="up" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-[#0B3C67] mb-6 tracking-tight">
            Our <span className="text-brand-orange">Impact</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            SoliasART is more than a platform; it's a movement to elevate Sri Lankan artistry onto the global stage while preserving our rich cultural heritage.
          </p>
        </ScrollReveal>

        {/* Impact Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <ScrollReveal delay={0.2} direction="up" className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:border-brand-orange/30 hover:shadow-xl transition-all duration-300 group">
            <div className="w-14 h-14 rounded-2xl bg-orange-100 text-brand-orange flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Globe size={28} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-brand-orange transition-colors">Global Reach</h3>
            <p className="text-gray-500 leading-relaxed">
              We connect local talent with international collectors, breaking down geographical barriers and opening up new markets for Sri Lankan art.
            </p>
          </ScrollReveal>

          {/* Card 2 */}
          <ScrollReveal delay={0.3} direction="up" className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:border-brand-orange/30 hover:shadow-xl transition-all duration-300 group">
            <div className="w-14 h-14 rounded-2xl bg-blue-100 text-[#0B3C67] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Heart size={28} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[#0B3C67] transition-colors">Fair Compensation</h3>
            <p className="text-gray-500 leading-relaxed">
              By removing traditional middlemen and gallery commissions, we ensure artists receive the true value of their creative labor.
            </p>
          </ScrollReveal>

          {/* Card 3 */}
          <ScrollReveal delay={0.4} direction="up" className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:border-brand-orange/30 hover:shadow-xl transition-all duration-300 group">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Paintbrush size={28} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-emerald-600 transition-colors">Cultural Heritage</h3>
            <p className="text-gray-500 leading-relaxed">
              We provide a digital archive and marketplace for traditional techniques, ensuring ancient Sri Lankan art forms thrive in the modern era.
            </p>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};
