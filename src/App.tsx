import { useState } from 'react';
import { YOUTUBE_VIDEOS } from './data/content';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProfileSection } from './components/ProfileSection';
import { PortfolioSection } from './components/PortfolioSection';
import { VideoSection } from './components/VideoSection';
import { ArticlesSection } from './components/ArticlesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeVideoId, setActiveVideoId] = useState(YOUTUBE_VIDEOS[0].id);

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#1C1917]">
      <Header />
      <main>
        <HeroSection />
        <ProfileSection />
        <PortfolioSection onWatchVideo={setActiveVideoId} />
        <VideoSection
          activeVideoId={activeVideoId}
          onSelectVideo={setActiveVideoId}
        />
        <ArticlesSection onWatchVideo={setActiveVideoId} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
