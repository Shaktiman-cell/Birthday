import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OurWorldSection } from './components/OurWorldSection';
import { BirthdayWishSeal } from './components/BirthdayWishSeal';

export default function App() {
  const [readingProgress, setReadingProgress] = useState(0);
  const [isLetterUnsealed, setIsLetterUnsealed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadingProgress(0);
        return;
      }
      setReadingProgress(Math.min(100, Math.round((scrollTop / docHeight) * 100)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenLetter = () => {
    setIsLetterUnsealed(true);
    scrollToSection('the-letter');
  };

  return (
    <div className="min-h-screen paper-texture text-[#1D1B18] flex flex-col">
      <Header
        readingProgress={readingProgress}
        onOpenLetter={handleOpenLetter}
      />

      <main className="flex-1">
        <HeroSection
          onBeginReading={() => scrollToSection('our-world')}
          onOpenLetter={handleOpenLetter}
        />

        <OurWorldSection />

        <BirthdayWishSeal
          isUnsealed={isLetterUnsealed}
          onUnseal={() => setIsLetterUnsealed(true)}
        />
      </main>

      <footer className="border-t border-[#1D1B18]/10 bg-[#FAF8F3]/90 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5C574F]">
          <p className="italic">
            Written for Laataa <span aria-hidden="true" className="mx-1.5">·</span> Our Home, Our Shop &amp; Every Morning View
          </p>
          <a
            href="#prologue"
            className="min-h-[44px] inline-flex items-center hover:text-[#1D1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Back to Top
          </a>
        </div>
      </footer>
    </div>
  );
}
