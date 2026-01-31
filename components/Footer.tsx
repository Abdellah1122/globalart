import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-background border-t border-border py-16 px-6 md:px-12 mt-auto">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    <div className="col-span-1 md:col-span-6 space-y-6">
                        <Link href="/" className="block">
                            <span className="font-serif text-2xl tracking-tighter mb-4 block">GLOBAL ARTS</span>
                        </Link>
                        <p className="text-muted-foreground text-sm leading-8 max-w-md">
                            Curating the finest contemporary artworks from around the globe. A digital sanctuary for modern expression and timeless beauty.
                        </p>
                    </div>

                    <div className="col-span-1 md:col-span-2">
                        <h4 className="text-xs font-bold tracking-[0.2em] mb-6 uppercase text-foreground">Sitemap</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            <li><Link href="/oeuvres" className="hover:text-accent transition-colors">Collection</Link></li>
                            <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
                            <li><Link href="/admin" className="hover:text-accent transition-colors">Admin</Link></li>
                        </ul>
                    </div>

                    <div className="col-span-1 md:col-span-2">
                        <h4 className="text-xs font-bold tracking-[0.2em] mb-6 uppercase text-foreground">Socials</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            <li><a href="#" className="hover:text-accent transition-colors">Instagram</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Pinterest</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Twitter</a></li>
                        </ul>
                    </div>

                    <div className="col-span-1 md:col-span-2">
                        <h4 className="text-xs font-bold tracking-[0.2em] mb-6 uppercase text-foreground">Legal</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            <li><a href="#" className="hover:text-accent transition-colors">Privacy</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Terms</a></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground font-light">
                    <p>&copy; {new Date().getFullYear()} Global Arts Gallery. All rights reserved.</p>
                    <p>Designed And Developed By Jorf Abdellah - +212 675 24 22 82</p>
                </div>
            </div>
        </footer>
    );
}
