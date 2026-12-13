import React, { useState } from 'react';
import { ArrowDown, Feather } from 'lucide-react';
import { HERO_COPY } from '../data/storyData';

interface HeroSectionProps {
  onBeginReading: () => void;
  onOpenLetter: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBeginReading,
  onOpenLetter,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="prologue"
      className="relative overflow-hidden border-b border-[#1D1B18]/10"
    >
      {/* White-paper atmospheric veil over the meadow painting */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {!imgFailed && (
          <img
            src="/assets/aistudio/image_388bef4a.png"
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center opacity-22"
          />
        )}
        <div className="absolute inset-0 sky-veil" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-stretch">
          {/* Framed Plate first on mobile? Keep headline first for immediate orientation, compact image right below */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs tracking-[0.16em] uppercase text-[#5C574F] mb-3">
              {HERO_COPY.kicker}
            </p>

            <h1 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] tracking-tight text-[#1D1B18] [text-wrap:balance]">
              {HERO_COPY.title}
            </h1>

            <p className="mt-4 text-base leading-[1.7] text-[#3A3630] max-w-xl">
              {HERO_COPY.subtitle}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onBeginReading}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FAF8F3] bg-[#1D1B18] hover:bg-[#175676] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#175676]"
              >
                <span>Begin Reading</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenLetter}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#1D1B18] border border-[#1D1B18]/20 hover:border-[#175676] hover:text-[#175676] bg-[#FDFCF9]/90 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#175676]"
              >
                <Feather className="w-4 h-4" aria-hidden="true" />
                <span>Open Birthday Letter</span>
              </button>
            </div>
          </div>

          {/* Framed Meadow & Swing Plate */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="manuscript-sheet border border-[#1D1B18]/12 p-2.5 sm:p-3 rounded-2xl shadow-xs flex-1 flex flex-col">
              <div className="relative overflow-hidden rounded-xl bg-[#EBE6DC] aspect-[4/5] lg:aspect-auto lg:flex-1 lg:min-h-[380px]">
                {!imgFailed ? (
                  <img
                    src="/assets/aistudio/image_388bef4a.png"
                    alt="Painted meadow with a whitewashed cottage, old tree with wooden swing, and towering clouds"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#EBE6DC]">
                    <p className="font-display italic text-2xl text-[#1D1B18]">
                      For Laataa
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="pt-2.5 px-1 text-xs italic text-[#5C574F] leading-snug">
                The Meadow &amp; Swing — Where the clouds kept watch until your birthday.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Short Epigraph */}
        <div className="mt-10 pt-7 border-t border-[#1D1B18]/10 max-w-2xl mx-auto text-center">
          <blockquote className="font-display italic text-xl sm:text-2xl leading-[1.4] text-[#1D1B18]">
            {HERO_COPY.epigraphQuote}
          </blockquote>
          <p className="mt-3 text-xs tracking-[0.12em] uppercase text-[#5C574F]">
            {HERO_COPY.epigraphSource}
          </p>
        </div>
      </div>
    </section>
  );
};
