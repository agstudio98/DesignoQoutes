import { MainHero } from './home/main';
import { TopTrends } from './home/top';
import { Features } from './home/slogans';
import { TopUsers } from './home/users';
import { ImageCarousel } from './home/carrousel';

export function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <MainHero />
      <TopTrends />
      <Features />
      <TopUsers />
      <ImageCarousel />
    </main>
  );
}
