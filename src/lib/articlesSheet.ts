import { ArticleCategory, ArticleItem } from '../data/articles';

const VALID_CATEGORIES = new Set<Exclude<ArticleCategory, 'Semua'>>([
  'Perilaku Konsumen',
  'Bedah Bisnis',
  'Industri Kesehatan',
  'Strategi Harga',
  'Tata Kelola',
]);

const COVER_TONES: ArticleItem['coverTone'][] = [
  'navy',
  'crimson',
  'charcoal',
  'slate',
];

function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i += 1) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell.trim());
      cell = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  row.push(cell.trim());
  if (row.some(Boolean)) rows.push(row);
  return rows;
}

function normalizeHeader(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function extractDriveFileId(urlOrId: string): string {
  const trimmed = urlOrId.trim();
  const fileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]{10,})/);
  if (fileMatch) return fileMatch[1];
  const queryMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
  if (queryMatch) return queryMatch[1];
  if (/^[a-zA-Z0-9_-]{10,}$/.test(trimmed)) return trimmed;
  return '';
}

function extractYouTubeId(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) return watchMatch[1];
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) return shortMatch[1];
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  return undefined;
}

function pickField(
  record: Record<string, string>,
  aliases: string[]
): string {
  for (const alias of aliases) {
    const value = record[alias];
    if (value && value.trim()) return value.trim();
  }
  return '';
}

function normalizeCategory(raw: string): Exclude<ArticleCategory, 'Semua'> {
  const clean = raw.trim();
  if (VALID_CATEGORIES.has(clean as Exclude<ArticleCategory, 'Semua'>)) {
    return clean as Exclude<ArticleCategory, 'Semua'>;
  }
  const lower = clean.toLowerCase();
  if (lower.includes('kesehatan') || lower.includes('rumah sakit') || lower.includes('klinik')) {
    return 'Industri Kesehatan';
  }
  if (lower.includes('harga') || lower.includes('pricing')) {
    return 'Strategi Harga';
  }
  if (lower.includes('keluarga') || lower.includes('waralaba') || lower.includes('tata kelola')) {
    return 'Tata Kelola';
  }
  if (lower.includes('bedah') || lower.includes('fmcg') || lower.includes('bisnis')) {
    return 'Bedah Bisnis';
  }
  return 'Perilaku Konsumen';
}

export async function fetchArticlesFromSheet(
  csvUrl: string
): Promise<ArticleItem[]> {
  if (!csvUrl.trim()) return [];

  const response = await fetch(csvUrl, {
    headers: { Accept: 'text/csv,text/plain,*/*' },
  });
  if (!response.ok) {
    throw new Error(`Sheet returned ${response.status}`);
  }

  const csvText = await response.text();
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) return [];

  const headers = rows[0].map(normalizeHeader);
  const items: ArticleItem[] = [];

  for (let i = 1; i < rows.length; i += 1) {
    const values = rows[i];
    const record: Record<string, string> = {};
    headers.forEach((h, idx) => {
      if (h) record[h] = values[idx] ?? '';
    });

    const title = pickField(record, ['judul', 'title', 'nama', 'artikel']);
    const rawDrive = pickField(record, [
      'linkdrive',
      'driveurl',
      'linkgoogledrive',
      'linkgoogledrivepdf',
      'googledrive',
      'drive',
      'fileid',
    ]);
    const bitlyUrl = pickField(record, [
      'linkbitly',
      'bitlyurl',
      'bitly',
      'linkdownload',
      'downloadurl',
      'download',
    ]);

    const driveFileId = extractDriveFileId(rawDrive);
    if (!title || (!driveFileId && !bitlyUrl)) continue;

    const category = normalizeCategory(
      pickField(record, ['kategori', 'category', 'topik'])
    );
    const excerpt =
      pickField(record, ['ringkasan', 'excerpt', 'deskripsi', 'summary']) ||
      'Kajian strategi bisnis dan perilaku konsumen dari BRAINHACKER.ID.';
    const thumbnail =
      pickField(record, ['thumbnail', 'gambar', 'image', 'cover']) || undefined;
    const relatedVideoId = extractYouTubeId(
      pickField(record, ['videoid', 'linkyoutube', 'youtube', 'video'])
    );

    const safeHttpUrl = (value: string): string => {
      try {
        const parsed = new URL(value);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:'
          ? parsed.toString()
          : '';
      } catch {
        return '';
      }
    };

    const safeDriveUrl = safeHttpUrl(rawDrive);
    const safeBitlyUrl = safeHttpUrl(bitlyUrl);
    const safeThumbnail = thumbnail ? safeHttpUrl(thumbnail) || undefined : undefined;

    const driveUrl =
      safeDriveUrl ||
      (driveFileId
        ? `https://drive.google.com/file/d/${driveFileId}/view?usp=sharing`
        : '');
    const downloadUrl = safeBitlyUrl || driveUrl;
    if (!downloadUrl) continue;

    items.push({
      id: `sheet-${driveFileId || i}`,
      index: String(items.length + 1).padStart(2, '0'),
      category,
      title,
      fileName: `${title.replace(/\s+/g, '_')}.pdf`,
      excerpt,
      driveFileId,
      driveUrl,
      bitlyUrl: downloadUrl,
      thumbnail: safeThumbnail,
      thumbnailAlt: title,
      coverTone: COVER_TONES[items.length % COVER_TONES.length],
      relatedVideoId,
    });
  }

  return items;
}
