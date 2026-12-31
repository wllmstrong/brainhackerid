interface IncomingRequest {
  method?: string;
  query?: { ids?: string | string[] };
  url?: string;
}

interface ServerResponse {
  status: (code: number) => ServerResponse;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
}

const YOUTUBE_CHANNEL_ID = 'UCbEFyZ_XJj8jiVErQgcPdRQ';
const BRAIN_HACKER_PLAYLIST_BROWSE_ID = 'VLPLEVmm_mKm960';
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;
const BROWSE_URL = 'https://www.youtube.com/youtubei/v1/browse?prettyPrint=false';
const VIDEO_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

type VideoCategory =
  | 'Perilaku Konsumen'
  | 'Bedah Bisnis'
  | 'Industri Kesehatan'
  | 'FMCG & Skala';

type VideoFormat = 'long' | 'short';

interface VideoStats {
  publishedAt?: string;
  publishedLabel?: string;
  viewCount?: number;
  viewLabel?: string;
}

interface RawArchiveVideo {
  id: string;
  title: string;
  format: VideoFormat;
  category: VideoCategory;
  series: string;
  summary: string;
  publishedAt?: string;
  publishedLabel?: string;
  viewCount?: number;
  viewLabel?: string;
}

const BROWSE_HEADERS = {
  'Content-Type': 'application/json',
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
};

const BROWSE_CLIENT = {
  clientName: 'WEB',
  clientVersion: '2.20261201.00.00',
  hl: 'id',
  gl: 'ID',
};

function decodeXmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) =>
      String.fromCharCode(parseInt(hex, 16))
    );
}

function inferCategory(title: string, desc = ''): VideoCategory {
  const hay = `${title} ${desc}`.toLowerCase();
  if (
    hay.includes('rumah sakit') ||
    hay.includes('hospital') ||
    hay.includes('klinik') ||
    hay.includes('aesthetic') ||
    hay.includes('pasien') ||
    hay.includes('wearable') ||
    hay.includes('kesehatan') ||
    hay.includes('dokter') ||
    hay.includes('apotek') ||
    hay.includes('berat badan') ||
    hay.includes('diet')
  ) {
    return 'Industri Kesehatan';
  }
  if (
    hay.includes('fmcg') ||
    hay.includes('waralaba') ||
    hay.includes('bisnis keluarga') ||
    hay.includes('franchise') ||
    hay.includes('omzet') ||
    hay.includes('outlet') ||
    hay.includes('distributor') ||
    hay.includes('ritel') ||
    hay.includes('retail') ||
    hay.includes('supermarket') ||
    hay.includes('store')
  ) {
    return 'FMCG & Skala';
  }
  if (
    hay.includes('bedah bisnis') ||
    hay.includes('yellow fit') ||
    hay.includes('propan') ||
    hay.includes('uniqlo') ||
    hay.includes('starbucks') ||
    hay.includes('netflix') ||
    hay.includes('seri ') ||
    hay.includes('cookies') ||
    hay.includes('buttonscarves') ||
    hay.includes('brand') ||
    hay.includes('luxury')
  ) {
    return 'Bedah Bisnis';
  }
  return 'Perilaku Konsumen';
}

function inferSeries(title: string, format: VideoFormat): string {
  if (format === 'short') return 'Brain Hacker Shorts';
  const lower = title.toLowerCase();
  if (lower.includes('bedah bisnis')) return 'Bedah Bisnis';
  if (
    lower.includes('rumah sakit') ||
    lower.includes('klinik') ||
    lower.includes('dokter')
  ) {
    return 'Laboratorium Perilaku';
  }
  if (lower.includes('fmcg')) return 'Strategi Profitabilitas';
  if (lower.includes('keluarga')) return 'Tata Kelola Bisnis';
  if (lower.includes('seri ')) return 'Seri Strategi';
  return 'Brain Hacker';
}

function buildSummary(rawDesc: string, format: VideoFormat): string {
  const cleaned = rawDesc
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) {
    return format === 'short'
      ? 'Ringkasan singkat dari playlist Brain Hacker oleh Hengky Njoto Widjaja, S.E., M.M.'
      : 'Pembahasan lengkap dari playlist Brain Hacker oleh Hengky Njoto Widjaja, S.E., M.M.';
  }
  if (cleaned.length <= 165) return cleaned;
  return `${cleaned.slice(0, 162).replace(/\s+\S*$/, '')}...`;
}

