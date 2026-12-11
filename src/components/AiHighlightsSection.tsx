import { useState } from 'react';
import { AI_HIGHLIGHTS } from '../data/exhibitionData';

export default function AiHighlightsSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      aria-label="Slide 07: Điểm đặc sắc trong video AI"
      className="flex h-full w-full flex-col overflow-y-auto px-12 py-4 sm:px-16 lg:px-20"
    >
      <div className="mx-auto my-auto w-full max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#C49A55]">
            SLIDE 07 · FROM HISTORY TO CINEMA
          </p>
          <h2 className="mt-2 text-balance font-serif text-2xl font-bold tracking-wide text-[#EDE5D5] sm:text-4xl lg:text-[40px]">
            TỪ TRANG SỬ ĐẾN THƯỚC PHIM ĐIỆN ẢNH
          </h2>
          <p className="mt-2.5 text-balance text-xs leading-relaxed text-[#EDE5D5]/80 sm:text-sm">
            Ứng dụng trí tuệ nhân tạo trong xây dựng bối cảnh, mô phỏng chiến thuật và hòa âm điện
            ảnh lịch sử Việt Nam.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {AI_HIGHLIGHTS.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden border border-[#C49A55]/25 bg-[#171410] transition-colors duration-200 hover:border-[#C49A55]/70"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#C49A55]/20 bg-[#10100E]">
                {!failedImages[item.id] ? (
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,_#38291D_0%,_#10100E_80%)] p-6 text-center font-serif text-xs text-[#EDE5D5]/75">
                    {item.imageAlt}
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="font-serif text-3xl font-bold tabular-nums leading-none text-[#C49A55]/90">
                  {item.number}
                </span>
                <h3 className="mt-3 font-serif text-base font-bold leading-snug text-[#E4C789] sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#EDE5D5]/85 sm:text-sm">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
