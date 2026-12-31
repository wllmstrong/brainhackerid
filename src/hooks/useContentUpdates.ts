import { useCallback, useEffect, useMemo, useState } from 'react';
import { ARTICLES, ArticleItem } from '../data/articles';
import { YOUTUBE_VIDEOS, YouTubeVideoItem } from '../data/content';
import { YOUTUBE_CHANNEL_ARCHIVE } from '../data/youtubeArchive';
import { ARTICLES_SHEET_CSV_URL } from '../config/cms';
import { fetchArticlesFromSheet } from '../lib/articlesSheet';

const SEEN_VIDEOS_KEY = 'bh_seen_videos_v2';
const SEEN_ARTICLES_KEY = 'bh_seen_articles_v1';
const INITIAL_UNSEEN_LIMIT = 3;

interface LiveVideoStat {
  publishedAt?: string;
  publishedLabel?: string;
  viewCount?: number;
  viewLabel?: string;
}

const CURATED_VIDEO_MAP = new Map(YOUTUBE_VIDEOS.map((v) => [v.id, v]));

function buildBaseVideos(): YouTubeVideoItem[] {
  const seen = new Set<string>();
  const combined: YouTubeVideoItem[] = [];
  for (const item of [...YOUTUBE_CHANNEL_ARCHIVE, ...YOUTUBE_VIDEOS]) {
    if (!item?.id || seen.has(item.id)) continue;
    seen.add(item.id);
    const curated = CURATED_VIDEO_MAP.get(item.id);
    combined.push(
      curated
        ? {
            ...item,
            format: item.format ?? 'long',
            title: curated.title,
            category: curated.category,
            series: curated.series,
            summary: curated.summary,
            publishedAt: item.publishedAt ?? curated.publishedAt,
            viewCount:
              typeof item.viewCount === 'number'
                ? item.viewCount
                : curated.viewCount,
          }
        : {
            ...item,
            format: item.format ?? 'long',
          }
    );
  }
  return combined;
}

const BASE_VIDEOS = buildBaseVideos();

function loadSeenIds(storageKey: string, fallbackAllIds: string[]): Set<string> {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return new Set(parsed.filter((item): item is string => typeof item === 'string'));
      }
    }
  } catch {
    // Ignore storage read errors in restricted iframe/browser contexts.
  }

  // First visit: mark older items as seen so only the newest few stand out.
  const initialSeen = new Set(fallbackAllIds.slice(INITIAL_UNSEEN_LIMIT));
  saveSeenIds(storageKey, initialSeen);
  return initialSeen;
}

function saveSeenIds(storageKey: string, ids: Set<string>): void {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify([...ids]));
  } catch {
    // Ignore storage quota/access errors.
  }
}