function cleanViewLabel(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  return trimmed.replace(/\s*x ditonton/i, ' tayangan').trim();
}

function parseExactViews(raw: string): number | undefined {
  const cleaned = raw.trim().toLowerCase();
  if (
    !cleaned ||
    cleaned.includes('rb') ||
    cleaned.includes('jt') ||
    cleaned.includes('k') ||
    cleaned.includes('m')
  ) {
    return undefined;
  }
  const digits = cleaned.replace(/[^\d]/g, '');
  return digits ? Number(digits) : undefined;
}

function parseRequestedIds(req: IncomingRequest): string[] {
  let raw = '';
  if (typeof req.query?.ids === 'string') {
    raw = req.query.ids;
  } else if (Array.isArray(req.query?.ids)) {
    raw = req.query.ids.join(',');
  } else if (req.url) {
    try {
      const parsed = new URL(req.url, 'https://brainhacker.id');
      raw = parsed.searchParams.get('ids') ?? '';
    } catch {
      raw = '';
    }
  }
  return [
    ...new Set(
      raw
        .split(',')
        .map((id) => id.trim())
        .filter((id) => VIDEO_ID_REGEX.test(id))
    ),
  ].slice(0, 12);
}

interface RssMeta {
  title: string;
  desc: string;
  publishedAt?: string;
  viewCount?: number;
}

async function fetchRssMeta(): Promise<Map<string, RssMeta>> {
  const map = new Map<string, RssMeta>();
  try {
    const response = await fetch(FEED_URL, {
      headers: { 'User-Agent': 'BRAINHACKER.ID-RSS-Reader/1.0' },
    });
    if (!response.ok) return map;
    const xml = await response.text();
    for (const match of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
      const entry = match[1];
      const id = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim();
      const rawTitle =
        entry.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim() ?? '';
      const rawDesc =
        entry.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] ??
        '';
      const publishedAt =
        entry.match(/<published>([^<]+)<\/published>/)?.[1]?.trim() ?? '';
      const rawViews = entry.match(/<media:statistics[^>]*views="(\d+)"/)?.[1];
      if (!id || !VIDEO_ID_REGEX.test(id) || !rawTitle) continue;
      map.set(id, {
        title: decodeXmlEntities(rawTitle),
        desc: decodeXmlEntities(rawDesc),
        publishedAt: publishedAt || undefined,
        viewCount: rawViews ? Number(rawViews) : undefined,
      });
    }
  } catch {
    // Allow playlist browse data to still succeed if RSS is temporarily unavailable.
  }
  return map;
}

async function fetchAllShortIds(): Promise<Set<string>> {
  const ids = new Set<string>();
  try {
    const res = await fetch(BROWSE_URL, {
      method: 'POST',
      headers: BROWSE_HEADERS,
      body: JSON.stringify({
        context: { client: BROWSE_CLIENT },
        browseId: YOUTUBE_CHANNEL_ID,
        params: 'EgZzaG9ydHPyBgUKA5oBAA',
      }),
    });
    if (!res.ok) return ids;
    const data = (await res.json()) as Record<string, any>;
    const tabs: Array<Record<string, any>> =
      data?.contents?.twoColumnBrowseResultsRenderer?.tabs ?? [];
    const selected = tabs.find((t) => t.tabRenderer?.selected);
    let token: string | undefined;

    const collect = (arr: unknown[]) => {
      token = undefined;
      for (const raw of arr) {
        const c = raw as Record<string, any>;
        const id =
          c?.richItemRenderer?.content?.shortsLockupViewModel?.onTap
            ?.innertubeCommand?.reelWatchEndpoint?.videoId ??
          c?.richItemRenderer?.content?.reelItemRenderer?.videoId ??
          c?.richItemRenderer?.content?.videoRenderer?.videoId;
        if (typeof id === 'string' && VIDEO_ID_REGEX.test(id)) {
          ids.add(id);
        }
        const nextTok =
          c?.continuationItemRenderer?.continuationEndpoint?.continuationCommand
            ?.token;
        if (typeof nextTok === 'string' && nextTok) {
          token = nextTok;
        }
      }
    };

    collect(
      selected?.tabRenderer?.content?.richGridRenderer?.contents ?? []
    );

    let page = 1;
    while (token && page < 10) {
      page += 1;
      const nextRes = await fetch(BROWSE_URL, {
        method: 'POST',
        headers: BROWSE_HEADERS,
        body: JSON.stringify({
          context: { client: BROWSE_CLIENT },
          continuation: token,
        }),
      });
      if (!nextRes.ok) break;
      const nextData = (await nextRes.json()) as Record<string, any>;
      const prevSize = ids.size;
      collect(
        nextData?.onResponseReceivedActions?.[0]?.appendContinuationItemsAction
          ?.continuationItems ?? []
      );
      if (ids.size === prevSize) break;
    }
  } catch {
    // Graceful fallback if Shorts tab temporarily fails.
  }
  return ids;
}

