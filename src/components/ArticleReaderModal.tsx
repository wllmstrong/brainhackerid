import { useEffect } from 'react';
import { Download, ExternalLink, Play, X } from 'lucide-react';
import { ArticleItem } from '../data/articles';
import { PROFILE } from '../data/content';

interface ArticleReaderModalProps {
  article: ArticleItem;
  onClose: () => void;
  onWatchVideo: (videoId: string) => void;
}

export function ArticleReaderModal({
  article,
  onClose,
  onWatchVideo,
}: ArticleReaderModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleWatchRelated = () => {
    if (!article.relatedVideoId) return;
    onClose();
    onWatchVideo(article.relatedVideoId);
    document
      .getElementById('video')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const previewUrl = `https://drive.google.com/file/d/${encodeURIComponent(
    article.driveFileId
  )}/preview`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-modal-title"
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#1E3554] bg-[#F8F6F1] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2DDD3] bg-white px-5 py-4 sm:px-7">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-[#78716C]">
              <span className="font-mono text-[#8C2323] tabular-nums">
                {article.index}
              </span>
              <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                ·
              </span>
              <span>{article.category}</span>
              <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                ·
              </span>
              <span>{PROFILE.shortName}</span>
            </p>
            <h2
              id="reader-modal-title"
              className="mt-1 font-serif text-xl font-medium leading-snug text-[#1C1917] sm:text-2xl truncate"
            >
              {article.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau PDF"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2DDD3] bg-white text-[#1C1917] hover:bg-[#F0ECE3] transition-colors shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Action bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DDD3] bg-[#F8F6F1] px-5 py-3 sm:px-7">
          <p className="text-xs text-[#57534E] max-w-xl line-clamp-1">
            Pratinjau dokumen PDF — bebas dibaca dan diunduh tanpa perlu masuk akun.
          </p>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {article.relatedVideoId && (
              <button
                type="button"
                onClick={handleWatchRelated}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#D6CEBE] bg-white px-3 py-1.5 text-xs font-medium text-[#1C1917] whitespace-nowrap shrink-0 hover:border-[#1C1917]"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Video Terkait
              </button>
            )}
            <a
              href={article.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#D6CEBE] bg-white px-3 py-1.5 text-xs font-medium text-[#1C1917] whitespace-nowrap shrink-0 hover:border-[#1C1917]"
            >
              Buka di Drive
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={article.bitlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[#8C2323] px-4 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#6F1A1A]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Unduh PDF Asli
            </a>
          </div>
        </div>

        {/* Embedded Google Drive PDF preview */}
        <div className="relative flex-1 bg-[#EAE4D9]">
          <iframe
            src={previewUrl}
            title={`Pratinjau ${article.title}`}
            allow="autoplay"
            className="h-full w-full border-0 bg-white"
          />
        </div>
      </div>
    </div>
  );
}
