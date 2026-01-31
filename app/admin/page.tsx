import { cookies } from 'next/headers';
import LoginForm from '@/components/LoginForm';
import OeuvreForm from '@/components/OeuvreForm';
import { getOeuvres } from '@/app/actions/oeuvres'; // We will use this to list existing items
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
    const cookieStore = await cookies();
    const isAuthenticated = cookieStore.get('admin_token')?.value === 'authenticated';

    if (!isAuthenticated) {
        return <LoginForm />;
    }

    // Fetch oeuvres to display list
    const oeuvres = await getOeuvres();

    return (
        <div className="min-h-screen bg-background text-foreground p-6 md:p-12">
            <div className="max-w-7xl mx-auto space-y-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-border">
                    <div className="space-y-4">
                        <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors">
                            <ArrowLeft size={14} /> BACK TO HOME
                        </Link>
                        <h1 className="text-4xl md:text-5xl font-serif text-primary">Admin Dashboard</h1>
                    </div>

                    <form action="/api/auth/logout" method="POST">
                        <button className="text-xs font-bold tracking-[0.2em] text-red-500 hover:text-red-700 transition-colors uppercase border border-red-200 px-6 py-3 hover:bg-red-50" type="submit">
                            Logout
                        </button>
                    </form>
                </div>

                <div className="grid lg:grid-cols-12 gap-12">
                    {/* Form Section */}
                    <div className="lg:col-span-5">
                        <div className="bg-card p-8 border border-border sticky top-12">
                            <h2 className="text-2xl font-serif mb-6">Add New Oeuvre</h2>
                            <OeuvreForm />
                        </div>
                    </div>

                    {/* List Section */}
                    <div className="lg:col-span-7 space-y-8">
                        <h2 className="text-2xl font-serif">Existing Collection ({oeuvres.length})</h2>
                        <div className="grid gap-6">
                            {oeuvres.length === 0 ? (
                                <p className="text-muted-foreground font-light py-8 text-center bg-secondary/30">No artworks in the collection yet.</p>
                            ) : (
                                oeuvres.map((item: any) => (
                                    <div key={item._id} className="group flex gap-6 p-4 border border-border bg-card hover:border-accent/50 transition-colors items-center">
                                        <div className="w-24 h-24 shrink-0 bg-secondary overflow-hidden relative">
                                            {item.images[0] ? (
                                                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">No Img</div>
                                            )}
                                        </div>
                                        <div className="flex-grow min-w-0">
                                            <h3 className="font-serif text-lg truncate group-hover:text-accent transition-colors">{item.name}</h3>
                                            <p className="text-sm text-muted-foreground font-light">{item.artist}</p>
                                            <div className="flex gap-4 mt-2 text-xs font-medium text-foreground/80">
                                                <span>{item.price.mad} MAD</span>
                                                <span className="text-muted-foreground/60">|</span>
                                                <span>{item.price.eur} EUR</span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
