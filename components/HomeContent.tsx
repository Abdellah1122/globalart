'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import HeroCarousel from '@/components/HeroCarousel';
import GoogleMap from '@/components/GoogleMap';
import { useSettings } from '@/context/SettingsContext';

interface Props {
    featuredOeuvres: any[];
}

export default function HomeContent({ featuredOeuvres }: Props) {
    const { t } = useSettings();

    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-accent selection:text-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
                {/* Background Carousel */}
                <div className="absolute inset-0 z-0">
                    <HeroCarousel />
                </div>

                <div className="relative z-10 text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 w-full max-w-7xl">
                    <p className="text-xs font-bold tracking-[0.3em] uppercase text-white/80">{t.home.est}</p>
                    <h1 className="text-4xl md:text-7xl lg:text-9xl font-serif tracking-tight text-white leading-none drop-shadow-lg">
                        {t.home.title_1} <br /> <span className="italic font-light">{t.home.title_2}</span>
                    </h1>
                    <p className="text-base md:text-xl font-light text-white/90 max-w-lg mx-auto leading-relaxed drop-shadow-md">
                        {t.home.subtitle}
                    </p>
                    <div className="pt-8 pb-12">
                        <Link
                            href="/oeuvres"
                            className="inline-flex items-center gap-2 border-b border-white pb-1 text-sm font-medium tracking-[0.2em] text-white hover:text-accent hover:border-accent transition-all group"
                        >
                            {t.home.explore}
                            <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Works */}
            <section className="py-32 px-6 md:px-12 bg-secondary/30">
                <div className="max-w-7xl mx-auto space-y-20">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-border pb-6">
                        <h2 className="text-4xl md:text-5xl font-serif">{t.home.curated}</h2>
                        <Link href="/oeuvres" className="text-xs font-bold tracking-[0.2em] hover:text-accent transition-colors">
                            {t.home.view_all}
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12 md:gap-8">
                        {featuredOeuvres.length > 0 ? (
                            featuredOeuvres.map((work: any, i: number) => (
                                <Link href={`/oeuvres/${work._id}`} key={work._id} className="group block">
                                    <div className="aspect-[3/4] overflow-hidden bg-white mb-6 relative">
                                        {work.images[0] && (
                                            <img
                                                src={work.images[0]}
                                                alt={work.name}
                                                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                            />
                                        )}
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-xl font-serif group-hover:text-accent transition-colors">{work.name}</h3>
                                        <p className="text-sm text-muted-foreground italic">{work.artist}</p>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <div className="col-span-3 text-center py-20 text-muted-foreground font-light">
                                {t.home.no_art}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Statement / About Teaser */}
            <section className="py-32 px-6 md:px-12">
                <div className="max-w-4xl mx-auto text-center space-y-12">
                    <h2 className="text-3xl md:text-5xl font-serif leading-tight">
                        {t.home.quote}
                    </h2>
                    <div className="w-24 h-[1px] bg-accent mx-auto" />
                    <p className="text-lg font-light text-muted-foreground leading-loose">
                        {t.home.statement}
                    </p>
                    <Link
                        href="/about"
                        className="inline-block border text-primary border-primary px-8 py-4 text-xs font-bold tracking-[0.2em] hover:bg-primary hover:text-white transition-all uppercase"
                    >
                        {t.home.read_story}
                    </Link>
                </div>
            </section>

            {/* Visit Us Section */}
            <section className="py-24 px-6 md:px-12 bg-white text-foreground">
                <div className="max-w-7xl mx-auto space-y-12">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-primary">{t.home.visit.title}</h2>
                            <p className="text-lg font-light text-muted-foreground leading-relaxed">
                                {t.home.visit.desc}
                            </p>
                            <div className="space-y-2 pt-4">
                                <p className="font-bold tracking-[0.1em] uppercase text-xs">{t.home.visit.address_label}</p>
                                <p className="font-serif text-xl">{t.home.visit.address_val}</p>
                            </div>
                        </div>
                        <div className="h-[400px] w-full">
                            <GoogleMap />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
