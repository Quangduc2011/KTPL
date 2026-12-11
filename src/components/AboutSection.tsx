import { Cpu, Film, Landmark } from 'lucide-react';
import { PROJECT_PILLARS } from '../data/exhibitionData';

const PILLAR_ICONS = {
  'gia-tri-lich-su': Landmark,
  'suc-manh-ai': Cpu,
  'sang-tao-dien-anh': Film,
} as const;

export default function AboutSection() {
  return (
    <section
      aria-label="Slide 02: Giới thiệu dự án VIETHIST AI"
      className="flex h-full w-full flex-col overflow-y-auto px-12 py-4 sm:px-16 lg:px-20"
    >
      <div className="mx-auto my-auto w-full max-w-6xl">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#C49A55]">
            SLIDE 02 · GIỚI THIỆU DỰ ÁN
          </p>
          <h2 className="mt-1.5 text-balance font-serif text-2xl font-bold tracking-wide text-[#EDE5D5] sm:text-3xl lg:text-[38px]">
            VIETHIST AI – KHI LỊCH SỬ ĐƯỢC KỂ BẰNG CÔNG NGHỆ
          </h2>
          <div className="mx-auto mt-3 h-px w-20 bg-[#C49A55]/50" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
          <div className="space-y-3 border border-[#C49A55]/25 bg-[#171410] p-5 text-sm leading-[1.7] text-[#EDE5D5]/90 sm:p-6 sm:text-base lg:col-span-7">
            <p>
              VIETHIST AI – Xưởng phim ngắn lịch sử AI là dự án học tập sáng tạo, kết hợp kiến thức
              lịch sử với trí tuệ nhân tạo nhằm tái hiện những dấu mốc hào hùng của dân tộc bằng
              hình thức phim ngắn điện ảnh.
            </p>
            <p>
              Thay vì chỉ đọc qua trang sách, người xem được tiếp cận quá khứ bằng hình ảnh, âm
              thanh, lời thuyết minh và nhịp điệu điện ảnh do AI hỗ trợ kiến tạo.
            </p>
          </div>

          <div className="flex flex-col justify-center border border-[#C49A55]/40 bg-[#1B1610] p-5 text-center sm:p-6 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C49A55]">
              THÔNG ĐIỆP CỐT LÕI
            </p>
            <p className="mt-2.5 text-balance font-serif text-base italic leading-relaxed text-[#E4C789] sm:text-lg">
              “Ứng dụng công nghệ hiện đại để tái hiện quá khứ, lan tỏa giá trị lịch sử và khơi dậy
              niềm tự hào dân tộc trong thế hệ trẻ.”
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROJECT_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Landmark;
            return (
              <article
                key={pillar.id}
                className="flex flex-col justify-between border border-[#C49A55]/25 bg-[#171410] p-5 transition-colors hover:border-[#C49A55]/60"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#C49A55]/15 pb-3">
                    <span className="font-serif text-xl font-semibold tabular-nums text-[#C49A55]">
                      {pillar.index}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center border border-[#C49A55]/30 bg-[#38291D]/45 text-[#E4C789]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold tracking-wider text-[#E4C789]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#EDE5D5]/82 sm:text-sm">
                    {pillar.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
