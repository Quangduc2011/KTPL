import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BATTLE_STAGES } from '../data/exhibitionData';

export default function BattleStagesSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeStage = BATTLE_STAGES[activeStageIndex];

  return (
    <section
      aria-label="Slide 04: Diễn biến trận Bạch Đằng"
      className="flex h-full w-full flex-col overflow-y-auto px-12 py-4 sm:px-16 lg:px-20"
    >
      <div className="mx-auto my-auto w-full max-w-6xl">
        <div className="border-b border-[#C49A55]/25 pb-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-[#C49A55]">
                SLIDE 04 · DIỄN BIẾN TRẬN CHIẾN
              </p>
              <h2 className="mt-1 text-balance font-serif text-2xl font-bold tracking-wide text-[#EDE5D5] sm:text-3xl lg:text-4xl">
                BẠCH ĐẰNG 938 – THỦY CHIẾN ĐI VÀO LỊCH SỬ
              </h2>
            </div>
            <p className="font-serif text-sm italic text-[#E4C789] sm:text-base">
              “Trí tuệ và bản lĩnh người Việt trên dòng sông Bạch Đằng.”
            </p>
          </div>
        </div>

        {/* 4 Interactive Stage Selector Tabs */}
        <div
          role="tablist"
          aria-label="Các giai đoạn trận Bạch Đằng 938"
          className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4"
        >
          {BATTLE_STAGES.map((stage, idx) => {
            const isActive = idx === activeStageIndex;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStageIndex(idx)}
                className={`flex flex-col items-start border px-3.5 py-2 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C789] ${
                  isActive
                    ? 'border-[#E4C789] bg-[#241C14]'
                    : 'border-[#C49A55]/20 bg-[#171410] hover:border-[#C49A55]/55'
                }`}
              >
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C49A55]">
                  {stage.label}
                </span>
                <span
                  className={`mt-0.5 line-clamp-1 font-serif text-sm font-bold ${
                    isActive ? 'text-[#E4C789]' : 'text-[#EDE5D5]/85'
                  }`}
                >
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Spotlight */}
        <div className="mt-3 border border-[#C49A55]/35 bg-[#171410] p-4 sm:p-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeStage.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-[#C49A55]">
                  <span>{activeStage.label}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeStage.stageNumber} / 04</span>
                </div>

                <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-[#E4C789] sm:text-2xl lg:text-3xl">
                  {activeStage.title}
                </h3>

                <p className="mt-2.5 text-sm leading-[1.7] text-[#EDE5D5]/90">
                  {activeStage.description}
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Giai đoạn trước"
                    disabled={activeStageIndex === 0}
                    onClick={() => setActiveStageIndex((prev) => Math.max(0, prev - 1))}
                    className="inline-flex h-10 items-center gap-1.5 border border-[#C49A55]/35 bg-[#10100E] px-3.5 text-xs font-semibold tracking-wider text-[#EDE5D5] transition-colors hover:border-[#C49A55] hover:text-[#E4C789] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Trước</span>
                  </button>

                  <button
                    type="button"
                    aria-label="Giai đoạn tiếp theo"
                    disabled={activeStageIndex === BATTLE_STAGES.length - 1}
                    onClick={() =>
                      setActiveStageIndex((prev) =>
                        Math.min(BATTLE_STAGES.length - 1, prev + 1)
                      )
                    }
                    className="inline-flex h-10 items-center gap-1.5 border border-[#E4C789] bg-[#C49A55] px-4 text-xs font-bold tracking-wider text-[#10100E] transition-colors hover:bg-[#E4C789] disabled:cursor-not-allowed disabled:border-[#C49A55]/25 disabled:bg-[#38291D]/40 disabled:text-[#EDE5D5]/40"
                  >
                    <span>Giai đoạn tiếp</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <figure className="lg:col-span-7">
                <div className="relative aspect-video max-h-[260px] w-full overflow-hidden border border-[#C49A55]/40 bg-[#10100E] xl:max-h-[320px]">
                  {!failedImages[activeStage.id] ? (
                    <img
                      src={activeStage.image}
                      alt={activeStage.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [activeStage.id]: true }))
                      }
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,_#38291D_0%,_#10100E_80%)] p-6 text-center font-serif text-sm text-[#EDE5D5]/75">
                      {activeStage.imageAlt}
                    </div>
                  )}
                </div>
                <figcaption className="mt-2 font-serif text-xs italic text-[#EDE5D5]/70">
                  {activeStage.imageCaption}
                </figcaption>
              </figure>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
