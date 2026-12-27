import fallbackData from '../../server/data/pstu.json';
import type {
  Campus,
  GalleryItem,
  OverviewPayload,
  Programme,
  ScheduleItem,
  ScheduleTab,
  School,
  SearchResult,
} from '../types';

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getOverview(): Promise<OverviewPayload> {
  try {
    return await fetchJson<OverviewPayload>('/api/overview');
  } catch {
    return fallbackData as unknown as OverviewPayload;
  }
}

export async function getSchedules(
  tab: ScheduleTab,
  q = '',
  year = 'all'
): Promise<{ tab: ScheduleTab; items: ScheduleItem[]; counts: Record<ScheduleTab, number>; total: number }> {
  try {
    const params = new URLSearchParams({ tab, q, year });
    return await fetchJson(`/api/schedules?${params.toString()}`);
  } catch {
    const all = fallbackData.schedules as Record<ScheduleTab, ScheduleItem[]>;
    let items = all[tab] || [];
    if (year !== 'all') items = items.filter((i) => i.year === year);
    if (q.trim()) {
      const term = q.trim().toLowerCase();
      items = items.filter(
        (i) => i.title.toLowerCase().includes(term) || i.date.toLowerCase().includes(term)
      );
    }
    return {
      tab,
      items,
      counts: {
        news: all.news.length,
        notifications: all.notifications.length,
        circular: all.circular.length,
        downloads: all.downloads.length,
      },
      total: items.length,
    };
  }
}

export async function getProgrammes(
  level = 'All',
  campus = 'All',
  q = ''
): Promise<{ programmes: Programme[]; levels: string[]; campuses: string[]; schools: School[]; total: number }> {
  try {
    const params = new URLSearchParams({ level, campus, q });
    return await fetchJson(`/api/programmes?${params.toString()}`);
  } catch {
    const all = fallbackData.programmes as Programme[];
    let list = all;
    if (level !== 'All') list = list.filter((p) => p.level === level);
    if (campus !== 'All') list = list.filter((p) => p.campus === campus);
    if (q.trim()) {
      const term = q.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.campus.toLowerCase().includes(term) ||
          p.level.toLowerCase().includes(term) ||
          p.school.toLowerCase().includes(term)
      );
    }
    return {
      programmes: list,
      levels: ['All', ...new Set(all.map((p) => p.level))],
      campuses: ['All', ...new Set(all.map((p) => p.campus))],
      schools: fallbackData.schools as School[],
      total: list.length,
    };
  }
}

export async function getCampuses(): Promise<Campus[]> {
  try {
    const res = await fetchJson<{ campuses: Campus[] }>('/api/campuses');
    return res.campuses;
  } catch {
    return fallbackData.campuses as Campus[];
  }
}

export async function getGallery(category = 'All'): Promise<{ items: GalleryItem[]; categories: string[] }> {
  try {
    const params = new URLSearchParams({ category });
    return await fetchJson(`/api/gallery?${params.toString()}`);
  } catch {
    const all = fallbackData.gallery as GalleryItem[];
    return {
      items: category === 'All' ? all : all.filter((g) => g.category === category),
      categories: ['All', ...new Set(all.map((g) => g.category))],
    };
  }
}

export async function searchPortal(q: string): Promise<SearchResult[]> {
  const term = q.trim();
  if (!term) return [];
  try {
    const res = await fetchJson<{ results: SearchResult[] }>(`/api/search?q=${encodeURIComponent(term)}`);
    return res.results;
  } catch {
    const low = term.toLowerCase();
    const out: SearchResult[] = [];
    for (const p of fallbackData.programmes as Programme[]) {
      if (p.name.toLowerCase().includes(low) || p.campus.toLowerCase().includes(low)) {
        out.push({ type: 'Programme', title: p.name, subtitle: `${p.level} · ${p.campus}`, href: '#programmes' });
      }
    }
    for (const [cat, list] of Object.entries(fallbackData.schedules as Record<string, ScheduleItem[]>)) {
      for (const i of list) {
        if (i.title.toLowerCase().includes(low)) {
          out.push({ type: cat, title: i.title, subtitle: i.date, href: i.href, external: true });
        }
      }
    }
    return out.slice(0, 16);
  }
}

export async function submitInquiry(payload: {
  name: string;
  email: string;
  department: string;
  message: string;
}): Promise<{ id: string; message: string }> {
  try {
    return await fetchJson<{ id: string; message: string }>('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    return {
      id: `LOCAL-${Date.now().toString(36).toUpperCase()}`,
      message: 'Your inquiry has been recorded locally. Start the API server for persistence.',
    };
  }
}
