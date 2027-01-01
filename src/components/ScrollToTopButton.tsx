import { useEffect, useState } from 'react';
import { ChevronDown, ChevronsUp, ChevronUp } from 'lucide-react';

interface PageSection {
  id: string;
  label: string;
}

const PAGE_SECTIONS: PageSection[] = [
  { id: 'top', label: 'Beranda' },
  { id: 'profil', label: 'Profil' },
  { id: 'portofolio', label: 'Portofolio' },
  { id: 'video', label: 'Video' },
  { id: 'artikel', label: 'Artikel PDF' },
  { id: 'kontak', label: 'Kontak' },
];

const HEADER_OFFSET = 76;
const ACTIVE_THRESHOLD = 140;

function scrollToSection(id: string) {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

  if (id === 'top') {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const el = document.getElementById(id);
  if (!el) return;
  const targetTop = Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - (HEADER_OFFSET - 12)
  );
  window.scrollTo({ top: targetTop, behavior });
}

export function ScrollToTopButton() {
  const [showTop, setShowTop] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updatePosition = () => {
      const scrollY = window.scrollY;
      setShowTop(scrollY > 220);

      // Compute current section index dynamically so height changes (pagination/images) stay accurate.
      const referenceLine = scrollY + HEADER_OFFSET + ACTIVE_THRESHOLD;
      let currentIdx = 0;

      for (let i = 0; i < PAGE_SECTIONS.length; i += 1) {
        const el = document.getElementById(PAGE_SECTIONS[i].id);
        if (!el) continue;
        const sectionTop = el.getBoundingClientRect().top + scrollY;
        if (sectionTop <= referenceLine) {
          currentIdx = i;
        }
      }

      // Near bottom of page, ensure the last section is considered active.
      const atBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        currentIdx = PAGE_SECTIONS.length - 1;
      }

      setActiveIndex(currentIdx);
    };

    updatePosition();
    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition, { passive: true });
    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, []);

  const prevSection = activeIndex > 0 ? PAGE_SECTIONS[activeIndex - 1] : null;
  const currentSection = PAGE_SECTIONS[activeIndex];
  const nextSection =
    activeIndex < PAGE_SECTIONS.length - 1
      ? PAGE_SECTIONS[activeIndex + 1]
      : null;

  return (
    <nav
      aria-label="Navigasi cepat antar bagian"
      className="fixed bottom-5 right-5 z-30 flex flex-col overflow-hidden rounded-xl border border-[#243E63] bg-[#0B192C]/92 text-white shadow-xl backdrop-blur-md divide-y divide-[#1E3554]/80"
    >
      {showTop && (
        <button
          type="button"
          onClick={() => scrollToSection('top')}
          aria-label="Kembali ke paling atas"
          title="Kembali ke paling atas"
          className="group flex min-h-[38px] items-center justify-between gap-2.5 px-3 py-2 text-left text-[11px] font-semibold text-[#F5C542] transition-colors hover:bg-[#152A47] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F5C542]"
        >
          <span className="max-w-[116px] truncate">Paling Atas</span>
          <ChevronsUp
            className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      )}

      {prevSection && (
        <button
          type="button"
          onClick={() => scrollToSection(prevSection.id)}
          aria-label={`Bagian sebelumnya: ${prevSection.label}`}
          title={`Ke atas: ${prevSection.label}`}
          className="group flex min-h-[38px] items-center justify-between gap-2.5 px-3 py-2 text-left text-[11px] font-medium text-[#E2E8F0] transition-colors hover:bg-[#152A47] hover:text-white focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F5C542]"
        >
          <span className="max-w-[116px] truncate">{prevSection.label}</span>
          <ChevronUp
            className="h-4 w-4 shrink-0 text-[#94A3B8] transition-all duration-150 group-hover:-translate-y-0.5 group-hover:text-[#F5C542]"
            aria-hidden="true"
          />
        </button>
      )}

      {currentSection && (
        <button
          type="button"
          onClick={() => scrollToSection(currentSection.id)}
          aria-label={`Bagian saat ini: ${currentSection.label}. Klik untuk ke awal bagian`}
          aria-current="location"
          title={`Ke awal bagian: ${currentSection.label}`}
          className="group flex min-h-[38px] items-center justify-between gap-2.5 bg-[#152A47]/80 px-3 py-2 text-left text-[11px] font-semibold text-white transition-colors hover:bg-[#1A3559] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F5C542]"
        >
          <span className="max-w-[116px] truncate">{currentSection.label}</span>
          <span
            className="mx-0.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#F5C542] ring-2 ring-[#F5C542]/30 transition-transform duration-150 group-hover:scale-110"
            aria-hidden="true"
          />
        </button>
      )}

      {nextSection && (
        <button
          type="button"
          onClick={() => scrollToSection(nextSection.id)}
          aria-label={`Bagian berikutnya: ${nextSection.label}`}
          title={`Ke bawah: ${nextSection.label}`}
          className="group flex min-h-[38px] items-center justify-between gap-2.5 px-3 py-2 text-left text-[11px] font-medium text-[#E2E8F0] transition-colors hover:bg-[#152A47] hover:text-white focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F5C542]"
        >
          <span className="max-w-[116px] truncate">{nextSection.label}</span>
          <ChevronDown
            className="h-4 w-4 shrink-0 text-[#94A3B8] transition-all duration-150 group-hover:translate-y-0.5 group-hover:text-[#F5C542]"
            aria-hidden="true"
          />
        </button>
      )}
    </nav>
  );
}
