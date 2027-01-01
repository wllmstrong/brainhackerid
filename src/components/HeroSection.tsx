import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Play,
} from 'lucide-react';
import {
  HERO_QUOTES,
  KEY_CREDENTIALS,
  PROFILE,
  YouTubeVideoItem,
} from '../data/content';
import { ArticleItem } from '../data/articles';
import { getVideoDateLabel, getVideoViewLabel } from '../lib/formatVideoMeta';

interface HeroSectionProps {
  latestVideo: YouTubeVideoItem | null;
  latestArticle: ArticleItem | null;
  isLatestVideoUnseen?: boolean;
  isLatestArticleUnseen?: boolean;
  onOpenLatestVideo: (videoId: string) => void;
  onOpenLatestArticle: (article: ArticleItem) => void;
  onOpenArticleById?: (articleId: string) => void;
}

const QUOTE_INTERVAL_MS = 10000;

export function HeroSection({
  latestVideo,
  latestArticle,
  isLatestVideoUnseen = false,
  isLatestArticleUnseen = false,
  onOpenLatestVideo,
  onOpenLatestArticle,
  onOpenArticleById,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [failedVideoThumbId, setFailedVideoThumbId] = useState<string | null>(null);
  const [failedArticleThumbId, setFailedArticleThumbId] = useState<string | null>(null);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isQuotePaused, setIsQuotePaused] = useState(false);

  const videoThumbError =
    latestVideo !== null && failedVideoThumbId === latestVideo.id;
  const articleThumbError =
    latestArticle !== null && failedArticleThumbId === latestArticle.id;

  const activeQuote = HERO_QUOTES[quoteIndex % HERO_QUOTES.length];

  useEffect(() => {
    if (isQuotePaused || HERO_QUOTES.length <= 1) return;
    const timer = window.setTimeout(() => {
      setQuoteIndex((prev) => (prev + 1) % HERO_QUOTES.length);
    }, QUOTE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [quoteIndex, isQuotePaused]);

  const handleOpenQuoteSource = () => {
    if (activeQuote.kind === 'video') {
      onOpenLatestVideo(activeQuote.targetId);
    } else if (onOpenArticleById) {
      onOpenArticleById(activeQuote.targetId);
    } else {
      document
        .getElementById('artikel')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % HERO_QUOTES.length);
  };

  return (
    <section
      id="top"
      className="border-b border-[#1E3554] bg-[#0E2038] text-white"
    >
      <div className="mx-auto flex max-w-6xl flex-col px-6 py-8 lg:min-h-[calc(100svh-64px)] lg:justify-between lg:px-8 lg:py-5 xl:py-6">
        {/* Top Hero Split — fluidly scales with desktop viewport height */}
        <div className="grid grid-cols-1 items-center gap-8 lg:flex-1 lg:grid-cols-12 lg:gap-8">
          {/* Left editorial column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="space-y-0.5 text-sm leading-snug tracking-[0.01em]">
              <p className="font-semibold text-white">{PROFILE.name}</p>
              <p className="font-medium text-[#CBD5E1]">{PROFILE.role}</p>
            </div>

            <h1 className="mt-3.5 font-serif text-[clamp(2.1rem,3.6vw,3.55rem)] font-medium leading-[1.07] tracking-[-0.02em] text-white lg:text-[clamp(2rem,min(3.8vw,6.2vh),3.5rem)]">
              Membedah{' '}
              <span className="text-[#F5C542]">perilaku konsumen</span>,
              merancang{' '}
              <span className="text-[#F5C542]">pertumbuhan bisnis</span>.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-[15px] lg:text-[clamp(0.875rem,1.9vh,1rem)]">
              {PROFILE.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5 lg:mt-5 xl:mt-7">
              <a
                href="#video"
                className="inline-flex min-h-[42px] items-center gap-2.5 rounded-md bg-[#F5C542] px-5 py-2.5 text-sm font-semibold text-[#0B192C] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5B430] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Tonton Video Strategi
              </a>
              <a
                href="#artikel"
                className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-white underline decoration-[#64748B] underline-offset-8 whitespace-nowrap shrink-0 transition-colors duration-150 hover:decoration-[#F5C542] hover:text-[#F5C542]"
              >
                Baca &amp; Unduh Artikel PDF
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right portrait frame — maintains natural portrait ratio, centered proportionally */}
          <div className="flex justify-center lg:col-span-5 lg:justify-center">
            <figure className="flex w-full max-w-[360px] flex-col lg:w-auto lg:max-w-none">
              <div
                onMouseEnter={() => setIsQuotePaused(true)}
                onMouseLeave={() => setIsQuotePaused(false)}
                className="group relative overflow-hidden rounded-lg border border-[#243E63] bg-[#0B192C] aspect-[4/5] w-full transition-colors duration-500 hover:border-[#F5C542]/55 lg:h-[clamp(240px,46vh,460px)] lg:w-auto lg:aspect-[4/5]"
              >
                {!imgError ? (
                  <>
                    <img
                      src={PROFILE.portrait}
                      alt="Potret profesional Hengky Njoto Widjaja, S.E., M.M."
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="portrait-breathe h-full w-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="portrait-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F5C542]/18 to-transparent"
                    />
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#173054] to-[#0B192C] p-8 text-center text-white">
                    <span className="font-serif text-4xl font-medium text-[#F5C542]">
                      HN
                    </span>
                    <span className="mt-2 text-sm text-[#CBD5E1]">
                      {PROFILE.name}
                    </span>
                  </div>
                )}

                {/* Rotating hook quotes lower-third overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06101D]/98 via-[#081526]/86 to-transparent px-3.5 pb-3 pt-14 lg:px-3 lg:pb-2.5 lg:pt-12 xl:px-4 xl:pb-3.5 xl:pt-16">
                  <div className="border-l-2 border-[#F5C542] pl-2.5">
                    <button
                      type="button"
                      onClick={handleOpenQuoteSource}
                      className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
                      aria-label={`Buka materi: ${activeQuote.sourceLabel}`}
                    >
                      <blockquote
                        key={quoteIndex}
                        className="quote-fade-in font-serif text-[12px] font-medium leading-[1.36] text-white/95 line-clamp-3 transition-colors hover:text-[#F5C542] sm:text-[13px] lg:text-[11.5px] xl:text-[13px]"
                      >
                        &ldquo;{activeQuote.text}&rdquo;
                      </blockquote>
                    </button>

                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={handleOpenQuoteSource}
                        className="inline-flex min-w-0 items-center gap-1 truncate text-[10px] font-semibold tracking-wide text-[#F5C542] transition-opacity hover:opacity-80"
                      >
                        <span className="truncate">{activeQuote.sourceLabel}</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </button>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <span className="font-mono text-[9.5px] text-[#CBD5E1]/75 tabular-nums">
                          {String(quoteIndex + 1).padStart(2, '0')}/
                          {String(HERO_QUOTES.length).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={handleNextQuote}
                          aria-label="Kutipan berikutnya"
                          className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/20 bg-[#0B192C]/70 text-white/85 transition-colors hover:border-[#F5C542] hover:text-[#F5C542] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
                        >
                          <ChevronRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Subtle bottom progress line */}
                  <div
                    aria-hidden="true"
                    className="mt-2 h-[1.5px] w-full overflow-hidden rounded-full bg-white/12"
                  >
                    <div
                      key={quoteIndex}
                      className={`quote-progress-bar h-full w-full bg-[#F5C542]/80 ${
                        isQuotePaused ? 'quote-progress-paused' : ''
                      }`}
                    />
                  </div>
                </div>
              </div>
              <figcaption className="mt-2 flex items-center justify-between gap-3 text-xs text-[#CBD5E1]">
                <span className="truncate">{PROFILE.shortName}</span>
                <span className="shrink-0 whitespace-nowrap">{PROFILE.city}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Bottom Dock: 4-column credential strip + latest video & article cards */}
        <div className="mt-6 lg:mt-4">
          <div className="grid grid-cols-1 gap-4 border-t border-[#1E3554] pt-4 sm:grid-cols-2 lg:gap-6">
            {KEY_CREDENTIALS.map((item) => (
              <div key={item.value}>
                <p className="font-serif text-lg font-medium text-[#F5C542] tabular-nums lg:text-[1.15rem]">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-[#CBD5E1] sm:text-[13px]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {(latestVideo || latestArticle) && (
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#1E3554] pt-4 md:grid-cols-2">
              {latestVideo && (
                <button
                  type="button"
                  onClick={() => onOpenLatestVideo(latestVideo.id)}
                  className="group flex items-center gap-3.5 rounded-lg border border-[#1E3554] bg-[#0B192C]/80 p-3 text-left transition-colors duration-150 hover:border-[#F5C542]/75 hover:bg-[#0B192C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
                >
                  <div className="relative h-14 w-22 shrink-0 overflow-hidden rounded-md border border-[#243E63] bg-[#142742]">
                    {!videoThumbError ? (
                      <img
                        src={`https://i.ytimg.com/vi/${latestVideo.id}/mqdefault.jpg`}
                        alt={latestVideo.title}
                        referrerPolicy="no-referrer"
                        onError={() => setFailedVideoThumbId(latestVideo.id)}
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#F5C542]">
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      </div>
                    )}
                    <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F5C542] text-[#0B192C]">
                        <Play className="h-2.5 w-2.5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 text-[10px] font-semibold tracking-wider text-[#F5C542]">
                      <span>VIDEO TERBARU</span>
                      {isLatestVideoUnseen && (
                        <span className="inline-flex items-center gap-1 font-sans text-[10px] font-medium tracking-normal text-[#E2E8F0]">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#F5C542]"
                            aria-hidden="true"
                          />
                          Baru
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 font-serif text-sm font-medium leading-snug text-white line-clamp-1 sm:line-clamp-2 group-hover:text-[#F5C542] transition-colors">
                      {latestVideo.title}
                    </p>
                    {(getVideoDateLabel(latestVideo.publishedAt, latestVideo.publishedLabel) ||
                      getVideoViewLabel(latestVideo.viewCount, latestVideo.viewLabel)) && (
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[11px] text-[#94A3B8] tabular-nums">
                        {getVideoDateLabel(latestVideo.publishedAt, latestVideo.publishedLabel) && (
                          <span>
                            {getVideoDateLabel(latestVideo.publishedAt, latestVideo.publishedLabel)}
                          </span>
                        )}
                        {getVideoDateLabel(latestVideo.publishedAt, latestVideo.publishedLabel) &&
                          getVideoViewLabel(latestVideo.viewCount, latestVideo.viewLabel) && (
                            <span aria-hidden="true">·</span>
                          )}
                        {getVideoViewLabel(latestVideo.viewCount, latestVideo.viewLabel) && (
                          <span>
                            {getVideoViewLabel(latestVideo.viewCount, latestVideo.viewLabel)}
                          </span>
                        )}
                      </p>
                    )}
                  </div>

                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#64748B] transition-colors group-hover:text-[#F5C542]"
                    aria-hidden="true"
                  />
                </button>
              )}

              {latestArticle && (
                <button
                  type="button"
                  onClick={() => onOpenLatestArticle(latestArticle)}
                  className="group flex items-center gap-3.5 rounded-lg border border-[#1E3554] bg-[#0B192C]/80 p-3 text-left transition-colors duration-150 hover:border-[#F5C542]/75 hover:bg-[#0B192C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
                >
                  <div className="relative h-14 w-22 shrink-0 overflow-hidden rounded-md border border-[#243E63] bg-[#142742]">
                    {latestArticle.thumbnail && !articleThumbError ? (
                      <img
                        src={latestArticle.thumbnail}
                        alt={latestArticle.title}
                        referrerPolicy="no-referrer"
                        onError={() => setFailedArticleThumbId(latestArticle.id)}
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#173054] to-[#0B192C] text-[#F5C542]">
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 text-[10px] font-semibold tracking-wider text-[#F5C542]">
                      <span>ARTIKEL PDF TERBARU</span>
                      {isLatestArticleUnseen && (
                        <span className="inline-flex items-center gap-1 font-sans text-[10px] font-medium tracking-normal text-[#E2E8F0]">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#F5C542]"
                            aria-hidden="true"
                          />
                          Baru
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 font-serif text-sm font-medium leading-snug text-white line-clamp-1 sm:line-clamp-2 group-hover:text-[#F5C542] transition-colors">
                      {latestArticle.title}
                    </p>
                  </div>

                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#64748B] transition-colors group-hover:text-[#F5C542]"
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
