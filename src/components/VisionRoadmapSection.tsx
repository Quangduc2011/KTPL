import { ArrowRight, Flag, Globe2, TrendingUp } from 'lucide-react';
import { VISION_ROADMAP_DATA } from '../data/exhibitionData';

const STAGE_ICONS = {
  'khoi-dau': Flag,
  'mo-rong': TrendingUp,
  'huy-dong-von': Globe2,
} as const;

export default function VisionRoadmapSection() {
  return (
    <section
      aria-label="Slide 11: Tầm nhìn và định hướng tương lai"
      className="flex h-full w-full flex-col overflow-y-auto px-12 py-4 sm:px-16 lg:px-20"
    >
      <div className="mx-auto my-auto w-full max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#C49A55]">
            SLIDE 11 · TẦM NHÌN VÀ ĐỊNH HƯỚNG TƯƠNG LAI
          </p>
          <h2 className="mt-1.5 text-balance font-serif text-xl font-bold tracking-wide text-[#EDE5D5] sm:text-3xl lg:text-[34px]">
            TỪ XƯỞNG PHIM AI ĐẾN DOANH NGHIỆP SÁNG TẠO LỊCH SỬ
          </h2>
          <div className="mx-auto mt-3 h-px w-20 bg-[#C49A55]/50" />
        </div>

        {/* 3-Stage Growth Roadmap */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {VISION_ROADMAP_DATA.stages.map((stage) => {
            const Icon = STAGE_ICONS[stage.id as keyof typeof STAGE_ICONS] ?? Flag;
            return (
              <article
                key={stage.id}
                className="flex flex-col border border-[#C49A55]/30 bg-[#171410] p-4 sm:p-5"
              >
                <div className="flex items-center justify-between border-b border-[#C49A55]/20 pb-3">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C49A55]">
                      {stage.stageLabel}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-bold text-[#E4C789]">
                      {stage.title}
                    </h3>
                  </div>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#C49A55]/35 bg-[#38291D]/45 text-[#E4C789]">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <ul className="mt-3.5 space-y-2">
                  {stage.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#EDE5D5]/88 sm:text-[13px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C49A55]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Enterprise Transition Flow Diagram */}
        <div
          aria-label="Sơ đồ lộ trình chuyển đổi mô hình doanh nghiệp"
          className="mt-4 border border-[#C49A55]/45 bg-[#1B1610] p-4"
        >
          <p className="mb-2.5 text-center text-[11px] font-semibold tracking-[0.2em] text-[#C49A55]">
            LỘ TRÌNH PHÁT TRIỂN DOANH NGHIỆP
          </p>
          <div className="flex flex-col items-center justify-center gap-2 lg:flex-row lg:gap-2.5">
            {VISION_ROADMAP_DATA.diagramSteps.map((step, idx) => (
              <div
                key={step}
                className="flex flex-col items-center gap-2 lg:flex-row lg:gap-2.5"
              >
                <div
                  className={`border px-3 py-2 text-center font-serif text-xs font-bold tracking-wide sm:text-[13px] ${
                    idx === 0 || idx === 2
                      ? 'border-[#E4C789]/65 bg-[#241C14] text-[#E4C789]'
                      : 'border-[#C49A55]/30 bg-[#12100C] text-[#EDE5D5]'
                  }`}
                >
                  {step}
                </div>
                {idx < VISION_ROADMAP_DATA.diagramSteps.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 rotate-90 text-[#C49A55] lg:rotate-0"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Closing Vision Message */}
        <div className="mt-4 border border-[#C49A55]/35 bg-[#171410] px-5 py-3 text-center">
          <p className="font-serif text-sm italic font-semibold text-[#E4C789] sm:text-base">
            “{VISION_ROADMAP_DATA.closingQuote}”
          </p>
        </div>
      </div>
    </section>
  );
}
