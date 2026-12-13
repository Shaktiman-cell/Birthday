import React from 'react';

interface HeaderProps {
  readingProgress: number;
  onOpenLetter: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  readingProgress,
  onOpenLetter,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F3]/92 backdrop-blur-md border-b border-[#1D1B18]/10">
      <div
        aria-hidden="true"
        className="h-[2px] bg-[#175676] transition-[width] duration-150 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, readingProgress))}%` }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-13 sm:h-14 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#prologue"
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#1D1B18] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#175676] rounded-sm"
        >
          For Laataa
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Story sections"
          className="hidden md:flex items-center gap-7 text-sm text-[#5C574F]"
        >
          <a
            href="#prologue"
            className="hover:text-[#1D1B18] hover:underline underline-offset-4 decoration-[#175676]/50 transition-colors whitespace-nowrap shrink-0"
          >
            Prologue
          </a>
          <a
            href="#our-world"
            className="hover:text-[#1D1B18] hover:underline underline-offset-4 decoration-[#175676]/50 transition-colors whitespace-nowrap shrink-0"
          >
            Our World
          </a>
          <a
            href="#the-letter"
            className="hover:text-[#1D1B18] hover:underline underline-offset-4 decoration-[#175676]/50 transition-colors whitespace-nowrap shrink-0"
          >
            The Letter
          </a>
        </nav>

        {/* Zone 3: Single primary touch-friendly action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenLetter}
            className="min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF8F3] bg-[#175676] hover:bg-[#124560] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#175676]"
          >
            Open Letter
          </button>
        </div>
      </div>
    </header>
  );
};
