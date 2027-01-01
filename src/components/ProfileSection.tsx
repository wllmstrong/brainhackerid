import { METHODOLOGY_STEPS, PROFILE } from '../data/content';

export function ProfileSection() {
  return (
    <section id="profil" className="border-b border-[#E2DDD3] bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column header */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wider text-[#8C2323]">
              Profil Profesional
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1C1917] lg:text-[2.25rem]">
              Menjembatani psikologi manusia dan disiplin bisnis.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#78716C]">
              {PROFILE.city}
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              {PROFILE.youtubeChannelName}
            </p>
          </div>

          {/* Right column editorial biography */}
          <div className="lg:col-span-8">
            <div className="max-w-2xl space-y-5 text-[16px] leading-[1.78] text-[#44403C]">
              {PROFILE.bioParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-[0.82] first-letter:text-[#8C2323]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote className="mt-10 max-w-2xl border-y border-[#E2DDD3] py-7">
              <p className="font-serif text-xl italic leading-relaxed text-[#1C1917] sm:text-2xl">
                “{PROFILE.quote}”
              </p>
              <footer className="mt-3 text-sm text-[#78716C]">
                — {PROFILE.shortName}, {PROFILE.youtubeChannelName}
              </footer>
            </blockquote>
          </div>
        </div>

        {/* 3-column numbered methodology */}
        <div className="mt-16 border-t border-[#E2DDD3] pt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <p className="text-xs font-medium tracking-wider text-[#78716C]">
              Pendekatan In-House Training &amp; Konsultasi
            </p>
            <a
              href="#kontak"
              className="text-xs font-semibold text-[#8C2323] underline decoration-[#8C2323]/40 underline-offset-4 transition-colors hover:text-[#6F1A1A] hover:decoration-[#6F1A1A]"
            >
              Ajukan Program In-House Training &rarr;
            </a>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {METHODOLOGY_STEPS.map((step) => (
              <div
                key={step.index}
                className="flex flex-col border-t border-[#E2DDD3] pt-6 md:border-t-0 md:border-r md:pr-8 md:pt-0 md:last:border-r-0 md:last:pr-0"
              >
                <span className="font-mono text-sm font-medium text-[#8C2323] tabular-nums">
                  {step.index}
                </span>
                <h3 className="mt-3 font-serif text-xl font-medium text-[#1C1917]">
                  {step.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#57534E]">
                  {step.summary}
                </p>
                <p className="mt-5 text-xs font-medium text-[#78716C]">
                  Luaran: {step.deliverable}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
