import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import OeuvresList from '@/components/OeuvresList';
import { getOeuvres } from '@/app/actions/oeuvres';
import Link from 'next/link';

// Force dynamic behavior because we are fetching data
export const dynamic = 'force-dynamic';

export default async function OeuvresPage() {
  const oeuvres = await getOeuvres();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-12 px-6 md:px-12 border-b border-muted/10">
        <div className="max-w-7xl mx-auto">
          <OeuvresList oeuvres={oeuvres} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-light leading-tight tracking-tight">
            Intéressé par une <span className="text-accent">œuvre</span> ?
          </h2>
          <p className="text-base font-light text-gray-300 leading-relaxed">
            Contactez notre équipe pour en savoir plus sur les disponibilités, les acquisitions et les commandes spéciales.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent text-black px-8 py-4 text-xs font-light tracking-[0.1em] hover:bg-accent/90 transition-all duration-300"
          >
            NOUS CONTACTER
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
