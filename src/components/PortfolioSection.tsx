import { useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import {
  CASE_STUDIES,
  CaseStudyItem,
  PortfolioSector,
} from '../data/content';

const SECTORS: PortfolioSector[] = [
  'Semua',
  'Kesehatan',
  'FMCG & Ritel',
  'Brand & Jasa',
  'Bisnis Keluarga',
];

interface PortfolioSectionProps {
  onWatchVideo: (videoId: string) => void;
}

export function PortfolioSection({ onWatchVideo }: PortfolioSectionProps) {
  const [selectedSector, setSelectedSector] =
    useState<PortfolioSector>('Semua');
  const [activeCase, setActiveCase] = useState<CaseStudyItem | null>(null);

  const visibleCases =
    selectedSector === 'Semua'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.sector === selectedSector);

  const handleWatchRelated = (videoId: string) => {
    setActiveCase(null);
    onWatchVideo(videoId);
    const el = document.getElementById('video');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="portofolio" className="border-b border-[#E2DDD3] bg-[#F8F6F1]">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wider text-[#8C2323]">
              Portofolio Bisnis &amp; Bedah Kasus
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1C1917] lg:text-[2.25rem]">
              Analisis strategis lintas sektor industri.
            </h2>
          </div>

          {/* Interactive sector filter tabs */}
          <div
            role="tablist"
            aria-label="Filter sektor portofolio"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EDE8DE] p-1"
          >
            {SECTORS.map((sector) => {
              const active = selectedSector === sector;
              return (
                <button
                  key={sector}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedSector(sector)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#8C2323] ${
                    active
                      ? 'bg-white text-[#1C1917] shadow-sm'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {sector}
                </button>
              );
            })}
          </div>
        </div>

        {/* Monograph plates grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCases.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveCase(item)}
              className="group flex flex-col justify-between rounded-lg border border-[#E2DDD3] bg-white p-6 text-left transition-colors duration-150 hover:border-[#1C1917] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2323]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#78716C]">
                  <span>
                    <span className="font-mono tabular-nums text-[#8C2323]">
                      {item.index}
                    </span>
                    <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                      /
                    </span>
                    <span>{item.sector}</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#A8A29E] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1C1917]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-5 font-serif text-xl font-medium leading-snug text-[#1C1917]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                  {item.subtitle}
                </p>
              </div>

              <div className="mt-8 border-t border-[#EFEBE3] pt-4">
                <p className="text-xs leading-relaxed text-[#57534E] line-clamp-2">
                  {item.insight}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C2323]">
                  Baca ringkasan studi
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {activeCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setActiveCase(null)}
        >
          <div
            className="w-full max-w-2xl overflow-y-auto max-h-[90vh] rounded-xl border border-[#E2DDD3] bg-[#F8F6F1] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="text-xs text-[#78716C]">
                <span className="font-mono text-[#8C2323] tabular-nums">
                  {activeCase.index}
                </span>
                <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                  ·
                </span>
                <span>{activeCase.sector}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveCase(null)}
                aria-label="Tutup detail studi kasus"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E2DDD3] bg-white text-[#1C1917] hover:bg-[#F0ECE3] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3
              id="case-modal-title"
              className="mt-4 font-serif text-2xl font-medium leading-tight text-[#1C1917] sm:text-3xl"
            >
              {activeCase.title}
            </h3>
            <p className="mt-2 text-sm text-[#57534E]">{activeCase.subtitle}</p>

            <dl className="mt-7 divide-y divide-[#E2DDD3] border-y border-[#E2DDD3]">
              <div className="py-4">
                <dt className="text-xs font-semibold text-[#78716C]">
                  Tantangan Bisnis
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#1C1917]">
                  {activeCase.challenge}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-semibold text-[#78716C]">
                  Kerangka Analisis
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#1C1917]">
                  {activeCase.approach}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-semibold text-[#8C2323]">
                  Temuan Utama
                </dt>
                <dd className="mt-1.5 font-serif text-lg italic leading-relaxed text-[#1C1917]">
                  “{activeCase.insight}”
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => handleWatchRelated(activeCase.relatedVideoId)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#8C2323] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6F1A1A] transition-colors"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Tonton Pembahasan Video
              </button>
              <button
                type="button"
                onClick={() => setActiveCase(null)}
                className="text-sm font-medium text-[#57534E] hover:text-[#1C1917]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
