'use client';

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface VideoBrandCard {
  brand: string;
  priceTag: string;
  videoUrl: string;
  linkTarget: string;
}

export const MostLovedBrands: React.FC = () => {
  const router = useRouter();
  const sliderRef = useRef<HTMLDivElement>(null);

  const cards: VideoBrandCard[] = [
    {
      brand: 'TISSOT',
      priceTag: 'STARTING FROM ₹ 35,000',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-luxury-watch-on-a-man-wrist-42866-large.mp4',
      linkTarget: '/products?brand=TISSOT'
    },
    {
      brand: 'GUESS',
      priceTag: 'STARTING FROM ₹ 17,000',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-luxury-watch-42867-large.mp4',
      linkTarget: '/products?brand=FOSSIL' // Guess fallback to Fossil or general Shop page
    },
    {
      brand: 'CITIZEN',
      priceTag: 'STARTING FROM ₹ 15,000',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hand-wearing-a-silver-watch-42865-large.mp4',
      linkTarget: '/products?brand=CITIZEN'
    },
    {
      brand: 'SEIKO',
      priceTag: 'STARTING FROM ₹ 25,000',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-watch-ticking-in-close-up-42868-large.mp4',
      linkTarget: '/products?brand=SEIKO'
    }
  ];

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -360, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 360, behavior: 'smooth' });
    }
  };

  const handleCardClick = (target: string) => {
    router.push(target);
  };

  return (
    <section className="py-16 px-6 md:px-12 w-full bg-[#F9F6F0] border-b border-gray-150">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header & Navigation Controls */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-sm md:text-base font-bold tracking-widest uppercase text-slate-800">
              MOST LOVED BRANDS
            </h2>
            <p className="text-xs md:text-sm text-gray-500 mt-1 font-light">
              Latest & Trending Watch Collections
            </p>
          </div>

          <div className="flex gap-2.5">
            <button
              onClick={scrollLeft}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center bg-white text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-350 cursor-pointer shadow-xs"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollRight}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center bg-white text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-350 cursor-pointer shadow-xs"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* The Horizontal Video Card Slider */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scrollbar-none scroll-smooth py-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {cards.map((card, index) => (
            <div
              key={index}
              onClick={() => handleCardClick(card.linkTarget)}
              className="min-w-[280px] md:min-w-[340px] bg-slate-900 rounded-2xl overflow-hidden shadow-lg flex flex-col justify-between group cursor-pointer border border-gray-800 transition-all duration-300 hover:shadow-xl hover:border-[#D4AF37]"
            >
              {/* HTML5 Video Integration (Autoplay, Loop, Muted, PlaysInline) */}
              <div className="h-[200px] md:h-[220px] w-full relative overflow-hidden bg-black">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                >
                  <source src={card.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                {/* Visual Glass Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent pointer-events-none" />
              </div>

              {/* Card Footer */}
              <div className="p-5 bg-[#0F172A] text-white flex justify-between items-center border-t border-slate-800">
                <div>
                  <h3 className="text-sm font-bold tracking-widest font-serif text-white uppercase group-hover:text-[#D4AF37] transition-colors">
                    {card.brand}
                  </h3>
                  <p className="text-[9px] text-gray-400 font-medium mt-1 uppercase tracking-wider font-sans">
                    {card.priceTag}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 group-hover:bg-white group-hover:text-slate-900 group-hover:border-white transition-all duration-300">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
