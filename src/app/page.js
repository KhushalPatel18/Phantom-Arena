import Hero from '@/components/Hero';
import TournamentCarousel from '@/components/TournamentCarousel';
import Features from '@/components/Features';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <TournamentCarousel />
      <Features />
    </div>
  );
}
