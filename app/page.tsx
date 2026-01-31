import { getOeuvres } from '@/app/actions/oeuvres';
import HomeContent from '@/components/HomeContent';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const allOeuvres = await getOeuvres();
  const featuredOeuvres = allOeuvres.slice(0, 3); // Take latest 3

  return <HomeContent featuredOeuvres={featuredOeuvres} />;
}
