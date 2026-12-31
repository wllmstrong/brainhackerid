import { PROFILE } from '../data/content';

export function Footer() {
  return (
    <footer className="border-t border-[#1E3554] bg-[#0B192C] text-white">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <img
              src={PROFILE.logo}
              alt="Logo The Consumer Brain Hacker — Practical Neuromarketing"
              referrerPolicy="no-referrer"
              className="h-16 w-auto shrink-0 object-contain"
            />
            <div>
              <p className="font-serif text-lg font-semibold text-white">
                {PROFILE.brand}
              </p>
              <p className="mt-1 text-xs text-[#CBD5E1]">
                {PROFILE.name} · {PROFILE.city}
              </p>
            </div>
          </div>

          <nav
            aria-label="Tautan footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#CBD5E1]"
          >
            <a href="#profil" className="hover:text-[#F5C542] transition-colors">
              Profil
            </a>
            <a href="#portofolio" className="hover:text-[#F5C542] transition-colors">
              Portofolio
            </a>
            <a href="#video" className="hover:text-[#F5C542] transition-colors">
              Video
            </a>
            <a href="#artikel" className="hover:text-[#F5C542] transition-colors">
              Artikel
            </a>
            <a
              href={PROFILE.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5C542] transition-colors"
            >
              YouTube
            </a>
            <a
              href={PROFILE.driveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5C542] transition-colors"
            >
              Google Drive
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-[#1E3554] pt-6 text-xs text-[#94A3B8]">
          © 2026 {PROFILE.name}. Seluruh hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}
