'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import OeuvreImageCarousel from '@/components/OeuvreImageCarousel';
import WhatsAppButton from '@/components/WhatsAppButton';
import { useSettings } from '@/context/SettingsContext';

interface Props {
    oeuvre: any;
}

export default function OeuvreDetailsContent({ oeuvre }: Props) {
    const { t, currency } = useSettings();

    // Price Display Logic
    const getPriceDisplay = () => {
        switch (currency) {
            case 'EUR': return `${oeuvre.price.eur} EUR`;
            case 'USD': return `${oeuvre.price.usd} USD`;
            case 'MAD': default: return `${oeuvre.price.mad} MAD`;
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />

            <main className="min-h-screen pt-24">
                {/* Mobile Back Button */}
                <div className="lg:hidden px-6 pt-6 pb-2">
                    <Link href="/oeuvres" className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] text-muted-foreground hover:text-primary">
                        <ArrowLeft size={14} /> {t.details.back}
                    </Link>
                </div>

                <div className="grid lg:grid-cols-2 h-auto lg:min-h-[calc(100vh-6rem)]">
                    {/* Left: Images (Carousel) */}
                    <div className="lg:h-[calc(100vh-6rem)] bg-secondary/5 relative">
                        <OeuvreImageCarousel images={oeuvre.images} name={oeuvre.name} />
                    </div>

                    {/* Right: Info (Sticky centered on desktop) */}
                    <div className="flex flex-col justify-center p-6 lg:p-24 space-y-12 bg-background">
                        <div className="space-y-6">
                            <div className="hidden lg:block mb-8">
                                <Link href="/oeuvres" className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] text-muted-foreground hover:text-primary transition-colors">
                                    <ArrowLeft size={14} /> {t.details.back}
                                </Link>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-serif text-primary leading-none">{oeuvre.name}</h1>
                            <div className="space-y-1">
                                <p className="text-xl md:text-2xl italic font-serif text-muted-foreground">{oeuvre.artist}</p>
                                <p className="text-xs font-bold tracking-[0.1em] text-muted-foreground/60 uppercase">{t.details.one_of_a_kind}</p>
                            </div>
                        </div>

                        <div className="space-y-6 max-w-md">
                            <p className="text-base font-light text-foreground/80 leading-loose whitespace-pre-wrap">
                                {oeuvre.description}
                            </p>
                        </div>

                        <div className="space-y-8 pt-8 border-t border-border max-w-md w-full">
                            <div className="flex justify-between items-end">
                                <div>
                                    <span className="block text-3xl font-serif text-primary">{getPriceDisplay()}</span>
                                </div>
                            </div>

                            <WhatsAppButton name={oeuvre.name} id={oeuvre._id.toString()} />
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
