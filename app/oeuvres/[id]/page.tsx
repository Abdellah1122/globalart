import { getOeuvre } from '@/app/actions/oeuvres';
import { notFound } from 'next/navigation';
import OeuvreDetailsContent from '@/components/OeuvreDetailsContent';

interface Props {
    params: Promise<{
        id: string;
    }>;
}

export default async function OeuvreDetailsPage({ params }: Props) {
    const { id } = await params;
    const oeuvre = await getOeuvre(id);

    if (!oeuvre) {
        notFound();
    }

    return <OeuvreDetailsContent oeuvre={oeuvre} />;
}
