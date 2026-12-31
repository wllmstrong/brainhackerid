import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/content';

const NAV_LINKS = [
  { href: '#profil', label: 'Profil' },
  { href: '#portofolio', label: 'Portofolio' },
  { href: '#video', label: 'Video' },
  { href: '#artikel', label: 'Artikel' },
  { href: '#kontak', label: 'Kontak' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E3554] bg-[#0B192C]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Full uncropped brand logo + wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 font-serif text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C542]"
        >
          <img
            src={PROFILE.logo}
            alt="Logo The Consumer Brain Hacker — Practical Neuromarketing"
            referrerPolicy="no-referrer"
            className="h-14 w-auto shrink-0 object-contain"
          />
          <span>{PROFILE.brand}</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#CBD5E1]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-8 hover:decoration-[#F5C542] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C542]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontak"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#F5C542] px-4 py-2 text-xs font-semibold text-[#0B192C] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5B430] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
          >
            Konsultasi
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#243E63] text-white md:hidden hover:bg-[#152A47] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C542]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#1E3554] bg-[#0B192C] px-6 py-4 md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-[#E2E8F0] border-b border-[#1E3554]/80 last:border-b-0 hover:text-[#F5C542]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#F5C542] px-4 py-2.5 text-sm font-semibold text-[#0B192C] hover:bg-[#E5B430]"
            >
              Konsultasi
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
