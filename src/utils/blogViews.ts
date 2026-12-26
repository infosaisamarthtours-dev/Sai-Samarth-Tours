import { useEffect, useState, useCallback } from 'react';

export type BlogViewCounts = Record<string, number>;

const SESSION_STORAGE_KEY = 'sst_viewed_blogs_v1';
const VIEWS_UPDATED_EVENT = 'sst-blog-views-updated';

let sharedViewCounts: BlogViewCounts = {};

function getViewedSet(): Set<string> {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function markViewedInSession(blogId: string): void {
  try {
    const set = getViewedSet();
    set.add(blogId);
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

function hasViewedInSession(blogId: string): boolean {
  return getViewedSet().has(blogId);
}

function broadcastUpdatedCounts(next: BlogViewCounts): void {
  sharedViewCounts = next;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<BlogViewCounts>(VIEWS_UPDATED_EVENT, { detail: next }));
  }
}

export async function fetchAllBlogViews(): Promise<BlogViewCounts> {
  try {
    const res = await fetch('/api/blogs/views', {
      method: 'GET',
      cache: 'no-store'
    });
    if (!res.ok) return sharedViewCounts;
    const data = await res.json();
    if (data && data.success && data.views && typeof data.views === 'object') {
      broadcastUpdatedCounts({ ...sharedViewCounts, ...data.views });
    }
  } catch {
    // Keep last known counts if offline/unreachable
  }
  return sharedViewCounts;
}

const inFlightViews = new Set<string>();

export async function recordBlogView(blogId: string): Promise<number | undefined> {
  if (!blogId || hasViewedInSession(blogId) || inFlightViews.has(blogId)) {
    return sharedViewCounts[blogId];
  }

  inFlightViews.add(blogId);

  try {
    const res = await fetch(`/api/blogs/${encodeURIComponent(blogId)}/view`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    if (!res.ok) return undefined;
    const data = await res.json();
    if (data && data.success && typeof data.views === 'number') {
      markViewedInSession(blogId);
      broadcastUpdatedCounts({
        ...sharedViewCounts,
        [blogId]: data.views
      });
      return data.views;
    }
  } catch {
    // Non-blocking analytics call
  } finally {
    inFlightViews.delete(blogId);
  }
  return undefined;
}

export function formatViewCount(count: number | undefined): string {
  const safeCount = typeof count === 'number' && Number.isFinite(count) && count >= 0 ? count : 0;
  return `${safeCount.toLocaleString()} ${safeCount === 1 ? 'view' : 'views'}`;
}

export function useBlogViewCounts(): BlogViewCounts {
  const [counts, setCounts] = useState<BlogViewCounts>(sharedViewCounts);

  const refresh = useCallback(() => {
    void fetchAllBlogViews();
  }, []);

  useEffect(() => {
    refresh();

    const handleUpdated = (e: Event) => {
      const custom = e as CustomEvent<BlogViewCounts>;
      if (custom.detail) {
        setCounts({ ...custom.detail });
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        refresh();
      }
    };

    window.addEventListener(VIEWS_UPDATED_EVENT, handleUpdated);
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', handleVisibility);

    // Periodic background refresh so real-time views from other visitors appear automatically
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        refresh();
      }
    }, 30000);

    return () => {
      window.removeEventListener(VIEWS_UPDATED_EVENT, handleUpdated);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.clearInterval(intervalId);
    };
  }, [refresh]);

  return counts;
}
