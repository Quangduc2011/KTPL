import { useState } from 'react';
import { BookOpenCheck } from 'lucide-react';
import { ARTWORK_ASSETS, CONTEXT_BEATS } from '../data/exhibitionData';

export default function HistoryContextSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      aria-label="Slide 03: Bối cảnh lịch sử"
      className="flex h-full w-full flex-col overflow-y-auto px-12 py-4 sm:px-16 lg:px-20"
    >
      <div className="mx-auto my-auto w-full max-w-6xl">
        <div className="border-b border-[#C49A55]/25 pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-[#C49A55]">
                SLIDE 03 · BỐI CẢNH LỊCH SỬ
              </p>
              <h2 className="mt-1 text-balance font-serif text-2xl font-bold tracking-wide text-[#EDE5D5] sm:text-3xl lg:text-4xl">
                TRƯỚC GIỜ PHÚT LỊCH SỬ
              </h2>
            </div>
            <p className="max-w-md font-serif text-sm italic text-[#E4C789] sm:text-base lg:text-right">
              “Biến động chính trị dẫn đến cuộc kháng chiến năm 938.”
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
          {/* Connected Historical Narrative Beats */}
          <div className="space-y-2.5 lg:col-span-7">
            {CONTEXT_BEATS.map((beat, idx) => (
              <article
                key={beat.id}
                className="border border-[#C49A55]/25 bg-[#171410] p-3.5 sm:p-4"
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#C49A55]/15 pb-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-serif text-base font-bold tabular-nums text-[#C49A55]">
                      0{idx + 1}
                    </span>
                    <span aria-hidden="true" className="text-[#C49A55]/40">
                      ·
                    </span>
                    <span className="text-xs font-semibold tracking-[0.16em] text-[#E4C789]">
                      {beat.era}
                    </span>
                  </div>
                  <BookOpenCheck className="h-4 w-4 text-[#C49A55]" />
                </div>

                <h3 className="mt-2 font-serif text-base font-bold text-[#EDE5D5] sm:text-lg">
                  {beat.heading}
                </h3>
                <p className="mt-1 text-xs leading-[1.65] text-[#EDE5D5]/88 sm:text-sm">
                  {beat.narrative}
                </p>
              </article>
            ))}
          </div>

          {/* Archival Illustration & Key Dates Strip */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-5">
            <figure className="flex flex-1 flex-col justify-between border border-[#C49A55]/25 bg-[#171410] p-3.5">
              <div className="relative aspect-[4/3] max-h-[250px] w-full overflow-hidden border border-[#C49A55]/30 bg-[#10100E] xl:max-h-[300px]">
                {!imageError ? (
                  <img
                    src={ARTWORK_ASSETS.ngoQuyenStrategy}
                    alt="Ngô Quyền nhận định tình thế và mưu lược trước cuộc xâm lược của quân Nam Hán"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,_#38291D_0%,_#10100E_80%)] p-6 text-center font-serif text-sm text-[#EDE5D5]/75">
                    Ngô Quyền bàn định kế sách chống quân Nam Hán năm 938
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 font-serif text-xs italic text-[#EDE5D5]/70">
                Ngô Quyền từ Ái Châu tập hợp lực lượng ra Bắc, chuẩn bị đón đánh thủy quân Nam Hán.
              </figcaption>
            </figure>

            <div className="grid grid-cols-3 gap-2 border border-[#C49A55]/25 bg-[#1B1712] p-3 text-center">
              <div>
                <p className="font-serif text-lg font-bold tabular-nums text-[#E4C789]">931</p>
                <p className="mt-0.5 text-[11px] text-[#EDE5D5]/75">Dương Đình Nghệ tự chủ</p>
              </div>
              <div className="border-x border-[#C49A55]/20 px-1">
                <p className="font-serif text-lg font-bold tabular-nums text-[#E4C789]">937</p>
                <p className="mt-0.5 text-[11px] text-[#EDE5D5]/75">Kiều Công Tiễn phản bội</p>
              </div>
              <div>
                <p className="font-serif text-lg font-bold tabular-nums text-[#E4C789]">938</p>
                <p className="mt-0.5 text-[11px] text-[#EDE5D5]/75">Nam Hán xâm lược lần 2</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
