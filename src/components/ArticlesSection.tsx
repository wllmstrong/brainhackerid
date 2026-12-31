import { useMemo, useState } from 'react';
import {
  BookOpen,
  Download,
  ExternalLink,
  LayoutGrid,
  List,
  Search,
} from 'lucide-react';
import {
  ArticleCategory,
  ArticleItem,
  ARTICLES,
} from '../data/articles';
import { PROFILE } from '../data/content';
import { ArticleReaderModal } from './ArticleReaderModal';

const CATEGORIES: ArticleCategory[] = [
  'Semua',
  'Perilaku Konsumen',
  'Bedah Bisnis',
  'Industri Kesehatan',
  'Strategi Harga',
  'Tata Kelola',
];

const COVER_TONE_CLASSES: Record<ArticleItem['coverTone'], string> = {
  navy: 'bg-gradient-to-br from-[#0E2038] to-[#1A3559] text-white',
  crimson: 'bg-gradient-to-br from-[#5A1818] to-[#8C2323] text-white',
  charcoal: 'bg-gradient-to-br from-[#1C1917] to-[#342F2B] text-white',
  slate: 'bg-gradient-to-br from-[#23303E] to-[#384C60] text-white',
};

interface ArticlesSectionProps {
  onWatchVideo: (videoId: string) => void;
}

