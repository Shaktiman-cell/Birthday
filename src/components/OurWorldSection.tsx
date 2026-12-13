import React, { useState } from 'react';
import { SHARED_PLACES } from '../data/storyData';

export const OurWorldSection: React.FC = () => {
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="our-world"
      className="py-12 sm:py-18 border-b border-[#1D1B18]/10 bg-[#F4EFE6]/45"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="max-w-xl pb-6 border-b border-[#1D1B18]/12">
          <p className="text-xs tracking-[0.16em] uppercase text-[#5C574F] mb-1.5">
            Three Places <span aria-hidden="true" className="mx-1.5">·</span> Written for Laataa
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1D1B18] [text-wrap:balance]">
            Our Home, Our Shop &amp; Our Morning View
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SHARED_PLACES.map((place) => {
            const isOpen = openNoteId === place.id;
            const hasFailed = failedImages[place.id];

            return (
              <article
                key={place.id}
                className="manuscript-sheet border border-[#1D1B18]/12 p-3 sm:p-4 rounded-2xl shadow-xs flex flex-col justify-between"
              >
                <div>
                  {/* Framed Painting */}
                  <div className="overflow-hidden rounded-xl bg-[#EBE6DC] aspect-[4/5]">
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
                      <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#EBE6DC]">
                        <p className="font-display italic text-xl text-[#1D1B18]">
                          {place.roleTitle}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Short Poetic Dostoevsky Text */}
                  <div className="px-1 pt-4">
                    <div className="flex items-baseline gap-2 text-xs tracking-[0.14em] uppercase text-[#5C574F]">
                      <span
                        className="font-display italic text-base normal-case tracking-normal font-semibold"
                        style={{ color: place.accentHex }}
                      >
                        {place.plateNumber}.
                      </span>
                      <span>{place.roleTitle}</span>
                    </div>

                    <h3 className="mt-1.5 font-display text-2xl font-medium leading-snug text-[#1D1B18]">
                      {place.poeticHeading}
                    </h3>

                    <p className="mt-3 text-[0.95rem] leading-[1.75] text-[#2A2722] first-letter:font-display first-letter:text-4xl first-letter:font-semibold first-letter:float-left first-letter:mr-2.5 first-letter:mt-0.5 first-letter:leading-none first-letter:text-[#175676]">
                      {place.poeticProse}
                    </p>
                  </div>
                </div>

                {/* Touch-friendly whispered note toggle */}
                <div className="px-1 mt-4 pt-3 border-t border-[#1D1B18]/10">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenNoteId((prev) =>
                        prev === place.id ? null : place.id
                      )
                    }
                    className="min-h-[44px] w-full flex items-center justify-between text-left text-xs tracking-[0.12em] uppercase font-medium text-[#175676] hover:text-[#124560] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#175676] rounded-md"
                  >
                    <span>
                      {isOpen ? 'Hide Whisper' : `Whisper from ${place.roleTitle}`}
                    </span>
                    <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>

                  {isOpen && (
                    <p className="mt-1 mb-2 p-3 rounded-lg bg-[#FAF8F3] border border-[#1D1B18]/10 text-sm italic leading-relaxed text-[#3A3630]">
                      “{place.whisperedNote}”
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
