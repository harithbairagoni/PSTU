import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { getGallery } from '../lib/api';
import type { GalleryItem } from '../types';

export default function GallerySection() {
  const [category, setCategory] = useState('All');
  const [categories, setCategories] = useState<string[]>(['All']);
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    getGallery(category).then((res) => {
      if (!active) return;
      setItems(res.items);
      setCategories(res.categories);
    });
    return () => {
      active = false;
    };
  }, [category]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i === null ? 0 : (i + 1) % items.length));
      if (e.key === 'ArrowLeft')
        setLightboxIndex((i) => (i === null ? 0 : (i - 1 + items.length) % items.length));
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxIndex, items.length]);

  const current = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-14 sm:py-24 bg-[var(--bg-canvas)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              Official Campus Photography
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[var(--ink-primary)] mt-2 tracking-[-0.02em]">
              Gallery
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 min-h-[38px] rounded-full text-xs sm:text-sm font-medium transition-colors btn-press cursor-pointer ${
                  category === cat
                    ? 'bg-[var(--brand-maroon)] text-white'
                    : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--ink-primary)] hover:border-[var(--brand-gold)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View photo: ${item.title}`}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--bg-chip)] border border-[var(--border-subtle)] text-left cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover img-zoom"
              />
              <div className="absolute inset-0 bg-[#16100D]/0 group-hover:bg-[#16100D]/35 transition-colors duration-200 flex items-center justify-center">
                <span className="w-10 h-10 rounded-full bg-white/90 text-[#1C1814] flex items-center justify-center opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-[opacity,transform] duration-200">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {current && (
        <div
          className="fixed inset-0 z-50 bg-[#120D0B]/94 backdrop-blur-sm flex items-center justify-center p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center btn-press cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setLightboxIndex((i) => (i === null ? 0 : (i - 1 + items.length) % items.length))}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center btn-press cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="max-w-5xl w-full flex flex-col items-center gap-4 px-10 sm:px-0">
            <img
              src={current.src}
              alt={current.title}
              className="max-h-[76vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <div className="text-center text-white/90 text-xs sm:text-sm">
              <span className="font-medium">{current.title}</span>
              <span className="text-white/55 ml-3 tabular-nums">
                {(lightboxIndex ?? 0) + 1} / {items.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLightboxIndex((i) => (i === null ? 0 : (i + 1) % items.length))}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center btn-press cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
