import { useState } from 'react';
import { MEMORY_MOMENTS } from '../data/wishes';

export function MemoriesSection() {
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  return (
    <section id="memories" className="border-b border-[#F4F0E8]/10 bg-[#0B0D12] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#DFB468]">
            Year in Reflection
          </p>
          <h2
            className="mt-3 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-tight text-[#F4F0E8]"
            style={{ textWrap: 'balance' }}
          >
            Three small reasons to be grateful tonight
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {MEMORY_MOMENTS.map((moment) => {
            const showImg = !failed[moment.id];
            return (
              <figure key={moment.id} className="flex flex-col">
                <div
                  className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#F4F0E8]/10"
                  style={{
                    background: 'linear-gradient(135deg, #171a24 0%, #0d0f15 100%)',
                  }}
                >
                  {showImg ? (
                    <img
                      src={moment.image}
                      alt={moment.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailed((prev) => ({ ...prev, [moment.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-6 text-center">
                      <span className="font-display text-2xl italic text-[#DFB468]">
                        {moment.title}
                      </span>
                    </div>
                  )}
                </div>

                <figcaption className="mt-5">
                  <p className="text-xs text-[#DFB468]">{moment.caption}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F0E8]">
                    {moment.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#A6A29A]">
                    {moment.note}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
