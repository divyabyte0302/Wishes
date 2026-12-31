import { ArrowUpRight, Copy, Pencil, Trash2 } from 'lucide-react';
import { getEditionById } from '../data/wishes';
import { CustomWish } from '../types/wishes';
import { formatShortDate } from '../utils/shareAndExport';

interface SavedWishesSectionProps {
  wishes: CustomWish[];
  onOpen: (wish: CustomWish) => void;
  onCopyLink: (wish: CustomWish) => void;
  onEdit: (wish: CustomWish) => void;
  onDelete: (id: string) => void;
  onStartNew: () => void;
}

export function SavedWishesSection({
  wishes,
  onOpen,
  onCopyLink,
  onEdit,
  onDelete,
  onStartNew,
}: SavedWishesSectionProps) {
  return (
    <section id="saved" className="bg-[#0E1118] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#DFB468]">
              Your Library
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-tight text-[#F4F0E8]"
              style={{ textWrap: 'balance' }}
            >
              Saved wishes for your circle
            </h2>
          </div>

          <p className="text-xs text-[#A6A29A]">
            Stored privately in this browser
          </p>
        </div>

        {wishes.length === 0 ? (
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#F4F0E8]/10 bg-[#13161E] p-8 sm:flex-row sm:items-center">
            <div className="max-w-lg">
              <h3 className="font-display text-2xl font-semibold text-[#F4F0E8]">
                No saved wishes yet
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A6A29A]">
                Personalize a card in the studio and click &ldquo;Save Wish&rdquo; to keep
                a handy list of every link you want to send before midnight.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartNew}
              className="rounded-md bg-[#DFB468] px-5 py-2.5 text-sm font-semibold text-[#0B0D12] transition-colors hover:bg-[#ECC67F] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open the Studio
            </button>
          </div>
        ) : (
          <div className="mt-10 divide-y divide-[#F4F0E8]/10 rounded-xl border border-[#F4F0E8]/10 bg-[#13161E]">
            {wishes.map((wish) => {
              const edition = getEditionById(wish.editionId);
              return (
                <div
                  key={wish.id}
                  className="flex flex-col gap-5 p-6 transition-colors hover:bg-[#171B25] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#A6A29A]">
                      <span>To {wish.to || 'Friend'}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{wish.category}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{edition.name}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="tabular-nums">{formatShortDate(wish.createdAt)}</span>
                    </p>
                    <h3 className="mt-1.5 truncate font-display text-2xl font-semibold text-[#F4F0E8]">
                      {wish.headline}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-sm text-[#B8B3AA]">
                      {wish.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpen(wish)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#DFB468] px-3.5 py-2 text-xs font-semibold text-[#0B0D12] transition-colors hover:bg-[#ECC67F] whitespace-nowrap cursor-pointer"
                    >
                      Open
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onCopyLink(wish)}
                      aria-label={`Copy share link for ${wish.to || 'friend'}`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#F4F0E8]/15 px-3 py-2 text-xs font-medium text-[#D6D1C7] transition-colors hover:border-[#DFB468] hover:text-[#DFB468] whitespace-nowrap cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Link
                    </button>

                    <button
                      type="button"
                      onClick={() => onEdit(wish)}
                      aria-label={`Edit wish for ${wish.to || 'friend'}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#F4F0E8]/15 text-[#D6D1C7] transition-colors hover:border-[#DFB468] hover:text-[#DFB468] cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(wish.id)}
                      aria-label={`Delete wish for ${wish.to || 'friend'}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#F4F0E8]/15 text-[#A6A29A] transition-colors hover:border-rose-400/50 hover:text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
