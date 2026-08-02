import React from 'react';
import { Play, ArrowRight } from 'lucide-react';


import { ThreeDMarquee } from '../components/lightswind/3d-marquee';

const VIDEO_LINK = "/videos/abstract.mp4";

const heroMarqueeImages = [
  { src: "https://images.unsplash.com/flagged/photo-1567934150921-7632371abb32?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", alt: "Abstract Image" },
  { src: "https://plus.unsplash.com/premium_photo-1664013263421-91e3a8101259?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", alt: "Blue Sculpture" },
  { src: "https://images.unsplash.com/photo-1624198376649-c121a452d157?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", alt: "Girl with a pearl earrings" },
  { src: "https://images.unsplash.com/photo-1615184697985-c9bde1b07da7?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", alt: "Abstract Art" },
  { src: "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?q=80&w=768&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", alt: "Road Art" },
  { src: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=600", alt: "Neon Art" },
  { src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=600", alt: "Abstract Art" },
  { src: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&q=80&w=600", alt: "Eyes" },
  { src: "https://images.unsplash.com/photo-1578926375605-eaf7559b1458?q=80&w=1063&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", alt: "Modern Art" },
  { src: "https://plus.unsplash.com/premium_photo-1666264200782-8cc1096bb417?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", alt: "Street Art" },
  { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzWlUutPlgsLBY8Gz75QSwzTIHlxO8Fs-v5Q&s", alt: "Colorful Art" },
  { src: "https://images.unsplash.com/photo-1515405295579-ba7b45403062?auto=format&fit=crop&q=80&w=600", alt: "Fluid Art" },
];

export const Hero: React.FC = () => {
  const getVideoId = (url: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const videoId = getVideoId(VIDEO_LINK);
  const isDirectFile = VIDEO_LINK.match(/\.(mp4|webm|ogg)$/);

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center pt-20 pb-10 overflow-hidden bg-white w-full">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-10 items-center relative z-10 h-full">

        {/* Left Column: Text Content */}
        <div className="space-y-6 max-w-2xl pt-10 lg:pt-0 mx-auto lg:mx-0">

          {/* Title */}
          <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-sans font-bold text-[#D9A84A] leading-[1.12] tracking-tight">
            Discover the <br />
            Soul of <span className="text-[#0B3C67]">Sri <br /> Lankan Art</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-[#747672] font-medium leading-relaxed max-w-md mt-6">
            We blend advanced AI recommendation engines with immersive Augmented Reality to connect global collectors with Sri Lanka's finest creative talents.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-6">
            <a
              href="https://www.soliasart.com/signup"
              className="bg-[#E5B842] text-black px-9 py-4 rounded-[18px] font-bold text-lg inline-flex items-center gap-2 hover:bg-[#D4A733] transition-all shadow-sm no-underline"
            >
              Sign Up Now
            </a>
            <a
              href="https://www.youtube.com/watch?v=Ona1gC2ccwU"
              className="inline-flex items-center gap-2 text-black px-7 py-4 rounded-[18px] font-bold text-lg hover:bg-[#D9A84A]/10 transition-colors no-underline"
            >
              <Play size={18} fill="currentColor" /> Watch Demo
            </a>
          </div>

          {/* Stats */}
          <div className="pt-10 flex flex-wrap items-center gap-6 lg:gap-10 mt-6">
            <div className="flex flex-col border-l-2 border-[#D9A84A] pl-4">
              <p className="text-3xl lg:text-5xl font-bold font-sans text-[#0B3C67] tracking-tight">50+</p>
              <p className="text-xs lg:text-sm font-bold text-[#3B3A5A] mt-2 tracking-wide uppercase">Verified Artists</p>
            </div>
            <div className="flex flex-col border-l-2 border-[#D9A84A] pl-4">
              <p className="text-3xl lg:text-5xl font-bold font-sans text-[#0B3C67] tracking-tight">100+</p>
              <p className="text-xs lg:text-sm font-bold text-[#3B3A5A] mt-2 tracking-wide uppercase">Artworks</p>
            </div>
            <div className="flex flex-col border-l-2 border-[#D9A84A] pl-4">
              <p className="text-3xl lg:text-5xl font-bold font-sans text-[#0B3C67] tracking-tight">1000+</p>
              <p className="text-xs lg:text-sm font-bold text-[#3B3A5A] mt-2 tracking-wide uppercase">Customers</p>
            </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN: MARQUEE --- */}
        <div className="relative h-[800px] hidden lg:flex items-center justify-center w-full">
          <div className="transform scale-100 lg:scale-[1.15] w-full ml-4">
            <ThreeDMarquee images={heroMarqueeImages} />
          </div>
        </div>

      </div>
    </section>
  );
};