function ArticleCover({ article }: { article: ArticleItem }) {
  const [failed, setFailed] = useState(false);

  if (article.thumbnail && !failed) {
    return (
      <img
        src={article.thumbnail}
        alt={article.thumbnailAlt || article.title}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col justify-between p-5 sm:p-6 ${COVER_TONE_CLASSES[article.coverTone]}`}
    >
      <div className="flex items-center justify-between text-[11px] tracking-wider text-white/75">
        <span className="font-mono tabular-nums">EDISI {article.index}</span>
        <span>{PROFILE.brand}</span>
      </div>

      <div className="my-auto py-3">
        <p className="text-[11px] font-medium text-[#F5C542]">
          {article.category}
        </p>
        <p className="mt-1.5 font-serif text-lg font-medium leading-snug text-white line-clamp-3 sm:text-[1.2rem]">
          {article.title}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-white/20 pt-2.5 text-[11px] text-white/80">
        <span>{PROFILE.shortName}</span>
        <span className="font-mono">PDF</span>
      </div>
    </div>
  );
}

export function ArticlesSection({ onWatchVideo }: ArticlesSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ArticleCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ARTICLES.filter((item) => {
      if (selectedCategory !== 'Semua' && item.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const hay = `${item.title} ${item.excerpt} ${item.category} ${item.fileName}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  const showFeaturedLayout =
    viewMode === 'grid' &&
    selectedCategory === 'Semua' &&
    searchQuery.trim() === '' &&
    filteredArticles.length > 0;
  const featuredArticle = showFeaturedLayout ? filteredArticles[0] : null;
  const gridArticles = showFeaturedLayout
    ? filteredArticles.slice(1)
    : filteredArticles;

  return (
    <section id="artikel" className="border-b border-[#E2DDD3] bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        {/* Heading */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#8C2323]">
              Artikel &amp; E-Book PDF
              <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">{ARTICLES.length} Publikasi Asli</span>
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1C1917] lg:text-[2.25rem]">
              Unduh e-book &amp; artikel PDF langsung tanpa login.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Kumpulan e-book dan artikel pilihan seputar strategi bisnis,
              perilaku konsumen, serta studi kasus industri yang bebas dibaca
              dan diunduh oleh siapa saja dalam format PDF.
            </p>
          </div>

          <a
            href={PROFILE.driveFolderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#1C1917] underline decoration-[#C8C0B4] underline-offset-8 whitespace-nowrap shrink-0 hover:decoration-[#8C2323] hover:text-[#8C2323]"
          >
            Lihat Folder Drive
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Search, Filter & View Toolbar */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter kategori artikel"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F0ECE3] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 lg:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari judul e-book..."
                aria-label="Cari judul e-book"
                className="min-h-[40px] w-full rounded-md border border-[#E2DDD3] bg-[#F8F6F1] pl-9 pr-3 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#8C2323] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex items-center rounded-md border border-[#E2DDD3] bg-white p-0.5 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Tampilan kartu"
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex h-8 w-8 items-center justify-center rounded ${
                  viewMode === 'grid'
                    ? 'bg-[#1C1917] text-white'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="Tampilan daftar"
                aria-pressed={viewMode === 'list'}
                className={`inline-flex h-8 w-8 items-center justify-center rounded ${
                  viewMode === 'list'
                    ? 'bg-[#1C1917] text-white'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Featured Lead E-Book */}
        {featuredArticle && (
          <article className="group mt-10 grid grid-cols-1 overflow-hidden rounded-xl border border-[#E2DDD3] bg-[#F8F6F1] lg:grid-cols-12">
            <button
              type="button"
              onClick={() => setActiveArticle(featuredArticle)}
              className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE4D9] text-left lg:col-span-6 lg:aspect-auto lg:min-h-[340px]"
            >
              <ArticleCover article={featuredArticle} />
            </button>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div>
                <p className="text-xs text-[#78716C]">
                  <span className="font-semibold text-[#8C2323]">
                    E-Book Utama
                  </span>
                  <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                    ·
                  </span>
                  <span>{featuredArticle.category}</span>
                  <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">
                    Edisi {featuredArticle.index}
                  </span>
                </p>

                <button
                  type="button"
                  onClick={() => setActiveArticle(featuredArticle)}
                  className="mt-4 block text-left"
                >
                  <h3 className="font-serif text-2xl font-medium leading-tight text-[#1C1917] transition-colors group-hover:text-[#8C2323] sm:text-[1.9rem]">
                    {featuredArticle.title}
                  </h3>
                </button>

                <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E2DDD3] pt-5">
                <button
                  type="button"
                  onClick={() => setActiveArticle(featuredArticle)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#1C1917] px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#0E2038]"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Baca Pratinjau
                </button>
                <a
                  href={featuredArticle.bitlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#8C2323] px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#6F1A1A]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Unduh PDF Asli
                </a>
              </div>
            </div>
          </article>
        )}

        {/* Grid or List View */}
        {gridArticles.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {gridArticles.map((article) => (
                <article
                  key={article.id}
                  className="group flex flex-col overflow-hidden rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] transition-colors hover:border-[#1C1917] hover:bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE4D9] text-left"
                  >
                    <ArticleCover article={article} />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="text-xs text-[#78716C]">
                        <span className="font-mono text-[#8C2323] tabular-nums">
                          {article.index}
                        </span>
                        <span className="mx-1.5 text-[#D6CEBE]" aria-hidden="true">
                          ·
                        </span>
                        <span>{article.category}</span>
                      </p>

                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="mt-2.5 block text-left"
                      >
                        <h3 className="font-serif text-lg font-medium leading-snug text-[#1C1917] transition-colors group-hover:text-[#8C2323] line-clamp-2">
                          {article.title}
                        </h3>
                      </button>

                      <p className="mt-2 text-sm leading-relaxed text-[#57534E] line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-2 border-t border-[#E2DDD3] pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-md border border-[#D6CEBE] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1917] whitespace-nowrap transition-colors hover:border-[#1C1917]"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        Pratinjau
                      </button>
                      <a
                        href={article.bitlyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Unduh PDF ${article.title}`}
                        className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-md bg-[#8C2323] px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#6F1A1A]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Unduh PDF
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 overflow-x-auto rounded-lg border border-[#E2DDD3]">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2DDD3] bg-[#F8F6F1] text-xs font-semibold text-[#57534E]">
                    <th className="px-4 py-3 w-14">No</th>
                    <th className="px-4 py-3">Judul E-Book</th>
                    <th className="px-4 py-3">Kategori</th>
                    <th className="px-4 py-3 text-right">Akses PDF</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2DDD3] bg-white">
                  {gridArticles.map((article) => (
                    <tr
                      key={article.id}
                      className="transition-colors hover:bg-[#F8F6F1]"
                    >
                      <td className="px-4 py-3.5 font-mono text-xs text-[#8C2323] tabular-nums">
                        {article.index}
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-serif text-[15px] font-medium text-[#1C1917]">
                          {article.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#57534E] line-clamp-1">
                          {article.excerpt}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#57534E] whitespace-nowrap">
                        {article.category}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveArticle(article)}
                            className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[#D6CEBE] bg-white px-3 py-1 text-xs font-semibold text-[#1C1917] hover:border-[#1C1917]"
                          >
                            Pratinjau
                          </button>
                          <a
                            href={article.bitlyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[34px] items-center gap-1 rounded-md bg-[#8C2323] px-3 py-1 text-xs font-semibold text-white hover:bg-[#6F1A1A]"
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            Unduh PDF
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : !featuredArticle ? (
          <div className="mt-10 rounded-xl border border-dashed border-[#D6CEBE] bg-[#F8F6F1] px-6 py-16 text-center">
            <h3 className="font-serif text-xl font-medium text-[#1C1917]">
              Tidak ada e-book yang sesuai
            </h3>
            <p className="mt-2 text-sm text-[#57534E]">
              Coba kata kunci lain atau tampilkan semua kategori publikasi.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-[38px] items-center rounded-md border border-[#D6CEBE] bg-white px-4 py-1.5 text-xs font-semibold text-[#1C1917] hover:border-[#1C1917]"
            >
              Reset Filter
            </button>
          </div>
        ) : null}
      </div>

      {/* Real Google Drive PDF Preview Modal */}
      {activeArticle && (
        <ArticleReaderModal
          article={activeArticle}
          onClose={() => setActiveArticle(null)}
          onWatchVideo={onWatchVideo}
        />
      )}
    </section>
  );
}
