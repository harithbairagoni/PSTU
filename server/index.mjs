import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, 'data', 'pstu.json');
const INQUIRIES_PATH = path.join(__dirname, 'data', 'inquiries.json');
const DIST_DIR = path.resolve(__dirname, '..', 'dist');

const app = express();
app.use(express.json({ limit: '100kb' }));

let cachedData = null;

async function getData() {
  if (!cachedData) {
    const raw = await fs.readFile(DATA_PATH, 'utf8');
    cachedData = JSON.parse(raw);
  }
  return cachedData;
}

async function readInquiries() {
  try {
    const raw = await fs.readFile(INQUIRIES_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'pstu-portal-api', timestamp: new Date().toISOString() });
});

app.get('/api/overview', async (_req, res, next) => {
  try {
    const data = await getData();
    res.json({
      university: data.university,
      heroSlides: data.heroSlides,
      flashNews: data.flashNews,
      leadership: data.leadership,
      about: data.about,
      importantLinks: data.importantLinks,
      quickLinks: data.quickLinks,
      governanceLinks: data.governanceLinks,
      banners: data.banners,
    });
  } catch (err) {
    next(err);
  }
});

app.get('/api/schedules', async (req, res, next) => {
  try {
    const data = await getData();
    const tab = String(req.query.tab || 'news').toLowerCase();
    const q = String(req.query.q || '').trim().toLowerCase();
    const year = String(req.query.year || 'all').trim();

    const allowed = ['news', 'notifications', 'circular', 'downloads'];
    const activeTab = allowed.includes(tab) ? tab : 'news';
    let items = data.schedules[activeTab] || [];

    if (year && year !== 'all') {
      items = items.filter((item) => item.year === year);
    }
    if (q) {
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.date.toLowerCase().includes(q) ||
          item.year.toLowerCase().includes(q)
      );
    }

    const counts = Object.fromEntries(
      allowed.map((key) => [key, (data.schedules[key] || []).length])
    );

    res.json({ tab: activeTab, items, counts, total: items.length });
  } catch (err) {
    next(err);
  }
});

app.get('/api/programmes', async (req, res, next) => {
  try {
    const data = await getData();
    const level = String(req.query.level || 'All').trim();
    const campus = String(req.query.campus || 'All').trim();
    const q = String(req.query.q || '').trim().toLowerCase();

    let list = data.programmes || [];
    if (level && level !== 'All') {
      list = list.filter((p) => p.level === level);
    }
    if (campus && campus !== 'All') {
      list = list.filter((p) => p.campus === campus);
    }
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.level.toLowerCase().includes(q) ||
          p.campus.toLowerCase().includes(q) ||
          p.school.toLowerCase().includes(q)
      );
    }

    const levels = ['All', ...new Set((data.programmes || []).map((p) => p.level))];
    const campuses = ['All', ...new Set((data.programmes || []).map((p) => p.campus))];

    res.json({ programmes: list, levels, campuses, schools: data.schools, total: list.length });
  } catch (err) {
    next(err);
  }
});

app.get('/api/campuses', async (_req, res, next) => {
  try {
    const data = await getData();
    res.json({ campuses: data.campuses });
  } catch (err) {
    next(err);
  }
});

app.get('/api/gallery', async (req, res, next) => {
  try {
    const data = await getData();
    const category = String(req.query.category || 'All').trim();
    const all = data.gallery || [];
    const filtered = category === 'All' ? all : all.filter((g) => g.category === category);
    const categories = ['All', ...new Set(all.map((g) => g.category))];
    res.json({ items: filtered, categories });
  } catch (err) {
    next(err);
  }
});

app.get('/api/search', async (req, res, next) => {
  try {
    const data = await getData();
    const q = String(req.query.q || '').trim().toLowerCase();
    if (!q) {
      return res.json({ query: '', results: [] });
    }

    const results = [];

    for (const p of data.programmes || []) {
      if (
        p.name.toLowerCase().includes(q) ||
        p.campus.toLowerCase().includes(q) ||
        p.level.toLowerCase().includes(q) ||
        p.school.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'Programme',
          title: p.name,
          subtitle: `${p.level} · ${p.campus} · ${p.school}`,
          href: '#programmes',
        });
      }
    }

    for (const [category, list] of Object.entries(data.schedules || {})) {
      for (const item of list) {
        if (item.title.toLowerCase().includes(q) || item.date.toLowerCase().includes(q)) {
          results.push({
            type: category.charAt(0).toUpperCase() + category.slice(1),
            title: item.title,
            subtitle: `${item.date} · ${item.type}`,
            href: item.href,
            external: true,
          });
        }
      }
    }

    for (const c of data.campuses || []) {
      if (c.name.toLowerCase().includes(q) || c.peetham.toLowerCase().includes(q)) {
        results.push({
          type: 'Campus',
          title: `${c.name} — ${c.peetham}`,
          subtitle: c.location,
          href: '#campuses',
        });
      }
    }

    for (const s of data.schools || []) {
      if (s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q)) {
        results.push({
          type: 'School',
          title: `${s.name} (${s.code})`,
          subtitle: `${s.campus} Campus`,
          href: '#programmes',
        });
      }
    }

    res.json({ query: q, results: results.slice(0, 20), total: results.length });
  } catch (err) {
    next(err);
  }
});

app.post('/api/inquiries', async (req, res, next) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim();
    const department = String(req.body?.department || 'General Admissions').trim();
    const message = String(req.body?.message || '').trim();

    if (!name || name.length < 2) {
      return res.status(400).json({ error: 'Please enter your full name.' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (!message || message.length < 10) {
      return res.status(400).json({ error: 'Please enter a message of at least 10 characters.' });
    }

    const inquiries = await readInquiries();
    const entry = {
      id: `INQ-${Date.now().toString(36).toUpperCase()}`,
      name,
      email,
      department,
      message,
      createdAt: new Date().toISOString(),
    };
    inquiries.unshift(entry);
    await fs.writeFile(INQUIRIES_PATH, JSON.stringify(inquiries.slice(0, 200), null, 2));

    res.status(201).json({
      id: entry.id,
      status: 'received',
      message: `Inquiry ${entry.id} received for ${department}.`,
    });
  } catch (err) {
    next(err);
  }
});

// Serve built frontend in production
app.use(express.static(DIST_DIR));
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    return res.sendFile(path.join(DIST_DIR, 'index.html'), (err) => {
      if (err) next();
    });
  }
  next();
});

app.use((err, _req, res, _next) => {
  console.error('[pstu-api]', err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = Number(process.env.PORT) || 3001;
app.listen(PORT, () => {
  console.log(`PSTU API & Portal server listening on http://localhost:${PORT}`);
});
