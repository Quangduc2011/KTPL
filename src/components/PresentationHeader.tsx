import { useState } from 'react';
import { ChevronDown, Maximize2, Minimize2, X } from 'lucide-react';
import { PRESENTATION_SLIDES, formatSlideCounter } from '../utils/slideDeck';

interface PresentationHeaderProps {
  currentIndex: number;
  isFullscreen: boolean;
  onSelectSlide: (index: number) => void;
  onToggleFullscreen: () => void;
}

export default function PresentationHeader({
  currentIndex,
  isFullscreen,
  onSelectSlide,
  onToggleFullscreen,
}: PresentationHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const currentSlide = PRESENTATION_SLIDES[currentIndex];
  const totalSlides = PRESENTATION_SLIDES.length;
  const counterLabel = formatSlideCounter(currentIndex, totalSlides);
  const progressPercent = Math.round(((currentIndex + 1) / totalSlides) * 100);

  return (
    <header className="relative z-40 shrink-0 border-b border-[#C49A55]/25 bg-[#10100E]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setDrawerOpen(false);
            onSelectSlide(0);
          }}
          className="whitespace-nowrap shrink-0 font-serif text-base font-bold tracking-[0.14em] text-[#E4C789] transition-colors hover:text-[#EDE5D5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C49A55] sm:text-lg"
        >
          VIETHIST AI
        </button>

        {/* Zone 2: Active Slide Context & Quick Index Jump */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="slide-index-popover"
            className="inline-flex min-h-[38px] max-w-full items-center gap-2 border border-[#C49A55]/30 bg-[#171410] px-3 py-1.5 text-xs font-medium text-[#EDE5D5] transition-colors hover:border-[#C49A55] hover:text-[#E4C789] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49A55]"
          >
            <span className="shrink-0 whitespace-nowrap font-serif font-bold tabular-nums text-[#E4C789]">
              {counterLabel}
            </span>
            <span aria-hidden="true" className="shrink-0 text-[#C49A55]/45">
              ·
            </span>
            <span className="max-w-[130px] truncate sm:max-w-[260px]">
              {currentSlide.title}
            </span>
            {drawerOpen ? (
              <X className="h-3.5 w-3.5 shrink-0 text-[#C49A55]" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#C49A55]" />
            )}
          </button>
        </div>

        {/* Zone 3: Fullscreen Presentation Toggle */}
        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Thoát chế độ toàn màn hình' : 'Bật chế độ toàn màn hình'}
          className="inline-flex min-h-[38px] shrink-0 items-center gap-2 border border-[#C49A55]/45 bg-[#1B1712] px-3 py-1.5 text-xs font-semibold tracking-wider text-[#E4C789] transition-colors hover:border-[#E4C789] hover:bg-[#C49A55] hover:text-[#10100E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C789] whitespace-nowrap"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Thu nhỏ</span>
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Toàn màn hình</span>
            </>
          )}
        </button>
      </div>

      {/* Slide Table of Contents Drawer */}
      {drawerOpen && (
        <nav
          id="slide-index-popover"
          aria-label="Mục lục các slide thuyết trình"
          className="absolute inset-x-0 top-14 z-50 max-h-[75dvh] overflow-y-auto border-b border-[#C49A55]/35 bg-[#10100E]/98 px-4 py-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-md sm:px-6 lg:px-8"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {PRESENTATION_SLIDES.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => {
                    onSelectSlide(idx);
                    setDrawerOpen(false);
                  }}
                  aria-current={isActive ? 'step' : undefined}
                  className={`flex min-h-[44px] items-center gap-3 border px-3.5 py-2 text-left transition-colors ${
                    isActive
                      ? 'border-[#E4C789] bg-[#241C14] text-[#E4C789]'
                      : 'border-[#C49A55]/20 bg-[#171410] text-[#EDE5D5]/85 hover:border-[#C49A55]/60 hover:text-[#EDE5D5]'
                  }`}
                >
                  <span className="font-serif text-sm font-bold tabular-nums text-[#C49A55]">
                    {slide.number}
                  </span>
                  <span className="truncate text-xs font-medium sm:text-sm">
                    {slide.title}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Continuous Slide Progress Hairline */}
      <div
        aria-hidden="true"
        className="h-0.5 w-full bg-[#38291D]/55"
      >
        <div
          className="h-full bg-[#C49A55] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </header>
  );
}
