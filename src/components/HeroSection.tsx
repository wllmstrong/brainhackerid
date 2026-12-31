import { useState } from 'react';
import { ArrowDownRight, Play } from 'lucide-react';
import { KEY_CREDENTIALS, PROFILE } from '../data/content';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-[#1E3554] bg-[#0E2038] text-white">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-12 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left editorial column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-[#CBD5E1] tracking-[0.01em]">
              {PROFILE.name}
              <span className="mx-2 text-[#47668F]" aria-hidden="true">
                ·
              </span>
              {PROFILE.role}
            </p>

            <h1 className="mt-5 font-serif text-[clamp(2.35rem,4.4vw,3.9rem)] font-medium leading-[1.08] tracking-[-0.02em] text-white">
              Membedah{' '}
              <span className="text-[#F5C542]">perilaku konsumen</span>,
              merancang{' '}
              <span className="text-[#F5C542]">pertumbuhan bisnis</span>.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-[17px]">
              {PROFILE.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#video"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-md bg-[#F5C542] px-6 py-3 text-sm font-semibold text-[#0B192C] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5B430] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Tonton Video Strategi
              </a>
              <a
                href="#artikel"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-white underline decoration-[#64748B] underline-offset-8 whitespace-nowrap shrink-0 transition-colors duration-150 hover:decoration-[#F5C542] hover:text-[#F5C542]"
              >
                Baca &amp; Unduh Artikel PDF
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right portrait frame */}
          <div className="lg:col-span-5">
            <figure className="flex h-full flex-col">
              <div className="relative flex-1 overflow-hidden rounded-lg border border-[#243E63] bg-[#0B192C] aspect-[4/5] lg:aspect-auto lg:min-h-[460px]">
                {!imgError ? (
                  <img
                    src={PROFILE.portrait}
                    alt="Potret profesional Hengky Njoto Widjaja, S.E., M.M."
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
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
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs text-[#CBD5E1]">
                <span>{PROFILE.shortName}</span>
                <span>{PROFILE.city}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width 4-column credential strip below hero split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#1E3554] pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {KEY_CREDENTIALS.map((item) => (
            <div key={item.value}>
              <p className="font-serif text-xl font-medium text-[#F5C542] tabular-nums">
                {item.value}
              </p>
              <p className="mt-1.5 text-sm leading-snug text-[#CBD5E1]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
