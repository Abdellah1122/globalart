'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function OeuvresList({ oeuvres }: { oeuvres: any[] }) {
    const [currentPage, setCurrentPage] = useState(0);

    // Reduced items per page for larger grid focus, e.g. 9 or 12
    const itemsPerPage = 9;
    const totalPages = Math.ceil(oeuvres.length / itemsPerPage);
    const startIdx = currentPage * itemsPerPage;
    const currentWorks = oeuvres.slice(startIdx, startIdx + itemsPerPage);

    const handlePrevious = () => {
        if (currentPage > 0) {
            setCurrentPage(currentPage - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages - 1) {
            setCurrentPage(currentPage + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    if (oeuvres.length === 0) {
        return <div className="text-center py-40 text-muted-foreground font-light text-xl">No works in the collection yet.</div>;
    }

    return (
        <>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
                <div>
                    <h1 className="text-4xl md:text-7xl font-serif text-primary tracking-tight mb-4">Collection</h1>
                    <p className="text-base font-light text-muted-foreground max-w-xl leading-relaxed">
                        Explore our catalogue of contemporary works. Each piece tells a story of vision, craft, and emotion.
                    </p>
                </div>
                <span className="text-xs font-bold tracking-[0.2em] text-muted-foreground">
                    PAGE {currentPage + 1} / {totalPages || 1}
                </span>
            </div>

            {/* Gallery Grid - 3 Columns for elegance */}
            <section className="min-h-[50vh]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 md:gap-y-16 mb-24">
                    {currentWorks.map((artwork: any) => (
                        <Link href={`/oeuvres/${artwork._id}`} key={artwork._id} className="group block h-full flex flex-col">
                            <div className="aspect-[4/5] bg-secondary/20 mb-6 relative overflow-hidden">
                                {artwork.images[0] ? (
                                    <img
                                        src={artwork.images[0]}
                                        alt={artwork.name}
                                        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center bg-secondary">
                                        <span className="text-muted-foreground font-serif italic">Image not available</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                            </div>

                            <div className="mt-auto space-y-1 border-t border-transparent pt-4 group-hover:border-primary/10 transition-colors">
                                <div className="flex justify-between items-baseline gap-4">
                                    <h3 className="text-lg font-serif text-primary group-hover:text-accent transition-colors">{artwork.name}</h3>
                                    <span className="text-xs font-medium text-muted-foreground">{artwork.price.mad} MAD</span>
                                </div>
                                <p className="text-sm font-light text-muted-foreground italic">{artwork.artist}</p>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Minimalist Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between border-t border-border pt-8">
                        <button
                            onClick={handlePrevious}
                            disabled={currentPage === 0}
                            className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] hover:text-accent transition-colors disabled:opacity-20 disabled:cursor-not-allowed uppercase"
                        >
                            <ChevronLeft size={16} /> Previous
                        </button>

                        {/* Simple Dots */}
                        <div className="flex gap-3">
                            {Array.from({ length: totalPages }).map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        setCurrentPage(idx);
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                    className={`transition-all duration-300 rounded-full ${idx === currentPage
                                        ? 'w-2 h-2 bg-primary'
                                        : 'w-2 h-2 bg-border hover:bg-muted-foreground'
                                        }`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={handleNext}
                            disabled={currentPage === totalPages - 1}
                            className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] hover:text-accent transition-colors disabled:opacity-20 disabled:cursor-not-allowed uppercase"
                        >
                            Next <ChevronRight size={16} />
                        </button>
                    </div>
                )}
            </section>
        </>
    );
}
