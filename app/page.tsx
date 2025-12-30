import Header from '@/components/Header';
import Hero from '@/components/Hero';
import CategoryNav from '@/components/CategoryNav';
import GameGrid from '@/components/GameGrid';
import PromoBanner from '@/components/PromoBanner';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <PromoBanner />
      <CategoryNav />
      <GameGrid />
      <Footer />
    </main>
  );
}