export function useContentUpdates() {
  const [liveVideos, setLiveVideos] = useState<YouTubeVideoItem[]>([]);
  const [liveStats, setLiveStats] = useState<Record<string, LiveVideoStat>>({});
  const [sheetArticles, setSheetArticles] = useState<ArticleItem[]>([]);

  const [seenVideoIds, setSeenVideoIds] = useState<Set<string>>(() =>
    loadSeenIds(
      SEEN_VIDEOS_KEY,
      BASE_VIDEOS.map((v) => v.id)
    )
  );
  const [seenArticleIds, setSeenArticleIds] = useState<Set<string>>(() =>
    loadSeenIds(
      SEEN_ARTICLES_KEY,
      ARTICLES.map((a) => a.id)
    )
  );

  useEffect(() => {
    let cancelled = false;
    const curatedIds = YOUTUBE_VIDEOS.map((v) => v.id).join(',');
    fetch(`/api/youtube?ids=${encodeURIComponent(curatedIds)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            videos?: YouTubeVideoItem[];
            stats?: Record<string, LiveVideoStat>;
          } | null
        ) => {
          if (cancelled || !data) return;
          if (Array.isArray(data.videos) && data.videos.length > 0) {
            setLiveVideos(data.videos);
          }
          if (data.stats && typeof data.stats === 'object') {
            setLiveStats(data.stats);
          }
        }
      )
      .catch(() => {
        // Fallback silently to bundled Brain Hacker snapshot when /api/youtube is unavailable.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!ARTICLES_SHEET_CSV_URL.trim()) return;
    let cancelled = false;
    fetchArticlesFromSheet(ARTICLES_SHEET_CSV_URL)
      .then((rows) => {
        if (!cancelled && rows.length > 0) {
          setSheetArticles(rows);
        }
      })
      .catch(() => {
        // Fallback silently to bundled articles if the Sheet URL is unreachable.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const allVideos = useMemo(() => {
    const source = liveVideos.length > 0 ? liveVideos : BASE_VIDEOS;
    const seen = new Set<string>();
    const merged: YouTubeVideoItem[] = [];
    for (const v of source) {
      if (!v?.id || seen.has(v.id)) continue;
      seen.add(v.id);
      const curated = CURATED_VIDEO_MAP.get(v.id);
      const stat = liveStats[v.id];
      merged.push({
        ...v,
        format: v.format ?? 'long',
        ...(curated
          ? {
              title: curated.title,
              category: curated.category,
              series: curated.series,
              summary: curated.summary,
            }
          : {}),
        publishedAt: stat?.publishedAt ?? v.publishedAt ?? curated?.publishedAt,
        publishedLabel: stat?.publishedLabel ?? v.publishedLabel,
        viewCount:
          typeof stat?.viewCount === 'number'
            ? stat.viewCount
            : typeof v.viewCount === 'number'
              ? v.viewCount
              : curated?.viewCount,
        viewLabel: stat?.viewLabel ?? v.viewLabel,
      });
    }
    return merged;
  }, [liveVideos, liveStats]);

  const allArticles = useMemo(() => {
    if (sheetArticles.length === 0) return ARTICLES;
    const seen = new Set<string>();
    const merged: ArticleItem[] = [];
    for (const item of [...sheetArticles, ...ARTICLES]) {
      const key = item.driveFileId || item.bitlyUrl || item.title.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push({
        ...item,
        index: String(merged.length + 1).padStart(2, '0'),
      });
    }
    return merged;
  }, [sheetArticles]);

  const markVideoSeen = useCallback((videoId: string) => {
    if (!videoId) return;
    setSeenVideoIds((prev) => {
      if (prev.has(videoId)) return prev;
      const next = new Set(prev);
      next.add(videoId);
      saveSeenIds(SEEN_VIDEOS_KEY, next);
      return next;
    });
  }, []);

  const markArticleSeen = useCallback((articleId: string) => {
    if (!articleId) return;
    setSeenArticleIds((prev) => {
      if (prev.has(articleId)) return prev;
      const next = new Set(prev);
      next.add(articleId);
      saveSeenIds(SEEN_ARTICLES_KEY, next);
      return next;
    });
  }, []);

  const unseenVideoCount = useMemo(
    () => allVideos.filter((v) => !seenVideoIds.has(v.id)).length,
    [allVideos, seenVideoIds]
  );

  const unseenArticleCount = useMemo(
    () => allArticles.filter((a) => !seenArticleIds.has(a.id)).length,
    [allArticles, seenArticleIds]
  );

  const isVideoUnseen = useCallback(
    (videoId: string) => !seenVideoIds.has(videoId),
    [seenVideoIds]
  );

  const isArticleUnseen = useCallback(
    (articleId: string) => !seenArticleIds.has(articleId),
    [seenArticleIds]
  );

  const latestVideo =
    allVideos.find((v) => v.format !== 'short') ?? allVideos[0] ?? null;

  return {
    allVideos,
    allArticles,
    latestVideo,
    latestArticle: allArticles[0] ?? null,
    unseenVideoCount,
    unseenArticleCount,
    isVideoUnseen,
    isArticleUnseen,
    markVideoSeen,
    markArticleSeen,
  };
}
