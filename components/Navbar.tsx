'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

import { useSettings } from '@/context/SettingsContext';

export default function Navbar() {
    const { t } = useSettings();
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Text color logic: White on Home when transparent, otherwise default foreground
    const textColor = isHome && !scrolled ? "text-white" : "text-foreground";

    return (
        <nav
            className={cn(
                "fixed top-10 w-full z-50 transition-all duration-300 border-b",
                scrolled ? "bg-white/80 backdrop-blur-md border-border py-4" : "bg-transparent border-transparent py-6",
                textColor
            )}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    {/* Logo Image */}
                    <img src="/logo.png" alt="Global Arts Logo" className="h-12 w-auto object-contain" />
                </Link>

                <div className="hidden md:flex items-center gap-10">
                    {(['oeuvres', 'about', 'contact'] as const).map((key) => (
                        <Link
                            key={key}
                            href={key === 'oeuvres' ? '/oeuvres' : `/${key}`}
                            className={cn(
                                "text-xs font-medium tracking-[0.2em] transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-accent after:transition-all hover:after:w-full",
                                isHome && !scrolled ? "hover:text-white/80 after:bg-white" : "hover:text-accent after:bg-accent"
                            )}
                        >
                            {t.nav[key]}
                        </Link>
                    ))}
                </div>

                <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <X size={24} strokeWidth={1} /> : <Menu size={24} strokeWidth={1} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={cn(
                "fixed inset-x-0 bottom-0 top-10 bg-background z-[100] flex flex-col items-center justify-center gap-10 transition-transform duration-500 md:hidden border-t border-border/10",
                menuOpen ? "translate-x-0" : "translate-x-full"
            )}>
                <button
                    className="absolute top-6 right-6 text-foreground p-2 hover:bg-accent/10 rounded-full transition-colors"
                    onClick={() => setMenuOpen(false)}
                >
                    <X size={32} strokeWidth={1} />
                </button>
                {(['oeuvres', 'about', 'contact'] as const).map((key) => (
                    <Link
                        key={key}
                        href={key === 'oeuvres' ? '/oeuvres' : `/${key}`}
                        className="text-4xl font-serif text-foreground hover:text-accent transition-colors tracking-tight"
                        onClick={() => setMenuOpen(false)}
                    >
                        {t.nav[key]}
                    </Link>
                ))}
            </div>
        </nav>
    );
}
