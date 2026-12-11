import { Anchor, Clock, Compass, History, Swords } from 'lucide-react';

const TACTICS = [
  {
    id: 'dia-hinh',
    order: '01',
    icon: Anchor,
    title: 'Tận dụng địa hình sông Bạch Đằng',
    description:
      'Chọn đoạn sông hiểm yếu có nhiều nhánh lạch và bãi lầy để bố trí trận địa cọc ngầm bất ngờ.',
  },
  {
    id: 'thuy-trieu',
    order: '02',
    icon: Compass,
    title: 'Am hiểu quy luật thủy triều',
    description:
      'Lợi dụng mực nước triều lên che giấu bãi cọc nhọn, rồi đón đúng lúc nước rút để khóa chặt đường rút của địch.',
  },
  {
    id: 'nghi-binh',
    order: '03',
    icon: Swords,
    title: 'Mưu kế nghi binh, nhử địch',
    description:
      'Dùng thuyền nhẹ khiêu chiến rồi giả vờ rút lui lên thượng lưu, khiến quân Nam Hán chủ quan tiến sâu vào bẫy.',
  },
  {
    id: 'thoi-diem',
    order: '04',
    icon: Clock,
    title: 'Thời điểm phản công chính xác',
    description:
      'Chờ chiến thuyền địch va phải cọc và rối loạn đội hình khi triều rút mới phát lệnh tổng phản công tiêu diệt.',
  },
];

export default function MilitaryArtSection() {
  return (
    <section
      aria-label="Slide 05: Nghệ thuật quân sự"
      className="flex h-full w-full flex-col overflow-y-auto px-12 py-4 sm:px-16 lg:px-20"
    >
      <div className="mx-auto my-auto w-full max-w-6xl">
        <div className="flex flex-col justify-between gap-3 border-b border-[#C49A55]/25 pb-3 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-[#C49A55]">
              SLIDE 05 · NGHỆ THUẬT QUÂN SỰ
            </p>
            <h2 className="mt-1 text-balance font-serif text-2xl font-bold tracking-wide text-[#EDE5D5] sm:text-3xl lg:text-4xl">
              TRÍ TUỆ LÀM NÊN ĐẠI THẮNG
            </h2>
          </div>

          <blockquote className="border border-[#C49A55]/35 bg-[#171410] px-4 py-2 text-left lg:text-right">
            <p className="font-serif text-base italic font-semibold text-[#E4C789] sm:text-lg">
              “Mưu giỏi mà đánh cũng giỏi.”
            </p>
            <footer className="text-[11px] font-medium tracking-[0.16em] text-[#EDE5D5]/70">
              NHẬN ĐỊNH CỦA SỬ GIA LÊ VĂN HƯU
            </footer>
          </blockquote>
        </div>

        {/* Four Tactical Pillars */}
        <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {TACTICS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between border border-[#C49A55]/25 bg-[#171410] p-4 transition-colors hover:border-[#C49A55]/60"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#C49A55]/15 pb-2.5">
                    <span className="font-serif text-base font-bold tabular-nums text-[#C49A55]">
                      {item.order}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center border border-[#C49A55]/30 bg-[#38291D]/45 text-[#E4C789]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="mt-3 font-serif text-base font-bold leading-snug text-[#E4C789]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#EDE5D5]/85 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Highlight & 1288 Legacy */}
        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-12">
          <div className="flex flex-col justify-center border border-[#C49A55]/40 bg-[#191510] p-4 lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C49A55]">
              TINH HOA CHIẾN LƯỢC
            </p>
            <p className="mt-1.5 font-serif text-sm italic leading-relaxed text-[#E4C789] sm:text-base">
              “Thắng lợi không chỉ đến từ sức mạnh quân sự, mà còn từ khả năng quan sát thiên
              nhiên, tính toán thời cơ và nghệ thuật tổ chức chiến trường.”
            </p>
          </div>

          <aside className="flex flex-col justify-center border border-[#702A24]/70 bg-[#1D1311] p-4 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#E4C789]">
              <History className="h-4 w-4 text-[#C49A55]" />
              <span>DẤU ẤN KẾ THỪA · NĂM 1288</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#EDE5D5]/90 sm:text-sm">
              Khoảng 350 năm sau, Hưng Đạo Đại Vương Trần Quốc Tuấn tiếp tục vận dụng nghệ thuật thủy
              chiến cọc ngầm trên sông Bạch Đằng để đại thắng quân Nguyên năm 1288.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
