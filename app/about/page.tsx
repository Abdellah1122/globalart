'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useSettings } from '@/context/SettingsContext';

export default function About() {
  const { t } = useSettings();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto space-y-24">
          {/* Header */}
          <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h1 className="text-4xl md:text-7xl font-serif tracking-tight text-primary">{t.about.title}</h1>
            <p className="text-lg md:text-xl font-light text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {t.about.subtitle}
            </p>
          </div>

          {/* Content */}
          <div className="space-y-32">

            {/* Philosophy */}
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="aspect-[3/4] bg-secondary/30 relative overflow-hidden">
                <img
                  src="/main1.jpg"
                  alt="Artistic Philosophy"
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-black/20" />
              </div>
              <div className="space-y-8">
                <h2 className="text-4xl font-serif text-primary">{t.about.mission_title}</h2>
                <div className="space-y-6 font-light text-muted-foreground leading-loose text-lg">
                  <p>{t.about.mission_desc_1}</p>
                  <p>{t.about.mission_desc_2}</p>
                </div>
              </div>
            </div>

            {/* Founder & Management */}
            <div className="grid md:grid-cols-2 gap-16 items-center md:flex-row-reverse">
              <div className="space-y-8 md:order-1">
                <h2 className="text-4xl font-serif text-primary">{t.about.collection_title}</h2>
                <div className="space-y-6 font-light text-muted-foreground leading-loose text-lg">
                  <p>{t.about.collection_desc_1}</p>
                  <p>{t.about.collection_desc_2}</p>
                </div>
              </div>
              <div className="aspect-square bg-secondary/30 relative overflow-hidden md:order-2 grayscale hover:grayscale-0 transition-all duration-700">
                <img
                  src="/main2.jpg"
                  alt="Founder"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
