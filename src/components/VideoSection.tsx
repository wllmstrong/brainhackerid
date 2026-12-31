import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import {
  PROFILE,
  VideoCategory,
  YOUTUBE_VIDEOS,
  YouTubeVideoItem,
} from '../data/content';

const VIDEO_CATEGORIES: VideoCategory[] = [
  'Semua',
  'Perilaku Konsumen',
  'Bedah Bisnis',
  'Industri Kesehatan',
  'FMCG & Skala',
];

interface VideoSectionProps {
  activeVideoId: string;
  onSelectVideo: (videoId: string) => void;
}

function VideoThumbnail({ video }: { video: YouTubeVideoItem }) {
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
      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
    />
  );
}

export function VideoSection({
  activeVideoId,
  onSelectVideo,
}: VideoSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<VideoCategory>('Semua');

  const activeVideo =
    YOUTUBE_VIDEOS.find((v) => v.id === activeVideoId) ?? YOUTUBE_VIDEOS[0];

  const filteredVideos =
    selectedCategory === 'Semua'
      ? YOUTUBE_VIDEOS
      : YOUTUBE_VIDEOS.filter((v) => v.category === selectedCategory);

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
              Kanal YouTube Resmi
              <span className="mx-2 text-[#57534E]" aria-hidden="true">
                ·
              </span>
              {PROFILE.youtubeHandle}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#F5F2EC] lg:text-[2.25rem]">
              {PROFILE.youtubeChannelName}
            </h2>
          </div>

          <a
            href={PROFILE.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#3B3632] bg-[#1E1C1A] px-4 py-2 text-xs font-semibold text-[#F5F2EC] whitespace-nowrap shrink-0 transition-colors hover:border-[#F5F2EC]/60 hover:bg-[#272421]"
          >
            Kunjungi Kanal YouTube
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
                  {activeVideo.series}
                  <span className="mx-2 text-[#57534E]" aria-hidden="true">
                    ·
                  </span>
                  {activeVideo.category}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#F5F2EC]">
                  {activeVideo.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C7C1B8]">
                  {activeVideo.summary}
                </p>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#E0A3A3] underline underline-offset-4 whitespace-nowrap shrink-0 hover:text-white"
              >
                Buka di YouTube
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right side curated queue */}
          <div className="flex flex-col lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[#2E2B28] pb-3">
              <span className="text-xs font-semibold text-[#D6CEBE]">
                Daftar Putar Pilihan
              </span>
              <span className="font-mono text-xs text-[#A8A29E] tabular-nums">
                {YOUTUBE_VIDEOS.length} video
              </span>
            </div>

            <div className="mt-3 flex flex-col divide-y divide-[#2E2B28] overflow-y-auto max-h-[430px] pr-1">
              {YOUTUBE_VIDEOS.map((video, idx) => {
                const isActive = video.id === activeVideo.id;
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => onSelectVideo(video.id)}
                    className={`group flex w-full items-start gap-3 py-3 text-left transition-colors ${
                      isActive ? 'bg-[#1E1C1A] px-2.5 rounded-md' : 'hover:bg-[#1E1C1A]/60 px-2 rounded-md'
                    }`}
                  >
                    <span className="mt-0.5 font-mono text-xs text-[#78716C] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm font-medium leading-snug line-clamp-2 ${
                          isActive ? 'text-white' : 'text-[#D6CEBE] group-hover:text-white'
                        }`}
                      >
                        {video.title}
                      </p>
                      <p className="mt-1 text-xs text-[#A8A29E]">
                        {isActive ? 'Sedang diputar' : video.category}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category Filter + Full Thumbnail Grid */}
        <div className="mt-16 border-t border-[#2E2B28] pt-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-serif text-xl font-medium text-[#F5F2EC]">
              Arsip Episode YouTube
            </h3>
            <div
              role="tablist"
              aria-label="Filter kategori video"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-[#1E1C1A] p-1"
            >
              {VIDEO_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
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
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVideos.map((video) => {
              const isActive = video.id === activeVideo.id;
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
                  <div className="relative aspect-video w-full overflow-hidden bg-[#272421]">
                    <VideoThumbnail video={video} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-white transition-transform duration-150 group-hover:scale-105">
                      <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-xs text-[#A8A29E]">
                      {video.series}
                      <span className="mx-1.5 text-[#57534E]" aria-hidden="true">
                        ·
                      </span>
                      {video.category}
                    </p>
                    <h4 className="mt-2 font-serif text-base font-medium leading-snug text-[#F5F2EC] line-clamp-2">
                      {video.title}
                    </h4>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
