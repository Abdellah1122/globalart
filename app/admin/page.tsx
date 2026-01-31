import { cookies } from 'next/headers';
import LoginForm from '@/components/LoginForm';
import OeuvreForm from '@/components/OeuvreForm';
import AdminOeuvreList from '@/components/AdminOeuvreList'; // Imported
import { getOeuvres } from '@/app/actions/oeuvres';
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
        <div className="min-h-screen bg-background text-foreground p-4 md:p-12 pt-24 md:pt-32">
            <div className="max-w-7xl mx-auto space-y-8 md:space-y-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-border">
                    <div className="space-y-4">
                        <Link href="/" className="inline-flex items-center gap-2 text-[10px] md:text-xs font-bold tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors">
                            <ArrowLeft size={14} /> BACK TO HOME
                        </Link>
                        <h1 className="text-3xl md:text-5xl font-serif text-primary">Admin Dashboard</h1>
                    </div>

                    <form action="/api/auth/logout" method="POST">
                        <button className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-red-500 hover:text-red-700 transition-colors uppercase border border-red-200 px-6 py-3 hover:bg-red-50 w-full md:w-auto" type="submit">
                            Logout
                        </button>
                    </form>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
                    {/* Form Section */}
                    <div className="lg:col-span-5 order-2 lg:order-1">
                        <div className="bg-card p-6 md:p-8 border border-border lg:sticky lg:top-32">
                            <h2 className="text-xl md:text-2xl font-serif mb-6">Add New Oeuvre</h2>
                            <OeuvreForm />
                        </div>
                    </div>

                    {/* List Section */}
                    <div className="lg:col-span-7 space-y-8 order-1 lg:order-2">
                        <h2 className="text-xl md:text-2xl font-serif">Existing Collection ({oeuvres.length})</h2>
                        <AdminOeuvreList oeuvres={oeuvres} />
                    </div>
                </div>
            </div>
        </div>
    );
}