interface BrowseVideoEntry {
  id: string;
  title: string;
  viewText: string;
  dateText: string;
}

function extractBrowseItems(container: unknown[]): {
  entries: BrowseVideoEntry[];
  continuation?: string;
} {
  const entries: BrowseVideoEntry[] = [];
  let continuation: string | undefined;

  for (const rawItem of container) {
    const item = rawItem as Record<string, any>;
    if (item?.lockupViewModel?.contentId) {
      const lvm = item.lockupViewModel;
      const id = String(lvm.contentId).trim();
      const meta = lvm.metadata?.lockupMetadataViewModel;
      const title = String(meta?.title?.content ?? '').trim();
      const rows = meta?.metadata?.contentMetadataViewModel?.metadataRows ?? [];
      const statsParts = rows[1]?.metadataParts ?? [];
      const viewText = String(statsParts[0]?.text?.content ?? '').trim();
      const dateText = String(statsParts[1]?.text?.content ?? '').trim();
      if (VIDEO_ID_REGEX.test(id) && title) {
        entries.push({ id, title, viewText, dateText });
      }
    } else if (item?.playlistVideoRenderer?.videoId) {
      const pvr = item.playlistVideoRenderer;
      const id = String(pvr.videoId).trim();
      const title = String(pvr.title?.runs?.[0]?.text ?? '').trim();
      const runs: Array<{ text?: string }> = pvr.videoInfo?.runs ?? [];
      const viewText = String(runs[0]?.text ?? '').trim();
      const dateText = String(runs[2]?.text ?? '').trim();
      if (VIDEO_ID_REGEX.test(id) && title) {
        entries.push({ id, title, viewText, dateText });
      }
    } else if (item?.continuationItemRenderer) {
      const token =
        item.continuationItemRenderer?.continuationEndpoint?.continuationCommand
          ?.token;
      if (typeof token === 'string' && token) {
        continuation = token;
      }
    }
  }

  return { entries, continuation };
}

async function fetchBrainHackerPlaylist(): Promise<BrowseVideoEntry[]> {
  const results: BrowseVideoEntry[] = [];
  const seen = new Set<string>();

  const firstRes = await fetch(BROWSE_URL, {
    method: 'POST',
    headers: BROWSE_HEADERS,
    body: JSON.stringify({
      context: { client: BROWSE_CLIENT },
      browseId: BRAIN_HACKER_PLAYLIST_BROWSE_ID,
    }),
  });
  if (!firstRes.ok) return results;

  const firstData = (await firstRes.json()) as Record<string, any>;
  const itemSectionContents: unknown[] =
    firstData?.contents?.twoColumnBrowseResultsRenderer?.tabs?.[0]?.tabRenderer
      ?.content?.sectionListRenderer?.contents?.[0]?.itemSectionRenderer
      ?.contents ?? [];

  const firstContainer =
    (itemSectionContents[0] as Record<string, any>)?.playlistVideoListRenderer
      ?.contents ?? itemSectionContents;

  let { entries, continuation } = extractBrowseItems(firstContainer);
  for (const e of entries) {
    if (seen.has(e.id)) continue;
    seen.add(e.id);
    results.push(e);
  }

  let page = 1;
  while (continuation && page < 10) {
    page += 1;
    const nextRes = await fetch(BROWSE_URL, {
      method: 'POST',
      headers: BROWSE_HEADERS,
      body: JSON.stringify({
        context: { client: BROWSE_CLIENT },
        continuation,
      }),
    });
    if (!nextRes.ok) break;
    const nextData = (await nextRes.json()) as Record<string, any>;
    const nextItems: unknown[] =
      nextData?.onResponseReceivedActions?.[0]?.appendContinuationItemsAction
        ?.continuationItems ?? [];
    const parsed = extractBrowseItems(nextItems);
    let added = 0;
    for (const e of parsed.entries) {
      if (seen.has(e.id)) continue;
      seen.add(e.id);
      results.push(e);
      added += 1;
    }
    continuation = added > 0 ? parsed.continuation : undefined;
  }

  return results;
}

