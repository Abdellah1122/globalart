'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import GoogleMap from '@/components/GoogleMap';
import { useSettings } from '@/context/SettingsContext';

export default function Contact() {
  const { t } = useSettings();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Info */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-serif tracking-tight text-primary">{t.contact.title}</h1>
              <p className="text-lg font-light text-muted-foreground leading-relaxed max-w-md">
                {t.contact.subtitle}
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xs font-bold tracking-[0.2em] text-primary mb-2 uppercase">{t.contact.visit}</h3>
                <p className="font-light text-muted-foreground">
                  123 Art Avenue, <br />
                  Paris, France 75001
                </p>
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-[0.2em] text-primary mb-2 uppercase">{t.contact.email}</h3>
                <p className="font-light text-muted-foreground cursor-pointer hover:text-accent transition-colors">
                  inquiries@globalarts.com
                </p>
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-[0.2em] text-primary mb-2 uppercase">{t.contact.phone}</h3>
                <p className="font-light text-muted-foreground">
                  +33 (0)1 23 45 67 89
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-secondary/20 p-8 md:p-12 border border-border h-fit">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold tracking-[0.1em] uppercase text-muted-foreground">{t.contact.form.name}</label>
                  <Input id="name" className="bg-background border-border focus:border-accent rounded-none h-12" placeholder="Jane Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold tracking-[0.1em] uppercase text-muted-foreground">{t.contact.form.email}</label>
                  <Input id="email" type="email" className="bg-background border-border focus:border-accent rounded-none h-12" placeholder="jane@example.com" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-bold tracking-[0.1em] uppercase text-muted-foreground">{t.contact.form.subject}</label>
                <Input id="subject" className="bg-background border-border focus:border-accent rounded-none h-12" placeholder="Inquiry about..." />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold tracking-[0.1em] uppercase text-muted-foreground">{t.contact.form.message}</label>
                <Textarea id="message" className="bg-background border-border focus:border-accent rounded-none min-h-[150px]" placeholder="Your message here..." />
              </div>

              <Button className="w-full bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground rounded-none h-14 text-xs font-bold tracking-[0.2em] uppercase transition-all">
                {t.contact.form.send}
              </Button>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-24 w-full h-[50vh] animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
          <GoogleMap />
        </div>
      </main>

      <Footer />
    </div>
  );
}
