'use client';

import { useSettings } from '@/context/SettingsContext';
import { cn } from '@/lib/utils';
import { Language, Currency } from '@/lib/translations';

export default function TopBar() {
    const { language, setLanguage, currency, setCurrency } = useSettings();

    const handleLangChange = (lang: Language) => {
        setLanguage(lang);
    };

    const handleCurrChange = (curr: Currency) => {
        setCurrency(curr);
    };

    return (
        <div className="fixed top-0 w-full h-10 bg-[#0A0A0A] text-white/80 z-[60] border-b border-white/5 flex items-center shadow-sm backdrop-blur-sm bg-opacity-95">
            <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center text-[10px] md:text-xs font-medium tracking-[0.2em]">
                {/* Left: Currency */}
                <div className="flex items-center gap-6">
                    {(['MAD', 'EUR', 'USD'] as Currency[]).map((c) => (
                        <button
                            key={c}
                            onClick={() => handleCurrChange(c)}
                            className={cn(
                                "transition-all duration-300 hover:text-white",
                                currency === c ? "text-white font-bold scale-110" : "text-white/40 hover:scale-105"
                            )}
                        >
                            {c}
                        </button>
                    ))}
                </div>

                {/* Right: Language */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => handleLangChange('fr')}
                        className={cn(
                            "transition-all duration-300 hover:text-white",
                            language === 'fr' ? "text-white font-bold scale-105" : "text-white/40"
                        )}
                    >
                        FR
                    </button>
                    <span className="text-white/10 text-[8px]">|</span>
                    <button
                        onClick={() => handleLangChange('en')}
                        className={cn(
                            "transition-all duration-300 hover:text-white",
                            language === 'en' ? "text-white font-bold scale-105" : "text-white/40"
                        )}
                    >
                        EN
                    </button>
                </div>
            </div>
        </div>
    );
}
