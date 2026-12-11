import { Crown, ShieldCheck } from 'lucide-react';
import { OUTCOME_DATA } from '../data/exhibitionData';

export default function OutcomeSection() {
  return (
    <section
      aria-label="Slide 06: Kết quả và ý nghĩa lịch sử"
      className="flex h-full w-full flex-col overflow-y-auto px-12 py-4 sm:px-16 lg:px-20"
    >
      <div className="mx-auto my-auto w-full max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#C49A55]">
            SLIDE 06 · KẾT QUẢ VÀ Ý NGHĨA LỊCH SỬ
          </p>
          <h2 className="mt-2 text-balance font-serif text-2xl font-bold tracking-wide text-[#EDE5D5] sm:text-4xl lg:text-[42px]">
            MỘT CHIẾN THẮNG – MỘT KỶ NGUYÊN ĐỘC LẬP
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Kết quả */}
          <article className="border border-[#C49A55]/25 bg-[#171410] p-6 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[#C49A55]/20 pb-3.5">
              <h3 className="font-serif text-xl font-bold tracking-wider text-[#E4C789]">
                KẾT QUẢ
              </h3>
              <Crown className="h-5 w-5 text-[#C49A55]" />
            </div>

            <ul className="mt-5 space-y-3">
              {OUTCOME_DATA.results.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-xs leading-relaxed text-[#EDE5D5]/90 sm:text-sm"
                >
                  <span className="mt-0.5 font-serif text-xs font-bold tabular-nums text-[#C49A55]">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Center Monumental 938 Focal Anchor */}
          <div className="flex flex-col items-center justify-center border border-[#C49A55]/50 bg-[radial-gradient(circle_at_center,_#2B2116_0%,_#12100C_80%)] px-6 py-10 text-center lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#C49A55]">
              BƯỚC NGOẶT LỊCH SỬ
            </p>
            <p className="mt-2 font-serif text-7xl font-bold tabular-nums tracking-wider text-[#E4C789] drop-shadow-[0_6px_28px_rgba(196,154,85,0.28)] sm:text-8xl">
              938
            </p>
            <div className="my-4 h-px w-20 bg-[#C49A55]/60" />
            <p className="font-serif text-lg font-bold tracking-[0.14em] text-[#EDE5D5]">
              CHIẾN THẮNG BẠCH ĐẰNG
            </p>
            <p className="mt-2.5 max-w-xs text-balance text-xs font-medium leading-relaxed tracking-[0.14em] text-[#C49A55]">
              DẤU MỐC MỞ RA KỶ NGUYÊN ĐỘC LẬP, TỰ CHỦ LÂU DÀI.
            </p>
          </div>

          {/* Right Column: Ý nghĩa lịch sử */}
          <article className="border border-[#C49A55]/25 bg-[#171410] p-6 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[#C49A55]/20 pb-3.5">
              <h3 className="font-serif text-xl font-bold tracking-wider text-[#E4C789]">
                Ý NGHĨA LỊCH SỬ
              </h3>
              <ShieldCheck className="h-5 w-5 text-[#C49A55]" />
            </div>

            <ul className="mt-5 space-y-3">
              {OUTCOME_DATA.significance.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-xs leading-relaxed text-[#EDE5D5]/90 sm:text-sm"
                >
                  <span className="mt-0.5 font-serif text-xs font-bold tabular-nums text-[#C49A55]">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
