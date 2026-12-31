const DATE_FORMATTER = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

export function formatUploadDate(rawDate?: string): string {
  if (!rawDate) return '';
  const trimmed = rawDate.trim();
  if (!trimmed) return '';

  // Avoid timezone shifts for date-only strings (YYYY-MM-DD).
  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(trimmed)
    ? `${trimmed}T12:00:00Z`
    : trimmed;

  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) return '';
  return DATE_FORMATTER.format(parsed);
}

export function formatViewCount(views?: number): string {
  if (typeof views !== 'number' || !Number.isFinite(views) || views < 0) {
    return '';
  }
  return `${Math.round(views).toLocaleString('id-ID')} tayangan`;
}

export function getVideoDateLabel(
  publishedAt?: string,
  publishedLabel?: string
): string {
  return formatUploadDate(publishedAt) || publishedLabel?.trim() || '';
}

export function getVideoViewLabel(
  viewCount?: number,
  viewLabel?: string
): string {
  return formatViewCount(viewCount) || viewLabel?.trim() || '';
}

export function parseViewCountNumber(
  viewCount?: number,
  viewLabel?: string
): number {
  if (typeof viewCount === 'number' && Number.isFinite(viewCount) && viewCount >= 0) {
    return viewCount;
  }
  if (!viewLabel) return 0;

  const cleaned = viewLabel
    .toLowerCase()
    .replace(/\u00a0/g, ' ')
    .replace(/tayangan|x ditonton|views/gi, '')
    .trim();

  if (!cleaned) return 0;

  const match = cleaned.match(/([\d.,]+)\s*(rb|jt|k|m)?/i);
  if (!match) return 0;

  const rawNum = match[1];
  const suffix = (match[2] ?? '').toLowerCase();

  let value = 0;
  if (suffix === 'rb' || suffix === 'k') {
    value = parseFloat(rawNum.replace(/\./g, '').replace(',', '.')) * 1_000;
  } else if (suffix === 'jt' || suffix === 'm') {
    value = parseFloat(rawNum.replace(/\./g, '').replace(',', '.')) * 1_000_000;
  } else {
    value = Number(rawNum.replace(/[^\d]/g, ''));
  }

  return Number.isFinite(value) ? Math.round(value) : 0;
}

const UNIT_MS: Record<string, number> = {
  detik: 1000,
  menit: 60 * 1000,
  jam: 60 * 60 * 1000,
  hari: 24 * 60 * 60 * 1000,
  minggu: 7 * 24 * 60 * 60 * 1000,
  bulan: 30 * 24 * 60 * 60 * 1000,
  tahun: 365 * 24 * 60 * 60 * 1000,
};

export function parseUploadTimestamp(
  publishedAt?: string,
  publishedLabel?: string
): number {
  if (publishedAt) {
    const trimmed = publishedAt.trim();
    const normalized = /^\d{4}-\d{2}-\d{2}$/.test(trimmed)
      ? `${trimmed}T12:00:00Z`
      : trimmed;
    const parsed = new Date(normalized);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.getTime();
    }
  }

  if (publishedLabel) {
    const lower = publishedLabel.toLowerCase();
    if (lower.includes('baru saja') || lower.includes('hari ini')) {
      return Date.now();
    }
    const rel = lower.match(/(\d+)\s*(detik|menit|jam|hari|minggu|bulan|tahun)/);
    if (rel) {
      const amount = Number(rel[1]);
      const unitMs = UNIT_MS[rel[2]] ?? 0;
      if (Number.isFinite(amount) && unitMs > 0) {
        return Date.now() - amount * unitMs;
      }
    }
  }

  return 0;
}
