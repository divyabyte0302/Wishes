import { Download, Link2, MailOpen, RotateCcw, Reply, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SharedWishPayload } from '../types/wishes';
import { WishCardVisual } from './WishCardVisual';

interface RevealModalProps {
  wish: SharedWishPayload | null;
  startSealed?: boolean;
  onClose: () => void;
  onTriggerBurst: () => void;
  onCopyLink: (wish: SharedWishPayload) => void;
  onDownloadPng: (wish: SharedWishPayload) => Promise<void>;
  onReply: (wish: SharedWishPayload) => void;
}

export function RevealModal({
  wish,
  startSealed = true,
  onClose,
  onTriggerBurst,
  onCopyLink,
  onDownloadPng,
  onReply,
}: RevealModalProps) {
  const [unwrapped, setUnwrapped] = useState(!startSealed);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    setUnwrapped(!startSealed);
    if (wish && !startSealed) {
      onTriggerBurst();
    }
  }, [wish, startSealed, onTriggerBurst]);

  useEffect(() => {
    if (!wish) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [wish, onClose]);

  if (!wish) return null;

  const handleUnwrap = () => {
    setUnwrapped(true);
    onTriggerBurst();
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await onDownloadPng(wish);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`New Year wish for ${wish.to || 'Friend'}`}
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#06070B]/88 p-4 backdrop-blur-md animate-fade-in overflow-y-auto"
    >
      <div className="relative my-auto w-full max-w-xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close card preview"
          className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#F4F0E8]/20 bg-[#13161E] text-[#F4F0E8] transition-colors hover:border-[#DFB468] hover:text-[#DFB468] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {!unwrapped ? (
          <div className="flex flex-col items-center rounded-xl border border-[#DFB468]/35 bg-[#12151E] px-8 py-14 text-center shadow-2xl animate-card-unfold">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#DFB468]/50 bg-[#DFB468]/10 text-[#DFB468] animate-gentle-float">
              <MailOpen className="h-7 w-7" aria-hidden="true" />
            </div>

            <p className="mt-7 text-xs font-medium tracking-wide text-[#DFB468]">
              A New Year Wish for 2027
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-[#F4F0E8]">
              Dear {wish.to || 'Friend'},
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A6A29A]">
              {wish.from || 'A friend'} sealed a personal note for you to open as we welcome
              the new year.
            </p>

            <button
              type="button"
              onClick={handleUnwrap}
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#DFB468] px-7 py-3 text-sm font-semibold text-[#0B0D12] transition-colors hover:bg-[#ECC67F] cursor-pointer"
            >
              Open Your Wish
            </button>
          </div>
        ) : (
          <div className="animate-card-unfold">
            <WishCardVisual
              to={wish.to}
              from={wish.from}
              category={wish.category}
              headline={wish.headline}
              message={wish.message}
              signOff={wish.signOff}
              editionId={wish.editionId}
            />

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={onTriggerBurst}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#F4F0E8]/20 bg-[#13161E] px-3.5 py-2 text-xs font-medium text-[#F4F0E8] transition-colors hover:border-[#DFB468] hover:text-[#DFB468] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Replay Burst
              </button>

              <button
                type="button"
                onClick={() => onCopyLink(wish)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#F4F0E8]/20 bg-[#13161E] px-3.5 py-2 text-xs font-medium text-[#F4F0E8] transition-colors hover:border-[#DFB468] hover:text-[#DFB468] whitespace-nowrap cursor-pointer"
              >
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                Copy Link
              </button>

              <button
                type="button"
                onClick={handleDownload}
                disabled={downloading}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#F4F0E8]/20 bg-[#13161E] px-3.5 py-2 text-xs font-medium text-[#F4F0E8] transition-colors hover:border-[#DFB468] hover:text-[#DFB468] disabled:opacity-60 whitespace-nowrap cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                {downloading ? 'Saving...' : 'Download PNG'}
              </button>

              <button
                type="button"
                onClick={() => onReply(wish)}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#DFB468] px-4 py-2 text-xs font-semibold text-[#0B0D12] transition-colors hover:bg-[#ECC67F] whitespace-nowrap cursor-pointer"
              >
                <Reply className="h-3.5 w-3.5" aria-hidden="true" />
                Write One Back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
