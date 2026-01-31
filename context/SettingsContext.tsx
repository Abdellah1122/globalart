'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, Language, Currency } from '@/lib/translations';

interface SettingsContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    currency: Currency;
    setCurrency: (curr: Currency) => void;
    t: typeof translations['fr'];
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>('fr');
    const [currency, setCurrency] = useState<Currency>('MAD');

    // Load form local storage if available
    useEffect(() => {
        const savedLang = localStorage.getItem('globalarts_lang') as Language;
        const savedCurr = localStorage.getItem('globalarts_curr') as Currency;
        if (savedLang) setLanguage(savedLang);
        if (savedCurr) setCurrency(savedCurr);
    }, []);

    // Save to local storage
    useEffect(() => {
        localStorage.setItem('globalarts_lang', language);
    }, [language]);

    useEffect(() => {
        localStorage.setItem('globalarts_curr', currency);
    }, [currency]);

    const value = {
        language,
        setLanguage,
        currency,
        setCurrency,
        t: translations[language]
    };

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    const context = useContext(SettingsContext);
    if (context === undefined) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
}
