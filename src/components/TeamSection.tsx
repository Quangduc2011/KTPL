import { TEAM_MEMBERS } from '../data/exhibitionData';

export default function TeamSection() {
  return (
    <section
      aria-label="Slide 14: Thành viên nhóm thực hiện"
      className="flex h-full w-full flex-col overflow-y-auto px-12 py-4 sm:px-16 lg:px-20"
    >
      <div className="mx-auto my-auto w-full max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#C49A55]">
            SLIDE 14 · THE TEAM BEHIND THE PROJECT
          </p>
          <h2 className="mt-2 text-balance font-serif text-2xl font-bold tracking-wide text-[#EDE5D5] sm:text-4xl lg:text-[42px]">
            NHÓM 1 – LỚP 10A13 – K69
          </h2>
          <p className="mt-2.5 font-serif text-sm italic leading-relaxed text-[#EDE5D5]/85 sm:text-base">
            “Dự án được thực hiện bởi tập thể Nhóm 1, với tinh thần sáng tạo, niềm đam mê lịch sử
            và mong muốn ứng dụng công nghệ hiện đại để lan tỏa những giá trị lịch sử dân tộc.”
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.order}
              className="flex items-center gap-4 border border-[#C49A55]/25 bg-[#171410] px-5 py-3.5 transition-colors duration-150 hover:border-[#C49A55]/65 hover:bg-[#1E1913]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#C49A55]/35 bg-[#38291D]/45 font-serif text-sm font-bold tabular-nums text-[#E4C789]">
                {member.order}
              </span>
              <span className="whitespace-nowrap font-serif text-base font-semibold text-[#EDE5D5] sm:text-lg">
                {member.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
