import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Play,
} from 'lucide-react';
import {
  PROFILE,
  VideoCategory,
  VideoFormat,
  YouTubeVideoItem,
} from '../data/content';
import {
  getVideoDateLabel,
  getVideoViewLabel,
  parseUploadTimestamp,
  parseViewCountNumber,
} from '../lib/formatVideoMeta';

type VideoSortOption = 'newest' | 'oldest' | 'views_desc' | 'views_asc';

const VIDEO_CATEGORIES: VideoCategory[] = [
  'Semua',
  'Perilaku Konsumen',
  'Bedah Bisnis',
  'Industri Kesehatan',
  'FMCG & Skala',
];

const PAGE_SIZE = 10;

interface VideoSectionProps {
  videos: YouTubeVideoItem[];
  activeVideoId: string;
  isVideoUnseen: (videoId: string) => boolean;
  onSelectVideo: (videoId: string) => void;
}

function VideoThumbnail({
  video,
  isShort,
}: {
  video: YouTubeVideoItem;
  isShort?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#2A2623] text-[#D6CEBE]">
        <Play className="h-6 w-6" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
      alt={video.title}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      loading="lazy"
      className={`h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03] ${
        isShort ? 'object-center scale-[1.08]' : ''
      }`}
    />
  );
}

function buildPageNumbers(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages: Array<number | 'ellipsis'> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p += 1) pages.push(p);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export function VideoSection({
  videos: allVideos,
  activeVideoId,
  isVideoUnseen,
  onSelectVideo,
}: VideoSectionProps) {
  const [selectedFormat, setSelectedFormat] = useState<VideoFormat>('long');
  const [selectedCategory, setSelectedCategory] =
    useState<VideoCategory>('Semua');
  const [sortBy, setSortBy] = useState<VideoSortOption>('newest');
  const [currentPage, setCurrentPage] = useState(1);

  const longVideos = useMemo(
    () => allVideos.filter((v) => v.format !== 'short'),
    [allVideos]
  );
  const shortVideos = useMemo(
    () => allVideos.filter((v) => v.format === 'short'),
    [allVideos]
  );

  const activeVideo =
    allVideos.find((v) => v.id === activeVideoId) ?? longVideos[0] ?? allVideos[0];

  const queueVideos = longVideos.length > 0 ? longVideos : allVideos;
  const formatVideos = selectedFormat === 'long' ? longVideos : shortVideos;

  const filteredVideos = useMemo(() => {
    const base =
      selectedCategory === 'Semua'
        ? formatVideos
        : formatVideos.filter((v) => v.category === selectedCategory);

    // Keep original playlist order as tie-breaker for identical dates/counts.
    const indexed = base.map((video, index) => ({
      video,
      index,
      timestamp: parseUploadTimestamp(video.publishedAt, video.publishedLabel),
      views: parseViewCountNumber(video.viewCount, video.viewLabel),
    }));

    indexed.sort((a, b) => {
      if (sortBy === 'newest') {
        if (b.timestamp !== a.timestamp) return b.timestamp - a.timestamp;
        return a.index - b.index;
      }
      if (sortBy === 'oldest') {
        if (a.timestamp !== b.timestamp) return a.timestamp - b.timestamp;
        return b.index - a.index;
      }
      if (sortBy === 'views_desc') {
        if (b.views !== a.views) return b.views - a.views;
        return a.index - b.index;
      }
      if (a.views !== b.views) return a.views - b.views;
      return a.index - b.index;
    });

    return indexed.map((entry) => entry.video);
  }, [formatVideos, selectedCategory, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredVideos.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedVideos = filteredVideos.slice(startIndex, startIndex + PAGE_SIZE);
  const rangeStart = filteredVideos.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + PAGE_SIZE, filteredVideos.length);
  const pageNumbers = buildPageNumbers(safePage, totalPages);

  const handleFormatChange = (format: VideoFormat) => {
    setSelectedFormat(format);
    setSelectedCategory('Semua');
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: VideoCategory) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSortChange = (nextSort: VideoSortOption) => {
    setSortBy(nextSort);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    const next = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(next);
    document
      .getElementById('arsip-video')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeDate = getVideoDateLabel(
    activeVideo.publishedAt,
    activeVideo.publishedLabel
  );
  const activeViews = getVideoViewLabel(
    activeVideo.viewCount,
    activeVideo.viewLabel
  );
  const isActiveShort = activeVideo.format === 'short';

  return (
    <section
      id="video"
      className="border-b border-[#2E2B28] bg-[#141312] text-[#F5F2EC]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#E0A3A3]">
              Playlist Resmi YouTube
              <span className="mx-2 text-[#57534E]" aria-hidden="true">
                ·
              </span>
              {PROFILE.youtubeChannelName}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#F5F2EC] lg:text-[2.25rem]">
              Brain Hacker
            </h2>
          </div>

          <a
            href={PROFILE.youtubePlaylistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#3B3632] bg-[#1E1C1A] px-4 py-2 text-xs font-semibold text-[#F5F2EC] whitespace-nowrap shrink-0 transition-colors hover:border-[#F5F2EC]/60 hover:bg-[#272421]"
          >
            Buka Playlist di YouTube
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Featured Player Split */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-lg border border-[#2E2B28] bg-black aspect-video">
              <iframe
                key={activeVideo.id}
                src={`https://www.youtube.com/embed/${activeVideo.id}?rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs tracking-wide text-[#A8A29E]">
                  <span className="text-[#F5C542] font-medium">
                    {isActiveShort ? 'Shorts' : 'Video Panjang'}
                  </span>
                  <span className="mx-2 text-[#57534E]" aria-hidden="true">
                    ·
                  </span>
                  {activeVideo.series}
                  <span className="mx-2 text-[#57534E]" aria-hidden="true">
                    ·
                  </span>
                  {activeVideo.category}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#F5F2EC]">
                  {activeVideo.title}
                </h3>
                {(activeDate || activeViews) && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#C7C1B8] tabular-nums">
                    {activeDate && (
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#F5C542]" aria-hidden="true" />
                        <span>{activeDate}</span>
                      </span>
                    )}
                    {activeViews && (
                      <span className="inline-flex items-center gap-1.5">
                        <Eye className="h-3.5 w-3.5 text-[#F5C542]" aria-hidden="true" />
                        <span>{activeViews}</span>
                      </span>
                    )}
                  </div>
                )}
                <p className="mt-2.5 text-sm leading-relaxed text-[#C7C1B8]">
                  {activeVideo.summary}
                </p>
              </div>
              <a
                href={
                  isActiveShort
                    ? `https://www.youtube.com/shorts/${activeVideo.id}`
                    : `https://www.youtube.com/watch?v=${activeVideo.id}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#E0A3A3] underline underline-offset-4 whitespace-nowrap shrink-0 hover:text-white"
              >
                Buka di YouTube
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right side long-form playlist queue */}
          <div className="flex flex-col lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[#2E2B28] pb-3">
              <span className="text-xs font-semibold text-[#D6CEBE]">
                Daftar Video Panjang
              </span>
              <span className="font-mono text-xs text-[#A8A29E] tabular-nums">
                {longVideos.length} video · {shortVideos.length} shorts
              </span>
            </div>

            <div className="mt-3 flex flex-col divide-y divide-[#2E2B28] overflow-y-auto max-h-[430px] pr-1">
              {queueVideos.map((video, idx) => {
                const isActive = video.id === activeVideo.id;
                const dateLabel = getVideoDateLabel(
                  video.publishedAt,
                  video.publishedLabel
                );
                const viewLabel = getVideoViewLabel(
                  video.viewCount,
                  video.viewLabel
                );
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => onSelectVideo(video.id)}
                    className={`group flex w-full items-start gap-3 py-3 text-left transition-colors ${
                      isActive
                        ? 'bg-[#1E1C1A] px-2.5 rounded-md'
                        : 'hover:bg-[#1E1C1A]/60 px-2 rounded-md'
                    }`}
                  >
                    <span className="mt-0.5 font-mono text-xs text-[#78716C] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm font-medium leading-snug line-clamp-2 ${
                          isActive
                            ? 'text-white'
                            : 'text-[#D6CEBE] group-hover:text-white'
                        }`}
                      >
                        {video.title}
                      </p>
                      <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-[#A8A29E] tabular-nums">
                        {!isActive && isVideoUnseen(video.id) && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#F5C542] shrink-0"
                            aria-label="Belum dilihat"
                          />
                        )}
                        <span>{isActive ? 'Sedang diputar' : video.category}</span>
                        {dateLabel && (
                          <>
                            <span className="text-[#57534E]" aria-hidden="true">
                              ·
                            </span>
                            <span>{dateLabel}</span>
                          </>
                        )}
                        {viewLabel && (
                          <>
                            <span className="text-[#57534E]" aria-hidden="true">
                              ·
                            </span>
                            <span>{viewLabel}</span>
                          </>
                        )}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Separated Video Panjang & Shorts Archive with Pagination */}
        <div
          id="arsip-video"
          className="mt-16 border-t border-[#2E2B28] pt-10 scroll-mt-24"
        >
          {/* Format Switcher: Video Panjang vs Shorts */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-serif text-xl font-medium text-[#F5F2EC]">
                Arsip Playlist Brain Hacker
              </h3>
              <p className="mt-1 text-xs text-[#A8A29E] tabular-nums">
                Menampilkan {rangeStart}–{rangeEnd} dari {filteredVideos.length}{' '}
                {selectedFormat === 'long' ? 'video panjang' : 'Shorts'}
                {selectedCategory !== 'Semua' ? ` · ${selectedCategory}` : ''}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Pilih format video"
              className="inline-flex items-center gap-1 rounded-lg border border-[#2E2B28] bg-[#1E1C1A] p-1 self-start sm:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedFormat === 'long'}
                onClick={() => handleFormatChange('long')}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-md px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedFormat === 'long'
                    ? 'bg-[#F5C542] text-[#0B192C]'
                    : 'text-[#C7C1B8] hover:text-white'
                }`}
              >
                <span>Video Panjang</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    selectedFormat === 'long' ? 'text-[#0B192C]/80' : 'text-[#78716C]'
                  }`}
                >
                  {longVideos.length}
                </span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedFormat === 'short'}
                onClick={() => handleFormatChange('short')}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-md px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedFormat === 'short'
                    ? 'bg-[#F5C542] text-[#0B192C]'
                    : 'text-[#C7C1B8] hover:text-white'
                }`}
              >
                <span>Shorts</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    selectedFormat === 'short' ? 'text-[#0B192C]/80' : 'text-[#78716C]'
                  }`}
                >
                  {shortVideos.length}
                </span>
              </button>
            </div>
          </div>

          {/* Secondary Category Filter + Sort Control */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter kategori video"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-[#1E1C1A] p-1 w-fit max-w-full"
            >
              {VIDEO_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(category)}
                    className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#8C2323] text-white'
                        : 'text-[#C7C1B8] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-2 self-start sm:self-auto shrink-0">
              <label
                htmlFor="video-sort"
                className="inline-flex items-center gap-1.5 text-xs text-[#A8A29E] whitespace-nowrap"
              >
                <ArrowUpDown className="h-3.5 w-3.5 text-[#F5C542]" aria-hidden="true" />
                <span>Urutkan:</span>
              </label>
              <select
                id="video-sort"
                value={sortBy}
                onChange={(e) =>
                  handleSortChange(e.target.value as VideoSortOption)
                }
                className="min-h-[38px] rounded-md border border-[#3B3632] bg-[#1E1C1A] px-3 py-1.5 text-xs font-medium text-[#F5F2EC] transition-colors hover:border-[#F5C542] focus:border-[#F5C542] focus:outline-none"
              >
                <option value="newest">Terbaru (Tanggal Tayang)</option>
                <option value="oldest">Terlama (Tanggal Tayang)</option>
                <option value="views_desc">Tayangan Terbanyak</option>
                <option value="views_asc">Tayangan Paling Sedikit</option>
              </select>
            </div>
          </div>

          {paginatedVideos.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {paginatedVideos.map((video) => {
                const isActive = video.id === activeVideo.id;
                const isShort = video.format === 'short';
                const dateLabel = getVideoDateLabel(
                  video.publishedAt,
                  video.publishedLabel
                );
                const viewLabel = getVideoViewLabel(
                  video.viewCount,
                  video.viewLabel
                );
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => {
                      onSelectVideo(video.id);
                      document
                        .getElementById('video')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className={`group flex flex-col overflow-hidden rounded-lg border text-left transition-colors ${
                      isActive
                        ? 'border-[#8C2323] bg-[#1E1C1A]'
                        : 'border-[#2E2B28] bg-[#1A1816] hover:border-[#57534E]'
                    }`}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#272421] ${
                        isShort ? 'aspect-[4/5]' : 'aspect-video'
                      }`}
                    >
                      <VideoThumbnail video={video} isShort={isShort} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      {isShort && (
                        <span className="absolute top-2.5 right-2.5 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#F5C542]">
                          SHORT
                        </span>
                      )}
                      <span className="absolute bottom-2.5 left-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/75 text-white transition-transform duration-150 group-hover:scale-105">
                        <Play className="h-3 w-3 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-3.5">
                      <p className="flex items-center gap-1.5 text-[11px] text-[#A8A29E] truncate">
                        {!isActive && isVideoUnseen(video.id) && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#F5C542] shrink-0"
                            aria-label="Belum dilihat"
                          />
                        )}
                        <span className="truncate">{video.category}</span>
                      </p>
                      <h4 className="mt-1.5 font-serif text-sm font-medium leading-snug text-[#F5F2EC] line-clamp-2">
                        {video.title}
                      </h4>
                      {(dateLabel || viewLabel) && (
                        <div className="mt-auto pt-2.5 flex flex-col gap-1 text-[11px] text-[#A8A29E] tabular-nums border-t border-[#2E2B28]/80">
                          {dateLabel && (
                            <span className="inline-flex items-center gap-1.5 truncate">
                              <Calendar className="h-3 w-3 text-[#78716C] shrink-0" aria-hidden="true" />
                              <span className="truncate">{dateLabel}</span>
                            </span>
                          )}
                          {viewLabel && (
                            <span className="inline-flex items-center gap-1.5 truncate">
                              <Eye className="h-3 w-3 text-[#78716C] shrink-0" aria-hidden="true" />
                              <span className="truncate">{viewLabel}</span>
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 rounded-lg border border-dashed border-[#3B3632] bg-[#1A1816] px-6 py-12 text-center">
              <p className="font-serif text-lg text-[#F5F2EC]">
                Tidak ada {selectedFormat === 'long' ? 'video panjang' : 'Shorts'} di kategori ini
              </p>
              <button
                type="button"
                onClick={() => handleCategoryChange('Semua')}
                className="mt-4 inline-flex min-h-[36px] items-center rounded-md border border-[#3B3632] bg-[#1E1C1A] px-4 py-1.5 text-xs font-medium text-[#F5F2EC] hover:border-[#F5C542]"
              >
                Tampilkan Semua Kategori
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Navigasi halaman arsip playlist Brain Hacker"
              className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#2E2B28] pt-6"
            >
              <button
                type="button"
                onClick={() => handlePageChange(safePage - 1)}
                disabled={safePage === 1}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#3B3632] bg-[#1E1C1A] px-3.5 py-2 text-xs font-medium text-[#F5F2EC] transition-colors hover:border-[#F5C542] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#3B3632]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Sebelumnya
              </button>

              <div className="flex flex-wrap items-center gap-1.5">
                {pageNumbers.map((item, idx) =>
                  item === 'ellipsis' ? (
                    <span
                      key={`ellipsis-${idx}`}
                      className="px-2 text-xs text-[#78716C]"
                      aria-hidden="true"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handlePageChange(item)}
                      aria-label={`Halaman ${item}`}
                      aria-current={safePage === item ? 'page' : undefined}
                      className={`inline-flex h-9 min-w-[36px] items-center justify-center rounded-md px-2.5 font-mono text-xs font-medium tabular-nums transition-colors ${
                        safePage === item
                          ? 'bg-[#F5C542] text-[#0B192C] font-semibold'
                          : 'border border-[#3B3632] bg-[#1A1816] text-[#D6CEBE] hover:border-[#F5C542] hover:text-white'
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                onClick={() => handlePageChange(safePage + 1)}
                disabled={safePage === totalPages}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#3B3632] bg-[#1E1C1A] px-3.5 py-2 text-xs font-medium text-[#F5F2EC] transition-colors hover:border-[#F5C542] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#3B3632]"
              >
                Berikutnya
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
