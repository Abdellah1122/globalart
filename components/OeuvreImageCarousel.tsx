'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface Props {
    images: string[];
    name: string;
}

export default function OeuvreImageCarousel({ images, name }: Props) {
    const [current, setCurrent] = useState(0);

    const next = () => setCurrent((curr) => (curr + 1) % images.length);
    const prev = () => setCurrent((curr) => (curr - 1 + images.length) % images.length);

    if (!images || images.length === 0) return null;

    if (images.length === 1) {
        return (
            <div className="w-full h-full flex items-center justify-center bg-secondary/20 min-h-[50vh] lg:min-h-full">
                <img
                    src={images[0]}
                    alt={name}
                    className="max-w-full max-h-[80vh] object-contain shadow-md"
                />
            </div>
        )
    }

    return (
        <div className="relative w-full h-full flex items-center justify-center bg-secondary/20 group min-h-[50vh] lg:min-h-full overflow-hidden">
            {/* Main Image */}
            <div className="relative w-full h-full flex items-center justify-center p-6 lg:p-12">
                <img
                    src={images[current]}
                    alt={`${name} - View ${current + 1}`}
                    className="max-w-full max-h-[80vh] object-contain shadow-md transition-all duration-500"
                />
            </div>

            {/* Controls */}
            <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-primary/50 hover:text-primary transition-colors bg-white/50 hover:bg-white rounded-full backdrop-blur-sm z-20"
                aria-label="Previous image"
            >
                <ChevronLeft size={24} />
            </button>

            <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-primary/50 hover:text-primary transition-colors bg-white/50 hover:bg-white rounded-full backdrop-blur-sm z-20"
                aria-label="Next image"
            >
                <ChevronRight size={24} />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                {images.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrent(idx)}
                        className={cn(
                            "w-2 h-2 rounded-full transition-all duration-300",
                            idx === current ? "bg-primary w-6" : "bg-primary/30 hover:bg-primary/50"
                        )}
                        aria-label={`Go to image ${idx + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
