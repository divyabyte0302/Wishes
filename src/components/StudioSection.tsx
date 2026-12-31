import { Bookmark, Download, Eye, Link2, Shuffle } from 'lucide-react';
import { useState } from 'react';
import {
  CARD_EDITIONS,
  SIGN_OFF_OPTIONS,
  WISH_CATEGORIES,
  WISH_TEMPLATES,
} from '../data/wishes';
import { CardEditionId, SharedWishPayload, WishCategory } from '../types/wishes';
import { WishCardVisual } from './WishCardVisual';

interface StudioSectionProps {
  draft: SharedWishPayload;
  onChange: (next: SharedWishPayload) => void;
  onOpenReveal: () => void;
  onCopyShareLink: () => void;
  onDownloadPng: () => Promise<void>;
  onSaveWish: () => void;
  editingId: string | null;
  onCancelEdit: () => void;
}

const EDITABLE_CATEGORIES = WISH_CATEGORIES.filter(
  (c): c is Exclude<WishCategory, WishCategory.ALL> => c !== WishCategory.ALL
);

export function StudioSection({
  draft,
  onChange,
  onOpenReveal,
  onCopyShareLink,
  onDownloadPng,
  onSaveWish,
  editingId,
  onCancelEdit,
}: StudioSectionProps) {
  const [downloading, setDownloading] = useState(false);

  const handleShuffle = () => {
    const pool = WISH_TEMPLATES.filter((t) => t.category === draft.category);
    const list = pool.length > 0 ? pool : WISH_TEMPLATES;
    const candidates = list.filter((t) => t.headline !== draft.headline);
    const chosen =
      candidates.length > 0
        ? candidates[Math.floor(Math.random() * candidates.length)]
        : list[0];

    onChange({
      ...draft,
      headline: chosen.headline,
      message: chosen.message,
      signOff: chosen.signOff,
    });
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await onDownloadPng();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section id="studio" className="border-b border-[#F4F0E8]/10 bg-[#0E1118] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#DFB468]">
              Personalization Studio
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-tight text-[#F4F0E8]"
              style={{ textWrap: 'balance' }}
            >
              Craft your New Year keepsake
            </h2>
          </div>

          {editingId && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="self-start text-xs font-medium text-[#A6A29A] underline underline-offset-4 transition-colors hover:text-[#F4F0E8] sm:self-auto cursor-pointer"
            >
              Start a fresh card
            </button>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editor Controls */}
          <div className="space-y-6 lg:col-span-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="wish-to"
                  className="block text-xs font-medium text-[#D6D1C7]"
                >
                  Friend&apos;s name
                </label>
                <input
                  id="wish-to"
                  type="text"
                  maxLength={80}
                  value={draft.to}
                  onChange={(e) => onChange({ ...draft, to: e.target.value })}
                  placeholder="e.g. Saran"
                  className="mt-2 w-full rounded-md border border-[#F4F0E8]/15 bg-[#13161E] px-3.5 py-2.5 text-sm text-[#F4F0E8] placeholder:text-[#78746C] focus:border-[#DFB468]"
                />
              </div>

              <div>
                <label
                  htmlFor="wish-from"
                  className="block text-xs font-medium text-[#D6D1C7]"
                >
                  Your name
                </label>
                <input
                  id="wish-from"
                  type="text"
                  maxLength={80}
                  value={draft.from}
                  onChange={(e) => onChange({ ...draft, from: e.target.value })}
                  placeholder="e.g. Divya"
                  className="mt-2 w-full rounded-md border border-[#F4F0E8]/15 bg-[#13161E] px-3.5 py-2.5 text-sm text-[#F4F0E8] placeholder:text-[#78746C] focus:border-[#DFB468]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="wish-category"
                  className="block text-xs font-medium text-[#D6D1C7]"
                >
                  Tone
                </label>
                <select
                  id="wish-category"
                  value={draft.category}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      category: e.target.value as Exclude<WishCategory, WishCategory.ALL>,
                    })
                  }
                  className="mt-2 w-full rounded-md border border-[#F4F0E8]/15 bg-[#13161E] px-3.5 py-2.5 text-sm text-[#F4F0E8] focus:border-[#DFB468]"
                >
                  {EDITABLE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="bg-[#13161E] text-[#F4F0E8]">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="wish-signoff"
                  className="block text-xs font-medium text-[#D6D1C7]"
                >
                  Sign-off
                </label>
                <select
                  id="wish-signoff"
                  value={draft.signOff}
                  onChange={(e) => onChange({ ...draft, signOff: e.target.value })}
                  className="mt-2 w-full rounded-md border border-[#F4F0E8]/15 bg-[#13161E] px-3.5 py-2.5 text-sm text-[#F4F0E8] focus:border-[#DFB468]"
                >
                  {SIGN_OFF_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#13161E] text-[#F4F0E8]">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="wish-headline"
                  className="block text-xs font-medium text-[#D6D1C7]"
                >
                  Card headline
                </label>
                <button
                  type="button"
                  onClick={handleShuffle}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DFB468] transition-colors hover:text-[#ECC67F] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                  Suggest wording
                </button>
              </div>
              <input
                id="wish-headline"
                type="text"
                maxLength={120}
                value={draft.headline}
                onChange={(e) => onChange({ ...draft, headline: e.target.value })}
                placeholder="Write a warm opening line"
                className="mt-2 w-full rounded-md border border-[#F4F0E8]/15 bg-[#13161E] px-3.5 py-2.5 text-sm text-[#F4F0E8] placeholder:text-[#78746C] focus:border-[#DFB468]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="wish-message"
                  className="block text-xs font-medium text-[#D6D1C7]"
                >
                  Personal message
                </label>
                <span className="font-mono text-xs tabular-nums text-[#78746C]">
                  {draft.message.length}/420
                </span>
              </div>
              <textarea
                id="wish-message"
                rows={4}
                maxLength={420}
                value={draft.message}
                onChange={(e) => onChange({ ...draft, message: e.target.value })}
                placeholder="Share a favorite memory, gratitude, or hope for 2027..."
                className="mt-2 w-full resize-none rounded-md border border-[#F4F0E8]/15 bg-[#13161E] px-3.5 py-3 text-sm leading-relaxed text-[#F4F0E8] placeholder:text-[#78746C] focus:border-[#DFB468]"
              />
            </div>

            {/* Card Edition Selector */}
            <div>
              <p className="text-xs font-medium text-[#D6D1C7]">Card edition</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {CARD_EDITIONS.map((edition) => {
                  const selected = draft.editionId === edition.id;
                  return (
                    <button
                      key={edition.id}
                      type="button"
                      onClick={() =>
                        onChange({
                          ...draft,
                          editionId: edition.id as CardEditionId,
                        })
                      }
                      aria-pressed={selected}
                      className={`group flex items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 cursor-pointer ${
                        selected
                          ? 'border-[#DFB468] bg-[#DFB468]/10 text-[#F4F0E8]'
                          : 'border-[#F4F0E8]/12 bg-[#13161E] text-[#A6A29A] hover:border-[#F4F0E8]/30 hover:text-[#F4F0E8]'
                      }`}
                    >
                      <span
                        className="h-7 w-7 shrink-0 overflow-hidden rounded border border-[#F4F0E8]/15"
                        style={{ background: edition.fallbackGradient }}
                      >
                        {edition.image && (
                          <img
                            src={edition.image}
                            alt=""
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        )}
                      </span>
                      <span className="truncate text-xs font-medium">{edition.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary & Secondary Action Bar */}
            <div className="flex flex-wrap items-center gap-3 border-t border-[#F4F0E8]/10 pt-6">
              <button
                type="button"
                onClick={onOpenReveal}
                className="inline-flex items-center gap-2 rounded-md bg-[#DFB468] px-5 py-2.5 text-sm font-semibold text-[#0B0D12] transition-colors duration-150 hover:bg-[#ECC67F] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                Preview Reveal
              </button>

              <button
                type="button"
                onClick={onCopyShareLink}
                className="inline-flex items-center gap-2 rounded-md border border-[#F4F0E8]/20 bg-transparent px-4 py-2.5 text-sm font-medium text-[#F4F0E8] transition-colors duration-150 hover:border-[#DFB468] hover:text-[#DFB468] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Link2 className="h-4 w-4" aria-hidden="true" />
                Copy Link
              </button>

              <button
                type="button"
                onClick={handleDownload}
                disabled={downloading}
                className="inline-flex items-center gap-2 rounded-md border border-[#F4F0E8]/20 bg-transparent px-4 py-2.5 text-sm font-medium text-[#F4F0E8] transition-colors duration-150 hover:border-[#DFB468] hover:text-[#DFB468] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {downloading ? 'Saving...' : 'Download PNG'}
              </button>

              <button
                type="button"
                onClick={onSaveWish}
                className="inline-flex items-center gap-2 rounded-md border border-[#F4F0E8]/20 bg-transparent px-4 py-2.5 text-sm font-medium text-[#F4F0E8] transition-colors duration-150 hover:border-[#DFB468] hover:text-[#DFB468] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Bookmark className="h-4 w-4" aria-hidden="true" />
                {editingId ? 'Update Saved' : 'Save Wish'}
              </button>
            </div>
          </div>

          {/* Live Greeting Card Preview */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between text-xs text-[#A6A29A]">
              <span>Live card preview</span>
              <span>Portrait keepsake · 4:5</span>
            </div>

            <WishCardVisual
              to={draft.to}
              from={draft.from}
              category={draft.category}
              headline={draft.headline}
              message={draft.message}
              signOff={draft.signOff}
              editionId={draft.editionId}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
