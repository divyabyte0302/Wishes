import { useState } from 'react';
import { getEditionById, WISH_CATEGORIES, WISH_TEMPLATES } from '../data/wishes';
import { WishCategory, WishTemplate } from '../types/wishes';

interface GallerySectionProps {
  onCustomize: (template: WishTemplate) => void;
  onPreview: (template: WishTemplate) => void;
}

export function GallerySection({ onCustomize, onPreview }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<WishCategory>(WishCategory.ALL);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filtered =
    activeCategory === WishCategory.ALL
      ? WISH_TEMPLATES
      : WISH_TEMPLATES.filter((t) => t.category === activeCategory);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="gallery" className="border-b border-[#F4F0E8]/10 bg-[#0B0D12] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#DFB468]">
              Curated Wishes <span aria-hidden="true">·</span> 2027 Collection
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-tight text-[#F4F0E8]"
              style={{ textWrap: 'balance' }}
            >
              Find the right words for every friend
            </h2>
          </div>

          {/* Interactive filter control bar (buttons allowed) */}
          <div
            role="tablist"
            aria-label="Filter wish templates by friend type"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#13161E] p-1 border border-[#F4F0E8]/10"
          >
            {WISH_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#DFB468] text-[#0B0D12]'
                      : 'text-[#A6A29A] hover:text-[#F4F0E8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-column curated grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((template) => {
            const edition = getEditionById(template.editionId);
            const showImg = Boolean(edition.image) && !failedImages[template.id];

            return (
              <article
                key={template.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#F4F0E8]/10 bg-[#13161E] transition-transform duration-200 hover:-translate-y-1"
              >
                <div
                  className="relative aspect-[4/3] w-full overflow-hidden"
                  style={{ background: edition.fallbackGradient }}
                >
                  {showImg && edition.image ? (
                    <img
                      src={edition.image}
                      alt={edition.name}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(template.id)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <span
                        className="font-display text-4xl italic"
                        style={{ color: edition.accentHex }}
                      >
                        {template.year}
                      </span>
                      <p
                        className="mt-1 text-xs"
                        style={{ color: edition.mutedHex }}
                      >
                        {edition.name}
                      </p>
                    </div>
                  )}

                  {showImg && (
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#13161E]/85 via-transparent to-transparent" />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  {/* Quiet unboxed metadata (zero-pill discipline) */}
                  <p className="text-xs text-[#A6A29A]">
                    <span>{template.category}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{edition.name}</span>
                  </p>

                  <h3 className="mt-2.5 font-display text-2xl font-semibold leading-snug text-[#F4F0E8]">
                    {template.headline}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-[1.65] text-[#B8B3AA]">
                    {template.message}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#F4F0E8]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => onCustomize(template)}
                      className="text-xs font-semibold text-[#DFB468] transition-colors hover:text-[#ECC67F] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Customize Card
                    </button>

                    <button
                      type="button"
                      onClick={() => onPreview(template)}
                      className="text-xs font-medium text-[#D6D1C7] transition-colors hover:text-[#F4F0E8] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Preview Reveal
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
