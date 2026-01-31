'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const images = [
  '/main.jpg',
  '/main1.jpg',
  '/main2.jpg'
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((curr) => (curr + 1) % images.length);
  const prev = () => setCurrent((curr) => (curr - 1 + images.length) % images.length);

  return (
    <div className="relative w-full h-full overflow-hidden group bg-black">
      {images.map((src, idx) => (
        <div
          key={idx}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            idx === current ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
        >
          <img
            src={src}
            alt={`Gallery Highlight ${idx + 1}`}
            className="w-full h-full object-cover"
          />
          {/* Black Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40" />
        </div>
      ))}

      {/* Controls */}
      <button 
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-3 text-white/50 hover:text-white transition-colors opacity-0 group-hover:opacity-100 duration-500 border border-white/20 rounded-full hover:bg-white/10"
      >
        <ChevronLeft size={24} strokeWidth={1} />
      </button>
      
      <button 
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-3 text-white/50 hover:text-white transition-colors opacity-0 group-hover:opacity-100 duration-500 border border-white/20 rounded-full hover:bg-white/10"
      >
        <ChevronRight size={24} strokeWidth={1} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-4">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={cn(
              "h-1 rounded-full transition-all duration-500",
              idx === current ? "bg-white w-12" : "bg-white/30 w-4 hover:bg-white/50"
            )}
          />
        ))}
      </div>
    </div>
  );
}
