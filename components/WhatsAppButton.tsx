'use client';

import { useState, useEffect } from 'react';

interface Props {
    name: string;
    id: string;
}

export default function WhatsAppButton({ name, id }: Props) {
    const [url, setUrl] = useState('');

    useEffect(() => {
        // Construct the full URL client-side
        const currentUrl = `${window.location.origin}/oeuvres/${id}`;
        const message = `Hello, I am interested in ${name}. Please provide more details regarding price and availability. Link: ${currentUrl}`;
        const whatsappUrl = `https://wa.me/212675242283?text=${encodeURIComponent(message)}`;
        setUrl(whatsappUrl);
    }, [name, id]);

    if (!url) {
        // Return a button that doesn't do anything yet or loading state, 
        // but to avoid hydration mismatch/flicker we can just render the button with #
        // or render nothing until mounted. 
        // Better to render the button but maybe disabled or generic href?
        // Actually, simple static generic href is safer fallback.
        return (
            <a
                href="#"
                className="block w-full bg-primary text-primary-foreground text-center py-5 text-xs font-bold tracking-[0.2em] hover:bg-accent hover:text-accent-foreground transition-all duration-300 uppercase opacity-50 cursor-not-allowed"
            >
                Inquire via WhatsApp
            </a>
        );
    }

    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-primary text-primary-foreground text-center py-5 text-xs font-bold tracking-[0.2em] hover:bg-accent hover:text-accent-foreground transition-all duration-300 uppercase"
        >
            Inquire via WhatsApp
        </a>
    );
}
