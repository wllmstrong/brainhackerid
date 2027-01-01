import { useState } from 'react';
import { YOUTUBE_VIDEOS } from './data/content';
import { ArticleItem } from './data/articles';
import { useContentUpdates } from './hooks/useContentUpdates';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProfileSection } from './components/ProfileSection';
import { PortfolioSection } from './components/PortfolioSection';
import { VideoSection } from './components/VideoSection';
import { ArticlesSection } from './components/ArticlesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollToTopButton } from './components/ScrollToTopButton';

export default function App() {
  const {
    allVideos,
    allArticles,
    latestVideo,
    latestArticle,
    unseenVideoCount,
    unseenArticleCount,
    isVideoUnseen,
    isArticleUnseen,
    markVideoSeen,
    markArticleSeen,
  } = useContentUpdates();

  const [activeVideoId, setActiveVideoId] = useState(
    () => latestVideo?.id ?? YOUTUBE_VIDEOS[0].id
  );
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);

  const handleSelectVideo = (videoId: string) => {
    markVideoSeen(videoId);
    setActiveVideoId(videoId);
  };

  const handleOpenLatestVideo = (videoId: string) => {
    handleSelectVideo(videoId);
    document
      .getElementById('video')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenLatestArticle = (article: ArticleItem) => {
    markArticleSeen(article.id);
    setActiveArticle(article);
  };

  const handleOpenArticleById = (articleId: string) => {
    const found = allArticles.find((item) => item.id === articleId);
    if (found) {
      handleOpenLatestArticle(found);
    } else {
      document
        .getElementById('artikel')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#1C1917]">
      <Header
        unseenVideoCount={unseenVideoCount}
        unseenArticleCount={unseenArticleCount}
      />
      <main>
        <HeroSection
          latestVideo={latestVideo}
          latestArticle={latestArticle}
          isLatestVideoUnseen={latestVideo ? isVideoUnseen(latestVideo.id) : false}
          isLatestArticleUnseen={
            latestArticle ? isArticleUnseen(latestArticle.id) : false
          }
          onOpenLatestVideo={handleOpenLatestVideo}
          onOpenLatestArticle={handleOpenLatestArticle}
          onOpenArticleById={handleOpenArticleById}
        />
        <ProfileSection />
        <PortfolioSection onWatchVideo={handleSelectVideo} />
        <VideoSection
          videos={allVideos}
          activeVideoId={activeVideoId}
          isVideoUnseen={isVideoUnseen}
          onSelectVideo={handleSelectVideo}
        />
        <ArticlesSection
          articles={allArticles}
          activeArticle={activeArticle}
          isArticleUnseen={isArticleUnseen}
          onSelectArticle={setActiveArticle}
          onMarkArticleSeen={markArticleSeen}
          onWatchVideo={handleSelectVideo}
        />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
