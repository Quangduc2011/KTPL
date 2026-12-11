import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Play, ArrowRight } from 'lucide-react';
import { ARTWORK_ASSETS } from '../data/exhibitionData';

interface HeroSectionProps {
  onStart: () => void;
  onGoToCinema: () => void;
}

export default function HeroSection({ onStart, onGoToCinema }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Trang bìa thuyết trình VIETHIST AI"
      className="relative flex h-full w-full flex-col overflow-y-auto bg-[#10100E]"
    >
      {/* Historical River Background */}
      <div className="pointer-events-none absolute inset-0">
        {!imageError ? (
          <img
            src={ARTWORK_ASSETS.heroFleet}
            alt="Chiến thuyền gỗ Đại Việt trên dòng sông Bạch Đằng thế kỷ X lúc bình minh"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center brightness-[0.62] contrast-[1.06]"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_top,_#38291D_0%,_#10100E_70%)]" />
        )}
      </div>

      {/* Contrast Scrim & Subtle River Mist */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#10100E]/75 via-[#10100E]/45 to-[#10100E]/90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,_rgba(196,154,85,0.18),_transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="animate-river-mist pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#10100E] via-[#38291D]/30 to-transparent blur-2xl"
      />

      {/* Foreground Title Lockup */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center px-12 py-6 text-center sm:px-16 lg:px-20">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold tracking-[0.26em] text-[#E4C789] sm:text-sm"
        >
          <span>VIETHIST AI</span>
          <span aria-hidden="true" className="text-[#C49A55]/60">
            ·
          </span>
          <span className="text-[#EDE5D5]/90">XƯỞNG PHIM NGẮN LỊCH SỬ AI</span>
        </motion.div>

        <div className="bronze-hairline-shimmer my-5 h-px w-28 bg-[#C49A55]/50" />

        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="text-balance font-serif text-5xl font-bold tracking-[0.04em] text-[#EDE5D5] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:text-6xl md:text-7xl lg:text-8xl"
        >
          BẠCH ĐẰNG 938
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="mt-3 text-balance font-serif text-lg font-medium tracking-[0.14em] text-[#E4C789] sm:text-2xl md:text-3xl"
        >
          BẢN HÙNG CA CỦA TRÍ TUỆ VÀ LÒNG QUẢ CẢM
        </motion.p>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="mt-6 max-w-2xl text-balance font-serif text-lg italic leading-relaxed text-[#EDE5D5]/95 sm:text-xl"
        >
          “Lịch sử chưa bao giờ cũ kỹ – chỉ là cách chúng ta kể chuyện lịch sử cần được làm mới.”
        </motion.p>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-4 text-xs font-medium tracking-[0.2em] text-[#C49A55] sm:text-sm"
        >
          DỰ ÁN THỰC HIỆN BỞI NHÓM 1 – LỚP 10A13 – K69
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.36 }}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            type="button"
            onClick={onStart}
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#E4C789] bg-[#C49A55] px-8 py-3 text-sm font-bold tracking-[0.14em] text-[#10100E] shadow-[0_8px_30px_rgba(196,154,85,0.28)] transition-colors hover:bg-[#E4C789] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C789] whitespace-nowrap"
          >
            <span>BẮT ĐẦU</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onGoToCinema}
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#C49A55]/60 bg-[#10100E]/65 px-7 py-3 text-sm font-semibold tracking-[0.12em] text-[#EDE5D5] backdrop-blur-sm transition-colors hover:border-[#E4C789] hover:bg-[#38291D]/70 hover:text-[#E4C789] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C49A55] whitespace-nowrap"
          >
            <Play className="h-4 w-4 fill-current text-[#C49A55]" />
            <span>PHÒNG CHIẾU PHIM AI</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
