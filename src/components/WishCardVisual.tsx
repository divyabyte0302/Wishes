import { useEffect, useState } from 'react';
import { getEditionById } from '../data/wishes';
import { CardEditionId } from '../types/wishes';

interface WishCardVisualProps {
  to: string;
  from: string;
  category: string;
  headline: string;
  message: string;
  signOff: string;
  editionId: CardEditionId;
  compact?: boolean;
}

export function WishCardVisual({
  to,
  from,
  category,
  headline,
  message,
  signOff,
  editionId,
  compact = false,
}: WishCardVisualProps) {
  const edition = getEditionById(editionId);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [edition.image]);

  const showImage = Boolean(edition.image) && !imgFailed;

  return (
    <article
      className={`relative overflow-hidden rounded-xl ${edition.bgClass} ${
        compact ? 'min-h-[380px] p-5' : 'min-h-[460px] p-6 sm:p-8'
      } flex flex-col justify-between shadow-2xl`}
      style={{
        background: !showImage ? edition.fallbackGradient : undefined,
        border: `1px solid ${edition.borderHex}`,
      }}
    >
      {/* Background photographic layer */}
      {showImage && edition.image && (
        <>
          <img
            src={edition.image}
            alt={edition.name}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700"
          />
          <div className={`absolute inset-0 ${edition.scrimClass}`} aria-hidden="true" />
        </>
      )}

      {/* Subtle inner letterpress frame */}
      <div
        className="pointer-events-none absolute inset-3.5 rounded-lg"
        style={{ border: `1px solid ${edition.borderHex}` }}
        aria-hidden="true"
      />

      {/* Top card metadata */}
      <div className="relative z-10 flex items-center justify-between gap-3 px-2 pt-2">
        <span
          className="text-xs font-medium tracking-wide"
          style={{ color: edition.accentHex }}
        >
          2027 <span aria-hidden="true">·</span> {category}
        </span>
        <span
          className="font-display text-base italic"
          style={{ color: edition.mutedHex }}
        >
          {edition.name}
        </span>
      </div>

      {/* Main greeting body */}
      <div className="relative z-10 mx-auto flex max-w-md flex-col items-center px-3 py-6 text-center">
        <p
          className="font-display text-lg italic"
          style={{ color: edition.mutedHex }}
        >
          For {to.trim() || 'My Dear Friend'}
        </p>

        <div
          className="my-3.5 h-px w-14"
          style={{ backgroundColor: edition.borderHex }}
          aria-hidden="true"
        />

        <h3
          className={`font-display font-semibold leading-[1.12] tracking-tight ${
            compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-[2.15rem]'
          }`}
          style={{ color: edition.textHex, textWrap: 'balance' }}
        >
          {headline.trim() || 'Wishing you a bright 2027'}
        </h3>

        <p
          className={`mt-4 leading-[1.7] ${
            compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-[15px]'
          }`}
          style={{
            color: edition.isLight ? '#332E27' : '#EAE4D9',
          }}
        >
          {message.trim() ||
            'May the coming year bring you quiet mornings, loud laughter, and new memories worth keeping.'}
        </p>
      </div>

      {/* Sender sign-off */}
      <div className="relative z-10 flex flex-col items-center px-2 pb-2 text-center">
        <p
          className="font-display text-base italic"
          style={{ color: edition.mutedHex }}
        >
          {signOff.trim() || 'With all my love'}
        </p>
        <p
          className="mt-0.5 font-display text-2xl font-semibold"
          style={{ color: edition.accentHex }}
        >
          {from.trim() || 'Your Friend'}
        </p>
      </div>
    </article>
  );
}
