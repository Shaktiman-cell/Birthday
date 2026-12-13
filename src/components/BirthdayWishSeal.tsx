import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Stamp } from 'lucide-react';
import {
  CLOSING_LINE,
  SEALED_LETTER,
  SHARED_PLACES,
} from '../data/storyData';

interface BirthdayWishSealProps {
  isUnsealed: boolean;
  onUnseal: () => void;
}

export const BirthdayWishSeal: React.FC<BirthdayWishSealProps> = ({
  isUnsealed,
  onUnseal,
}) => {
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(
    SHARED_PLACES[0].id
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const selectedPlace =
    SHARED_PLACES.find((p) => p.id === selectedPlaceId) ?? SHARED_PLACES[0];

  return (
    <section id="the-letter" className="py-12 sm:py-18">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Heading */}
        <div className="text-center max-w-xl mx-auto">
          <p className="text-xs tracking-[0.16em] uppercase text-[#5C574F] mb-1.5">
            Epilogue <span aria-hidden="true" className="mx-1.5">·</span> Held Between Our Images
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1D1B18] [text-wrap:balance]">
            The Birthday Letter for Laataa
          </h2>
        </div>

        {/* Letter Framed Around Our 3 Images */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3-Image Triptych Strip Surrounding the Letter */}
          <aside
            aria-label="Our Home, Our Shop, and Our Daily Morning View"
            className="lg:col-span-4"
          >
            <div className="manuscript-sheet border border-[#1D1B18]/12 p-3 sm:p-4 rounded-2xl h-full flex flex-col justify-between">
              <div>
                <p className="text-xs tracking-[0.14em] uppercase text-[#5C574F] pb-2.5 border-b border-[#1D1B18]/10">
                  Our Three Worlds
                </p>

                <div className="mt-3 grid grid-cols-3 lg:grid-cols-1 gap-2.5">
                  {SHARED_PLACES.map((place) => {
                    const isActive = selectedPlaceId === place.id;
                    const hasFailed = failedImages[place.id];

                    return (
                      <button
                        key={place.id}
                        type="button"
                        onClick={() => setSelectedPlaceId(place.id)}
                        className={`min-h-[44px] text-left p-1.5 sm:p-2 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#175676] ${
                          isActive
                            ? 'bg-[#FAF8F3] border-[#175676]/55'
                            : 'bg-[#FAF8F3]/60 border-[#1D1B18]/10 hover:border-[#1D1B18]/25'
                        }`}
                      >
                        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2 sm:gap-3">
                          <div className="w-full lg:w-16 aspect-square overflow-hidden rounded-lg bg-[#EBE6DC] shrink-0">
                            {!hasFailed ? (
                              <img
                                src={place.imagePath}
                                alt={place.imageAlt}
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setFailedImages((prev) => ({
                                    ...prev,
                                    [place.id]: true,
                                  }))
                                }
                                className="w-full h-full object-cover object-center"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[10px] text-[#5C574F] p-1 text-center">
                                {place.roleTitle}
                              </div>
                            )}
                          </div>

                          <div className="min-w-0 px-0.5">
                            <p className="text-[10px] tracking-[0.1em] uppercase text-[#8C857B]">
                              {place.plateNumber}
                            </p>
                            <p className="font-display text-sm sm:text-base font-medium text-[#1D1B18] leading-tight truncate">
                              {place.roleTitle}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#1D1B18]/10">
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#175676] font-medium">
                  {selectedPlace.roleTitle}
                </p>
                <p className="mt-1 text-sm italic leading-relaxed text-[#3A3630]">
                  “{selectedPlace.whisperedNote}”
                </p>
              </div>
            </div>
          </aside>

          {/* Sealed / Unfolded Birthday Letter */}
          <div className="lg:col-span-8 flex flex-col">
            {!isUnsealed ? (
              <div className="manuscript-sheet border border-[#1D1B18]/15 p-7 sm:p-12 rounded-2xl text-center flex-1 flex flex-col items-center justify-center shadow-xs">
                <div className="mx-auto w-18 h-18 flex items-center justify-center">
                  <svg
                    viewBox="0 0 80 80"
                    className="w-18 h-18"
                    aria-hidden="true"
                  >
                    <circle
                      cx="40"
                      cy="40"
                      r="34"
                      fill="#A65E5E"
                      stroke="#844343"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="26"
                      fill="none"
                      stroke="#FAF8F3"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                    <text
                      x="40"
                      y="48"
                      textAnchor="middle"
                      fill="#FAF8F3"
                      fontFamily="Cormorant Garamond, Georgia, serif"
                      fontSize="28"
                      fontStyle="italic"
                      fontWeight="600"
                    >
                      L
                    </text>
                  </svg>
                </div>

                <p className="mt-5 font-display text-2xl sm:text-3xl italic text-[#1D1B18]">
                  Sealed for Laataa
                </p>
                <p className="mt-2 text-sm text-[#5C574F] max-w-sm mx-auto leading-relaxed">
                  Tap below to open your birthday letter kept beside our home, our shop, and our morning bridge.
                </p>

                <button
                  type="button"
                  onClick={onUnseal}
                  className="mt-6 min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[#A65E5E] hover:bg-[#8C4B4B] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#A65E5E]"
                >
                  <Stamp className="w-4 h-4" aria-hidden="true" />
                  <span>Break the Seal &amp; Read</span>
                </button>
              </div>
            ) : (
              <motion.article
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="manuscript-sheet border border-[#1D1B18]/15 p-6 sm:p-10 rounded-2xl flex-1 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#1D1B18]/10">
                    <span className="font-display italic text-2xl text-[#175676]">
                      {SEALED_LETTER.salutation}
                    </span>
                    <span className="text-[11px] tracking-[0.12em] uppercase text-[#8C857B]">
                      {SEALED_LETTER.dateLine}
                    </span>
                  </div>

                  <div className="mt-5 space-y-4 text-[0.98rem] sm:text-base leading-[1.78] text-[#2A2722]">
                    {SEALED_LETTER.paragraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className={
                          idx === 0
                            ? 'first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:leading-none first-letter:text-[#A65E5E]'
                            : ''
                        }
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#1D1B18]/10 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm italic text-[#5C574F]">
                      {SEALED_LETTER.signOff}
                    </p>
                    <p className="mt-0.5 font-display text-2xl italic font-semibold text-[#1D1B18]">
                      {SEALED_LETTER.signature}
                    </p>
                  </div>
                  <p className="text-xs tracking-[0.12em] uppercase text-[#8C857B]">
                    Happy Birthday
                  </p>
                </div>
              </motion.article>
            )}
          </div>
        </div>

        {/* Playful Closing Line at the Very End */}
        <div className="relative overflow-hidden rounded-2xl border border-[#1D1B18]/12 manuscript-sheet p-6 sm:p-8 text-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-15"
            style={{
              background:
                'radial-gradient(circle at 50% 0%, #D98A5F 0%, transparent 70%)',
            }}
          />
          <p className="relative font-display text-xl sm:text-2xl font-semibold tracking-wide leading-snug text-[#1D1B18] [text-wrap:balance]">
            {CLOSING_LINE}
          </p>
        </div>
      </div>
    </section>
  );
};
