import pstuData from '../server/data/pstu.json' with { type: 'json' };

export default function handler(req, res) {
  const url = new URL(req.url || '/api/health', `http://${req.headers.host || 'localhost'}`);
  const subpath = url.pathname.replace(/^\/api\/?/, '').replace(/\/+$/, '');

  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }

  if (!subpath || subpath === 'health') {
    return res.status(200).json({
      status: 'ok',
      service: 'pstu-portal-api',
      runtime: 'vercel-serverless',
      timestamp: new Date().toISOString(),
    });
  }

  if (subpath === 'overview') {
    return res.status(200).json({
      university: pstuData.university,
      heroSlides: pstuData.heroSlides,
      flashNews: pstuData.flashNews,
      leadership: pstuData.leadership,
      about: pstuData.about,
      importantLinks: pstuData.importantLinks,
      quickLinks: pstuData.quickLinks,
      governanceLinks: pstuData.governanceLinks,
      banners: pstuData.banners,
    });
  }

  if (subpath === 'schedules') {
    const tab = String(url.searchParams.get('tab') || 'news').toLowerCase();
    const q = String(url.searchParams.get('q') || '').trim().toLowerCase();
    const year = String(url.searchParams.get('year') || 'all').trim();
    const allowed = ['news', 'notifications', 'circular', 'downloads'];
    const activeTab = allowed.includes(tab) ? tab : 'news';
    let items = pstuData.schedules[activeTab] || [];
    if (year && year !== 'all') items = items.filter((i) => i.year === year);
    if (q) {
      items = items.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.date.toLowerCase().includes(q) ||
          i.year.toLowerCase().includes(q)
      );
    }
    const counts = Object.fromEntries(allowed.map((k) => [k, (pstuData.schedules[k] || []).length]));
    return res.status(200).json({ tab: activeTab, items, counts, total: items.length });
  }

  if (subpath === 'programmes') {
    const level = String(url.searchParams.get('level') || 'All').trim();
    const campus = String(url.searchParams.get('campus') || 'All').trim();
    const q = String(url.searchParams.get('q') || '').trim().toLowerCase();
    let list = pstuData.programmes || [];
    if (level !== 'All') list = list.filter((p) => p.level === level);
    if (campus !== 'All') list = list.filter((p) => p.campus === campus);
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.level.toLowerCase().includes(q) ||
          p.campus.toLowerCase().includes(q) ||
          p.school.toLowerCase().includes(q)
      );
    }
    return res.status(200).json({
      programmes: list,
      levels: ['All', ...new Set((pstuData.programmes || []).map((p) => p.level))],
      campuses: ['All', ...new Set((pstuData.programmes || []).map((p) => p.campus))],
      schools: pstuData.schools,
      total: list.length,
    });
  }

  if (subpath === 'campuses') {
    return res.status(200).json({ campuses: pstuData.campuses });
  }

  if (subpath === 'gallery') {
    const category = String(url.searchParams.get('category') || 'All').trim();
    const all = pstuData.gallery || [];
    return res.status(200).json({
      items: category === 'All' ? all : all.filter((g) => g.category === category),
      categories: ['All', ...new Set(all.map((g) => g.category))],
    });
  }

  if (subpath === 'search') {
    const q = String(url.searchParams.get('q') || '').trim().toLowerCase();
    if (!q) return res.status(200).json({ query: '', results: [] });
    const results = [];
    for (const p of pstuData.programmes || []) {
      if (
        p.name.toLowerCase().includes(q) ||
        p.campus.toLowerCase().includes(q) ||
        p.level.toLowerCase().includes(q) ||
        p.school.toLowerCase().includes(q)
      ) {
        results.push({ type: 'Programme', title: p.name, subtitle: `${p.level} · ${p.campus} · ${p.school}`, href: '#programmes' });
      }
    }
    for (const [cat, list] of Object.entries(pstuData.schedules || {})) {
      for (const item of list) {
        if (item.title.toLowerCase().includes(q) || item.date.toLowerCase().includes(q)) {
          results.push({
            type: cat.charAt(0).toUpperCase() + cat.slice(1),
            title: item.title,
            subtitle: `${item.date} · ${item.type}`,
            href: item.href,
            external: true,
          });
        }
      }
    }
    for (const c of pstuData.campuses || []) {
      if (c.name.toLowerCase().includes(q) || c.peetham.toLowerCase().includes(q)) {
        results.push({ type: 'Campus', title: `${c.name} — ${c.peetham}`, subtitle: c.location, href: '#campuses' });
      }
    }
    return res.status(200).json({ query: q, results: results.slice(0, 20), total: results.length });
  }

  if (subpath === 'inquiries' && req.method === 'POST') {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const department = String(body.department || 'General Admissions').trim();
    const message = String(body.message || '').trim();

    if (!name || name.length < 2) return res.status(400).json({ error: 'Please enter your full name.' });
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
    if (!message || message.length < 10) return res.status(400).json({ error: 'Please enter a message of at least 10 characters.' });

    const id = `INQ-${Date.now().toString(36).toUpperCase()}`;
    return res.status(201).json({
      id,
      status: 'received',
      message: `Inquiry ${id} received for ${department}.`,
    });
  }

  return res.status(404).json({ error: 'API endpoint not found' });
}
