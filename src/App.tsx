/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PresentationHeader from './components/PresentationHeader';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import HistoryContextSection from './components/HistoryContextSection';
import BattleStagesSection from './components/BattleStagesSection';
import MilitaryArtSection from './components/MilitaryArtSection';
import OutcomeSection from './components/OutcomeSection';
import AiHighlightsSection from './components/AiHighlightsSection';
import FeasibilitySection from './components/FeasibilitySection';
import SharkTankSection from './components/SharkTankSection';
import LegalModelSection from './components/LegalModelSection';
import VisionRoadmapSection from './components/VisionRoadmapSection';
import QuizSection from './components/QuizSection';
import CinemaSection from './components/CinemaSection';
import TeamSection from './components/TeamSection';
import ClosingSlide from './components/ClosingSlide';
import {
  PRESENTATION_SLIDES,
  clampSlideIndex,
  findSlideIndexById,
  getNextSlideIndex,
  getPrevSlideIndex,
  resolveSlideKeyAction,
} from './utils/slideDeck';

const QUIZ_SLIDE_INDEX = findSlideIndexById(PRESENTATION_SLIDES, 'trac-nghiem');
const CINEMA_SLIDE_INDEX = findSlideIndexById(PRESENTATION_SLIDES, 'phong-chieu');

function isInteractiveElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  if (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    tag === 'BUTTON' ||
    tag === 'A' ||
    tag === 'VIDEO'
  ) {
    return true;
  }
  if (target.isContentEditable) {
    return true;
  }
  return Boolean(
    target.closest('button, a, input, textarea, select, video, [role="radio"], [role="tab"]')
  );
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const totalSlides = PRESENTATION_SLIDES.length;
  const activeSlide = PRESENTATION_SLIDES[currentIndex];

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const clamped = clampSlideIndex(nextIdx, totalSlides);
      setCurrentIndex((prev) => {
        if (clamped === prev) {
          return prev;
        }
        setDirection(clamped > prev ? 1 : -1);
        return clamped;
      });
    },
    [totalSlides]
  );

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => {
      const next = getNextSlideIndex(prev, totalSlides);
      if (next !== prev) {
        setDirection(1);
      }
      return next;
    });
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => {
      const next = getPrevSlideIndex(prev, totalSlides);
      if (next !== prev) {
        setDirection(-1);
      }
      return next;
    });
  }, [totalSlides]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen?.();
    } else {
      void document.exitFullscreen?.();
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isInteractive =
        isInteractiveElement(e.target) || isInteractiveElement(document.activeElement);
      const action = resolveSlideKeyAction({
        key: e.key,
        isInteractiveTarget: isInteractive,
      });

      if (action === 'none') {
        return;
      }

      e.preventDefault();
      if (action === 'next') {
        goNext();
      } else if (action === 'prev') {
        goPrev();
      } else if (action === 'first') {
        goToSlide(0);
      } else if (action === 'last') {
        goToSlide(totalSlides - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, goToSlide, totalSlides]);

  const isQuizActive = currentIndex === QUIZ_SLIDE_INDEX;
  const isCinemaActive = currentIndex === CINEMA_SLIDE_INDEX;

  const renderAnimatedStatelessSlide = () => {
    switch (activeSlide.id) {
      case 'trang-bia':
        return (
          <HeroSection
            onStart={goNext}
            onGoToCinema={() => goToSlide(CINEMA_SLIDE_INDEX)}
          />
        );
      case 'gioi-thieu':
        return <AboutSection />;
      case 'boi-canh':
        return <HistoryContextSection />;
      case 'dien-bien':
        return <BattleStagesSection />;
      case 'nghe-thuat':
        return <MilitaryArtSection />;
      case 'ket-qua':
        return <OutcomeSection />;
      case 'diem-nhan-ai':
        return <AiHighlightsSection />;
      case 'tinh-kha-thi':
        return <FeasibilitySection />;
      case 'shark-tank':
        return <SharkTankSection />;
      case 'phap-ly':
        return <LegalModelSection />;
      case 'tam-nhin':
        return <VisionRoadmapSection />;
      case 'thanh-vien':
        return <TeamSection />;
      case 'ket-thuc':
        return <ClosingSlide onRestart={() => goToSlide(0)} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-dvh w-screen flex-col overflow-hidden bg-[#10100E] text-[#EDE5D5]">
      <PresentationHeader
        currentIndex={currentIndex}
        isFullscreen={isFullscreen}
        onSelectSlide={goToSlide}
        onToggleFullscreen={toggleFullscreen}
      />

      <main className="relative min-h-0 flex-1 overflow-hidden">
        {/* Persistent Quiz Slide (Preserves answers, feedback & results when switching slides) */}
        <div
          aria-hidden={!isQuizActive}
          className={isQuizActive ? 'h-full w-full' : 'hidden'}
        >
          <QuizSection onGoToCinema={() => goToSlide(CINEMA_SLIDE_INDEX)} />
        </div>

        {/* Persistent Cinema Slide (Preserves loaded video file & playback timestamp across slides) */}
        <div
          aria-hidden={!isCinemaActive}
          className={isCinemaActive ? 'h-full w-full' : 'hidden'}
        >
          <CinemaSection />
        </div>

        {/* Animated Standard Slides */}
        {!isQuizActive && !isCinemaActive && (
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeSlide.id}
              custom={direction}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, x: direction > 0 ? 28 : -28 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, x: direction > 0 ? -28 : 28 }
              }
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full"
            >
              {renderAnimatedStatelessSlide()}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Side Presenter Prev/Next Arrow Controls */}
        {currentIndex > 0 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Chuyển về slide trước"
            className="absolute left-2 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#C49A55]/45 bg-[#10100E]/85 text-[#E4C789] backdrop-blur-sm transition-colors hover:border-[#E4C789] hover:bg-[#C49A55] hover:text-[#10100E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C789] sm:left-4 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
        {currentIndex < totalSlides - 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Chuyển tới slide tiếp theo"
            className="absolute right-2 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#C49A55]/45 bg-[#10100E]/85 text-[#E4C789] backdrop-blur-sm transition-colors hover:border-[#E4C789] hover:bg-[#C49A55] hover:text-[#10100E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C789] sm:right-4 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </main>
    </div>
  );
}
