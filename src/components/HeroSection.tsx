import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HERO_IMAGE } from '../data/wishes';

interface HeroSectionProps {
  onCreateClick: () => void;
  onBrowseClick: () => void;
}

interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  arrived: boolean;
}

function getCountdown(): CountdownState {
  const target = new Date('2027-01-01T00:00:00').getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return {
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      arrived: true,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    arrived: false,
  };
}

export function HeroSection({ onCreateClick, onBrowseClick }: HeroSectionProps) {
  const [countdown, setCountdown] = useState<CountdownState>(getCountdown);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="top" className="border-b border-[#F4F0E8]/10 bg-[#0B0D12]">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-10 lg:pt-16 lg:pb-14">
        {/* Split-screen editorial hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[#DFB468]">
              New Year&apos;s Eve <span aria-hidden="true">·</span> Edition 2027
            </p>

            <h1
              className="mt-5 font-display text-[clamp(2.5rem,4.8vw,4.1rem)] font-semibold leading-[1.06] tracking-tight text-[#F4F0E8]"
              style={{ textWrap: 'balance' }}
            >
              Send warm wishes to the friends who made this year brighter.
            </h1>

            <p className="mt-6 max-w-lg text-[15px] leading-[1.68] text-[#B8B3AA]">
              Choose a thoughtful message, pair it with an atmospheric card edition, and
              share a personalized keepsake link your friends can unwrap with celebratory
              confetti.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onCreateClick}
                className="inline-flex items-center gap-2 rounded-md bg-[#DFB468] px-6 py-3 text-sm font-semibold text-[#0B0D12] transition-colors duration-150 hover:bg-[#ECC67F] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Create a Personal Card
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onBrowseClick}
                className="border-b border-[#F4F0E8]/35 pb-1 text-sm font-medium text-[#F4F0E8] transition-colors duration-150 hover:border-[#DFB468] hover:text-[#DFB468] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Browse Wish Gallery
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-[#F4F0E8]/12 sm:min-h-[380px] lg:min-h-[440px]"
              style={{
                background: 'linear-gradient(135deg, #1a1612 0%, #0e131e 100%)',
              }}
            >
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Friends holding golden sparklers beside champagne flutes overlooking midnight city lights"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <span className="font-display text-5xl italic text-[#DFB468]">2027</span>
                  <p className="mt-2 text-sm text-[#B8B3AA]">Midnight Celebration</p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B10]/85 via-[#090B10]/20 to-transparent" />
              <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-xs font-medium text-[#DFB468]">Midnight keepsake</p>
                  <p className="mt-1 font-display text-xl italic text-[#F4F0E8]">
                    For the ones worth raising a glass to
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#E5E0D6]/85 whitespace-nowrap shrink-0">
                  31 Dec 2026
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width live countdown strip directly below hero split */}
        <div className="mt-10 border-t border-[#F4F0E8]/12 pt-8">
          {countdown.arrived ? (
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <p className="font-display text-2xl font-medium text-[#DFB468]">
                Happy New Year 2027
              </p>
              <p className="text-sm text-[#A6A29A]">
                A brand new chapter has begun. Send a wish to someone you appreciate today.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:divide-x sm:divide-[#F4F0E8]/10">
              <div className="sm:pr-6">
                <p className="font-mono text-3xl font-medium tabular-nums text-[#F4F0E8] lg:text-4xl">
                  {countdown.days}
                </p>
                <p className="mt-1 text-xs text-[#A6A29A]">Days until 2027</p>
              </div>
              <div className="sm:px-6">
                <p className="font-mono text-3xl font-medium tabular-nums text-[#F4F0E8] lg:text-4xl">
                  {countdown.hours}
                </p>
                <p className="mt-1 text-xs text-[#A6A29A]">Hours</p>
              </div>
              <div className="sm:px-6">
                <p className="font-mono text-3xl font-medium tabular-nums text-[#F4F0E8] lg:text-4xl">
                  {countdown.minutes}
                </p>
                <p className="mt-1 text-xs text-[#A6A29A]">Minutes</p>
              </div>
              <div className="sm:pl-6">
                <p className="font-mono text-3xl font-medium tabular-nums text-[#DFB468] lg:text-4xl">
                  {countdown.seconds}
                </p>
                <p className="mt-1 text-xs text-[#A6A29A]">Seconds</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