async function fetchWatchStats(id: string): Promise<VideoStats | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);
  try {
    const res = await fetch(`https://www.youtube.com/watch?v=${id}`, {
      signal: controller.signal,
      headers: {
        'User-Agent': BROWSE_HEADERS['User-Agent'],
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });
    if (!res.ok) return null;
    const html = await res.text();
    const rawViews =
      html.match(/"viewCount":"(\d+)"/)?.[1] ??
      html.match(/"originalViewCount":"(\d+)"/)?.[1] ??
      html.match(/itemprop="interactionCount" content="(\d+)"/)?.[1] ??
      html.match(/"userInteractionCount":"(\d+)"/)?.[1];
    const rawDate =
      html.match(/"publishDate":"([^"]+)"/)?.[1] ??
      html.match(/"uploadDate":"([^"]+)"/)?.[1] ??
      html.match(/itemprop="uploadDate" content="([^"]+)"/)?.[1] ??
      html.match(/"dateText":\{"simpleText":"([^"]+)"\}/)?.[1];

    const viewCount = rawViews ? Number(rawViews) : undefined;
    const publishedAt = rawDate ? rawDate.trim() : undefined;
    if (viewCount === undefined && !publishedAt) return null;
    return { viewCount, publishedAt };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export default async function handler(req: IncomingRequest, res: ServerResponse) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const [rssMap, shortIds, playlistEntries] = await Promise.all([
      fetchRssMeta(),
      fetchAllShortIds(),
      fetchBrainHackerPlaylist().catch(() => [] as BrowseVideoEntry[]),
    ]);

    if (playlistEntries.length === 0) {
      return res
        .status(502)
        .json({ error: 'No videos returned from Brain Hacker playlist' });
    }

    const videos: RawArchiveVideo[] = [];
    const seen = new Set<string>();

    for (const entry of playlistEntries) {
      if (seen.has(entry.id)) continue;
      seen.add(entry.id);
      const rss = rssMap.get(entry.id);
      const title = rss?.title || entry.title;
      const format: VideoFormat = shortIds.has(entry.id) ? 'short' : 'long';
      const exactView =
        typeof rss?.viewCount === 'number'
          ? rss.viewCount
          : parseExactViews(entry.viewText);

      videos.push({
        id: entry.id,
        title,
        format,
        category: inferCategory(title, rss?.desc ?? ''),
        series: inferSeries(title, format),
        summary: buildSummary(rss?.desc ?? '', format),
        ...(rss?.publishedAt ? { publishedAt: rss.publishedAt } : {}),
        ...(entry.dateText ? { publishedLabel: entry.dateText } : {}),
        ...(typeof exactView === 'number' ? { viewCount: exactView } : {}),
        ...(entry.viewText ? { viewLabel: cleanViewLabel(entry.viewText) } : {}),
      });
    }

    const stats: Record<string, VideoStats> = {};
    for (const v of videos) {
      stats[v.id] = {
        publishedAt: v.publishedAt,
        publishedLabel: v.publishedLabel,
        viewCount: v.viewCount,
        viewLabel: v.viewLabel,
      };
    }

    // Refresh exact stats for requested curated videos missing exact ISO date or numeric viewCount.
    const extraIds = parseRequestedIds(req).filter((id) => {
      const existing = stats[id];
      return !existing || !existing.publishedAt || typeof existing.viewCount !== 'number';
    });
    if (extraIds.length > 0) {
      const settled = await Promise.allSettled(
        extraIds.map(async (id) => ({ id, data: await fetchWatchStats(id) }))
      );
      for (const result of settled) {
        if (result.status === 'fulfilled' && result.value.data) {
          const prev = stats[result.value.id] ?? {};
          stats[result.value.id] = {
            ...prev,
            publishedAt: result.value.data.publishedAt ?? prev.publishedAt,
            viewCount: result.value.data.viewCount ?? prev.viewCount,
          };
        }
      }
    }

    res.setHeader(
      'Cache-Control',
      'public, s-maxage=900, stale-while-revalidate=3600'
    );
    return res.status(200).json({ videos, stats });
  } catch {
    return res
      .status(502)
      .json({ error: 'Failed to fetch Brain Hacker playlist' });
  }
}
