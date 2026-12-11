import { motion, useReducedMotion } from 'motion/react';
import { RotateCcw } from 'lucide-react';

interface ClosingSlideProps {
  onRestart: () => void;
}

export default function ClosingSlide({ onRestart }: ClosingSlideProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Slide 15: Kết thúc bài thuyết trình"
      className="relative flex h-full w-full flex-col overflow-y-auto bg-[radial-gradient(ellipse_at_center,_#241C14_0%,_#10100E_72%)] px-12 py-4 sm:px-16 lg:px-20"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 1, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mx-auto my-auto w-full max-w-4xl text-center"
      >
        <p className="text-xs font-semibold tracking-[0.26em] text-[#C49A55]">
          SLIDE 15 · KẾT THÚC
        </p>
        <h2 className="mt-3 text-balance font-serif text-3xl font-bold tracking-wide text-[#EDE5D5] sm:text-4xl lg:text-5xl">
          LỊCH SỬ CHƯA BAO GIỜ CŨ KỸ
        </h2>
        <div className="mx-auto mt-4 h-px w-24 bg-[#C49A55]/50" />

        <div className="mx-auto mt-6 max-w-2xl space-y-3 text-sm leading-[1.8] text-[#EDE5D5]/88 sm:text-base">
          <p>
            Thước phim có thể khép lại, nhưng âm vang của chiến thắng Bạch Đằng năm 938 vẫn còn
            vang vọng mãi.
          </p>
          <p className="font-serif text-lg italic text-[#E4C789] sm:text-xl">
            “Lịch sử chưa bao giờ cũ kỹ – chỉ là cách chúng ta kể chuyện lịch sử cần được làm mới.”
          </p>
          <p>
            Công nghệ AI là nhịp cầu đưa thế hệ trẻ đến gần hơn với quá khứ, để những trang sử hào
            hùng tiếp tục được lan tỏa.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-3xl border border-[#C49A55]/50 bg-[#171410]/90 px-6 py-6 sm:px-10">
          <p className="text-balance font-serif text-2xl font-bold tracking-[0.08em] text-[#E4C789] sm:text-3xl">
            “CHẠM VÀO QUÁ KHỨ – KIẾN TẠO TƯƠNG LAI.”
          </p>
          <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-[#C49A55]">
            VIETHIST AI · NHÓM 1 – LỚP 10A13 – K69
          </p>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#E4C789] bg-[#C49A55] px-7 py-3 text-sm font-bold tracking-[0.12em] text-[#10100E] transition-colors hover:bg-[#E4C789] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C789] whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            <span>QUAY LẠI TRANG ĐẦU</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
