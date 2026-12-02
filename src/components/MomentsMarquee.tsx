import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, Images } from 'lucide-react';
import { Lang, MarqueeItem } from '../types/portfolio';
import { SmartImage } from './SmartImage';

interface MomentsMarqueeProps {
  items: MarqueeItem[];
  lang: Lang;
}

export const MomentsMarquee: React.FC<MomentsMarqueeProps> = ({ items, lang }) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % items.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, items.length]);

  if (!items || items.length === 0) return null;

  const midpoint = Math.ceil(items.length / 2);
  const topRow = items.slice(0, midpoint);
  const bottomRow = items.slice(midpoint).length > 0 ? items.slice(midpoint) : items;

  const renderCard = (item: MarqueeItem, originalIdx: number, dupKey: string) => (
    <button
      key={`${item.id}-${dupKey}`}
      type="button"
      onClick={() => setLightboxIdx(originalIdx)}
      className="group relative w-56 h-36 sm:w-72 sm:h-48 rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-100 dark:bg-zinc-900 shrink-0 shadow-sm hover:border-accent/60 transition-all duration-300"
    >
      <SmartImage
        src={item.image}
        alt={item.caption[lang]}
        className="w-full h-full group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/15 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 text-left">
        <span className="text-xs font-medium text-white line-clamp-2">{item.caption[lang]}</span>
      </div>
    </button>
  );

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent mb-1">
            <Images className="w-3.5 h-3.5" />
            <span>{lang === 'th' ? 'ภาพบรรยากาศและกิจกรรมจริง' : 'Highlights & Moments'}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            {lang === 'th' ? 'เบื้องหลังการทำงานและเวทีต่างๆ' : 'Behind the Scenes & Stages'}
          </h2>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {lang === 'th' ? 'ชี้ที่รูปเพื่อหยุด หรือกดเพื่อดูภาพใหญ่' : 'Hover to pause · Click any photo to expand'}
        </p>
      </div>

      {/* Marquee Container with soft edge fade */}
      <div className="marquee-wrapper relative overflow-hidden space-y-3.5 py-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        {/* Row 1 -> Left */}
        <div className="flex w-max gap-3.5 animate-marquee-left">
          {topRow.map((item, idx) => renderCard(item, idx, 'a'))}
          {topRow.map((item, idx) => renderCard(item, idx, 'b'))}
        </div>

        {/* Row 2 -> Right */}
        <div className="flex w-max gap-3.5 animate-marquee-right">
          {bottomRow.map((item, idx) =>
            renderCard(item, items.indexOf(item) >= 0 ? items.indexOf(item) : idx, 'c')
          )}
          {bottomRow.map((item, idx) =>
            renderCard(item, items.indexOf(item) >= 0 ? items.indexOf(item) : idx, 'd')
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && items[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-md animate-fade-up"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxIdx(null)}
              aria-label="Close"
              className="self-end p-2 rounded-xl bg-zinc-900/80 border border-zinc-700 text-zinc-200 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full flex items-center justify-center">
              <button
                onClick={() => setLightboxIdx((lightboxIdx - 1 + items.length) % items.length)}
                className="absolute left-2 sm:left-4 z-10 p-2.5 rounded-full bg-zinc-900/75 border border-zinc-700 text-white hover:border-accent"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <img
                src={items[lightboxIdx].image}
                alt={items[lightboxIdx].caption[lang]}
                className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-zinc-800"
              />

              <button
                onClick={() => setLightboxIdx((lightboxIdx + 1) % items.length)}
                className="absolute right-2 sm:right-4 z-10 p-2.5 rounded-full bg-zinc-900/75 border border-zinc-700 text-white hover:border-accent"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center px-4">
              <p className="text-sm font-medium text-zinc-100">{items[lightboxIdx].caption[lang]}</p>
              <p className="text-xs text-zinc-400 mt-1">
                {lightboxIdx + 1} / {items.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
