import React from 'react';
import { TrendingDown, Percent, Package, Search, Compass, ShieldAlert } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const ProblemSection: React.FC = () => {
  return (
    <section id="problem" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">

        {/* Header */}
        <ScrollReveal direction="up" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-[#0B3C67] mb-6 tracking-tight">
            The Untapped <span className="text-brand-orange">Canvas</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Sri Lanka possesses a deep and vibrant pool of creative talent, from traditional artisans and young painters to dynamic street artists.
          </p>
        </ScrollReveal>

        {/* The Core Problem Card */}
        <ScrollReveal delay={0.2} direction="up" className="max-w-4xl mx-auto bg-white/70 backdrop-blur-md rounded-3xl p-10 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-orange-300 mb-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-50/40 via-transparent to-transparent pointer-events-none"></div>

          <h3 className="text-2xl font-sans font-bold text-gray-900 mb-6 relative z-10">
            The Core Problem
          </h3>
          <p className="text-gray-500 text-lg leading-relaxed max-w-3xl mx-auto relative z-10">
            However, this talent remains largely invisible, unmonetized, and disconnected from a global audience. There is no centralized digital ecosystem that bridges the gap between Sri Lankan creators and the global market.
          </p>
        </ScrollReveal>

        {/* The Pains Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Artist Card */}
          <ScrollReveal delay={0.3} direction="up" className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.1)]">
            <div className="relative h-72 overflow-hidden">
              <img
                src="/images/artist_painting.png"
                alt="Artist painting"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <h3 className="absolute bottom-6 left-8 text-3xl font-sans font-bold text-white tracking-wide">
                For The Artist
              </h3>
            </div>

            <div className="p-8 md:p-10 grow flex flex-col justify-center">
              <ul className="space-y-6">
                <li className="flex gap-4 items-center text-gray-500 text-sm md:text-base font-medium">
                  <TrendingDown className="text-orange-500 shrink-0" size={22} strokeWidth={2.5} />
                  <span>Forced to rely on inefficient social media algorithms</span>
                </li>
                <li className="flex gap-4 items-center text-gray-500 text-sm md:text-base font-medium">
                  <Percent className="text-orange-500 shrink-0" size={22} strokeWidth={2.5} />
                  <span>Face prohibitive commissions (40-50%)</span>
                </li>
                <li className="flex gap-4 items-center text-gray-500 text-sm md:text-base font-medium">
                  <Package className="text-orange-500 shrink-0" size={22} strokeWidth={2.5} />
                  <span>Lack tools for sales, shipping, and payments</span>
                </li>
              </ul>
            </div>
          </ScrollReveal>

          {/* Collector Card */}
          <ScrollReveal delay={0.4} direction="up" className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.1)]">
            <div className="relative h-72 overflow-hidden">
              <img
                src="/images/art_gallery.png"
                alt="Collector in gallery"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <h3 className="absolute bottom-6 left-8 text-3xl font-sans font-bold text-white tracking-wide">
                For The Collector
              </h3>
            </div>

            <div className="p-8 md:p-10 grow flex flex-col justify-center">
              <ul className="space-y-6">
                <li className="flex gap-4 items-center text-gray-500 text-sm md:text-base font-medium">
                  <Search className="text-orange-500 shrink-0" size={22} strokeWidth={2.5} />
                  <span>Lack of a trusted single platform</span>
                </li>
                <li className="flex gap-4 items-center text-gray-500 text-sm md:text-base font-medium">
                  <Compass className="text-orange-500 shrink-0" size={22} strokeWidth={2.5} />
                  <span>Difficulty in discovery and purchase of authentic art</span>
                </li>
                <li className="flex gap-4 items-center text-gray-500 text-sm md:text-base font-medium">
                  <ShieldAlert className="text-orange-500 shrink-0" size={22} strokeWidth={2.5} />
                  <span>Uncertainty regarding provenance and transparency</span>
                </li>
              </ul>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};
