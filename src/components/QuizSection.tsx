import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Film,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/exhibitionData';
import { evaluateQuiz, isOptionCorrect } from '../utils/quizLogic';

interface QuizSectionProps {
  onGoToCinema?: () => void;
}

export default function QuizSection({ onGoToCinema }: QuizSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const totalQuestions = QUIZ_QUESTIONS.length;
  const progressPercent = completed
    ? 100
    : Math.round(((currentIndex + (confirmed ? 1 : 0)) / totalQuestions) * 100);

  const handleSelectOption = (key: 'A' | 'B' | 'C' | 'D') => {
    if (confirmed) {
      return;
    }
    setSelectedOption(key);
  };

  const handleConfirm = () => {
    if (!selectedOption || confirmed) {
      return;
    }
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: selectedOption,
    }));
    setConfirmed(true);
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setConfirmed(false);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setConfirmed(false);
    setAnswers({});
    setCompleted(false);
  };

  const handleExploreFilm = () => {
    if (onGoToCinema) {
      onGoToCinema();
      return;
    }
    const el = document.getElementById('phong-chieu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const evaluation = evaluateQuiz(QUIZ_QUESTIONS, answers);
  const currentIsCorrect = confirmed && isOptionCorrect(currentQuestion, selectedOption);

  return (
    <section
      id="trac-nghiem"
      aria-label="Slide 12: Trắc nghiệm tương tác"
      className="flex h-full w-full flex-col overflow-y-auto px-12 py-4 sm:px-16 lg:px-20"
    >
      <div className="mx-auto my-auto w-full max-w-4xl">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#C49A55]">
            SLIDE 12 · TRẮC NGHIỆM TƯƠNG TÁC
          </p>
          <h2 className="mt-1 text-balance font-serif text-2xl font-bold tracking-wide text-[#EDE5D5] sm:text-3xl lg:text-4xl">
            BẠN HIỂU BAO NHIÊU VỀ BẠCH ĐẰNG 938?
          </h2>
          <p className="mx-auto mt-1.5 max-w-2xl font-serif text-sm italic text-[#EDE5D5]/85 sm:text-base">
            “Trước khi bước vào thước phim lịch sử, hãy thử kiểm tra kiến thức của bạn qua 3 câu
            hỏi nhỏ.”
          </p>
        </div>

        <div className="mt-4 border border-[#C49A55]/35 bg-[#171410] p-4 shadow-[0_18px_50px_rgba(0,0,0,0.45)] sm:p-6">
          {/* Progress Header */}
          <div className="border-b border-[#C49A55]/20 pb-4">
            <div className="flex items-center justify-between gap-4 text-xs font-semibold tracking-[0.16em] text-[#C49A55]">
              <span className="tabular-nums">
                {completed
                  ? `HOÀN THÀNH ${totalQuestions} / ${totalQuestions} CÂU`
                  : `CÂU HỎI ${currentIndex + 1} / ${totalQuestions}`}
              </span>
              <span className="tabular-nums text-[#E4C789]">{progressPercent}%</span>
            </div>
            <div
              aria-hidden="true"
              className="mt-2.5 h-1.5 w-full overflow-hidden bg-[#38291D]/60"
            >
              <div
                className="h-full bg-[#C49A55] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {!completed ? (
              <motion.div
                key={currentQuestion.id}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, x: -16 }}
                transition={{ duration: 0.22 }}
                className="pt-5"
              >
                <h3 className="font-serif text-lg font-bold leading-snug text-[#EDE5D5] sm:text-xl">
                  {currentQuestion.question}
                </h3>

                <div
                  role="radiogroup"
                  aria-label={`Các phương án cho câu hỏi ${currentQuestion.id}`}
                  className="mt-4 space-y-2.5"
                >
                  {currentQuestion.options.map((option) => {
                    const isSelected = selectedOption === option.key;
                    const isCorrectOption = option.key === currentQuestion.correctKey;

                    let cardStyle =
                      'border-[#C49A55]/25 bg-[#110F0C] text-[#EDE5D5]/90 hover:border-[#C49A55]/65 hover:bg-[#1E1913]';
                    if (!confirmed && isSelected) {
                      cardStyle =
                        'border-[#E4C789] bg-[#38291D]/65 text-[#EDE5D5] shadow-[inset_0_0_0_1px_rgba(228,199,137,0.35)]';
                    } else if (confirmed && isCorrectOption) {
                      cardStyle = 'border-[#C49A55] bg-[#24321D]/75 text-[#EDE5D5]';
                    } else if (confirmed && isSelected && !isCorrectOption) {
                      cardStyle = 'border-[#702A24] bg-[#702A24]/35 text-[#EDE5D5]';
                    } else if (confirmed) {
                      cardStyle = 'border-[#C49A55]/15 bg-[#110F0C]/60 text-[#EDE5D5]/55';
                    }

                    return (
                      <button
                        key={option.key}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        disabled={confirmed}
                        onClick={() => handleSelectOption(option.key)}
                        className={`flex min-h-[46px] w-full items-center justify-between gap-4 border px-4 py-2.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C789] disabled:cursor-default ${cardStyle}`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border font-serif text-xs font-bold ${
                              isSelected || (confirmed && isCorrectOption)
                                ? 'border-[#E4C789] bg-[#C49A55] text-[#10100E]'
                                : 'border-[#C49A55]/40 text-[#E4C789]'
                            }`}
                          >
                            {option.key}
                          </span>
                          <span className="text-sm leading-relaxed">{option.text}</span>
                        </div>

                        {confirmed && isCorrectOption && (
                          <CheckCircle2
                            aria-label="Đáp án đúng"
                            className="h-5 w-5 shrink-0 text-[#E4C789]"
                          />
                        )}
                        {confirmed && isSelected && !isCorrectOption && (
                          <XCircle
                            aria-label="Đáp án chưa đúng"
                            className="h-5 w-5 shrink-0 text-[#E68A82]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Answer Feedback & Explanation */}
                {confirmed && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`mt-4 border p-3.5 sm:p-4 ${
                      currentIsCorrect
                        ? 'border-[#C49A55]/60 bg-[#232B1B]/70'
                        : 'border-[#702A24] bg-[#702A24]/25'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-serif text-sm font-bold text-[#E4C789] sm:text-base">
                      {currentIsCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E4C789]" />
                          <span>Chính xác!</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 shrink-0 text-[#E68A82]" />
                          <span>
                            Chưa chính xác — Đáp án đúng là {currentQuestion.correctKey}.
                          </span>
                        </>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#EDE5D5]/90 sm:text-sm">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}

                {/* Action Footer */}
                <div className="mt-5 flex items-center justify-end gap-4">
                  {!confirmed ? (
                    <button
                      type="button"
                      disabled={!selectedOption}
                      onClick={handleConfirm}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#E4C789] bg-[#C49A55] px-6 py-2 text-sm font-bold tracking-wider text-[#10100E] transition-colors hover:bg-[#E4C789] disabled:cursor-not-allowed disabled:border-[#C49A55]/25 disabled:bg-[#38291D]/40 disabled:text-[#EDE5D5]/40"
                    >
                      <span>Xác nhận đáp án</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#E4C789] bg-[#C49A55] px-6 py-2 text-sm font-bold tracking-wider text-[#10100E] transition-colors hover:bg-[#E4C789]"
                    >
                      <span>
                        {currentIndex < totalQuestions - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="quiz-results"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="pt-6 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#C49A55]/60 bg-[#38291D]/55 text-[#E4C789]">
                  <Award className="h-6 w-6" />
                </div>

                <p className="mt-4 text-xs font-semibold tracking-[0.22em] text-[#C49A55]">
                  KẾT QUẢ THỬ THÁCH
                </p>

                <div className="mt-2 flex flex-wrap items-baseline justify-center gap-4">
                  <span className="font-serif text-4xl font-bold tabular-nums text-[#E4C789] sm:text-5xl">
                    {evaluation.correctCount}/{evaluation.total}
                  </span>
                  <span className="text-sm font-medium tabular-nums text-[#EDE5D5]/80">
                    câu đúng · Tổng điểm: {evaluation.score}/{evaluation.total * 10}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-xl font-bold text-[#EDE5D5] sm:text-2xl">
                  {evaluation.verdictTitle}
                </h3>
                <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-[#EDE5D5]/80 sm:text-sm">
                  {evaluation.verdictMessage}
                </p>

                <div className="my-5 h-px w-full bg-[#C49A55]/20" />

                <p className="font-serif text-lg italic text-[#E4C789] sm:text-xl">
                  “Bạn đã sẵn sàng bước vào dòng chảy lịch sử?”
                </p>

                <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleExploreFilm}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2.5 border border-[#E4C789] bg-[#C49A55] px-7 py-2.5 text-sm font-bold tracking-[0.12em] text-[#10100E] shadow-[0_8px_28px_rgba(196,154,85,0.28)] transition-colors hover:bg-[#E4C789]"
                  >
                    <Film className="h-4 w-4" />
                    <span>KHÁM PHÁ THƯỚC PHIM LỊCH SỬ</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#C49A55]/45 bg-[#10100E] px-6 py-2.5 text-sm font-semibold tracking-wider text-[#EDE5D5] transition-colors hover:border-[#E4C789] hover:text-[#E4C789]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Làm lại</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
