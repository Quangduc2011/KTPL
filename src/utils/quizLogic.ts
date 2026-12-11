import type { QuizQuestion } from '../data/exhibitionData';

export interface QuizEvaluation {
  score: number;
  total: number;
  correctCount: number;
  percentage: number;
  verdictTitle: string;
  verdictMessage: string;
}

export interface VideoValidationResult {
  valid: boolean;
  errorMessage?: string;
}

export function isOptionCorrect(
  question: QuizQuestion,
  selectedKey: 'A' | 'B' | 'C' | 'D' | null
): boolean {
  if (!selectedKey) {
    return false;
  }
  return question.correctKey === selectedKey;
}

export function evaluateQuiz(
  questions: QuizQuestion[],
  answers: Record<number, 'A' | 'B' | 'C' | 'D'>
): QuizEvaluation {
  const total = questions.length;
  const correctCount = questions.reduce((count, q) => {
    return answers[q.id] === q.correctKey ? count + 1 : count;
  }, 0);

  const score = correctCount * 10;
  const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  if (correctCount === total && total > 0) {
    return {
      score,
      total,
      correctCount,
      percentage,
      verdictTitle: 'Xuất sắc! Tinh thông hào khí Bạch Đằng',
      verdictMessage:
        'Bạn đã nắm vững toàn bộ bối cảnh, chiến thuật cọc ngầm và ý nghĩa vĩ đại của chiến thắng năm 938.',
    };
  }

  if (correctCount >= Math.ceil(total / 2)) {
    return {
      score,
      total,
      correctCount,
      percentage,
      verdictTitle: 'Khá tốt! Am hiểu dấu mốc năm 938',
      verdictMessage:
        'Bạn đã ghi nhớ những điểm cốt lõi về Ngô Quyền và trận Bạch Đằng. Hãy cùng xem thước phim tái hiện để cảm nhận trọn vẹn hơn.',
    };
  }

  return {
    score,
    total,
    correctCount,
    percentage,
    verdictTitle: 'Khởi đầu hành trình khám phá lịch sử',
    verdictMessage:
      'Lịch sử luôn rộng mở chờ bạn chiêm nghiệm. Hãy thử làm lại hoặc bước thẳng vào phòng chiếu để sống cùng hào khí năm 938.',
  };
}

const SUPPORTED_VIDEO_MIME_PREFIXES = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime'];
const SUPPORTED_VIDEO_EXTENSIONS = ['.mp4', '.webm', '.ogv', '.mov', '.m4v'];

export function validateVideoFile(file: { name: string; type?: string; size?: number }): VideoValidationResult {
  if (!file || !file.name) {
    return {
      valid: false,
      errorMessage: 'Không tìm thấy tệp video hợp lệ.',
    };
  }

  if (typeof file.size === 'number' && file.size === 0) {
    return {
      valid: false,
      errorMessage: 'Tệp được chọn đang trống (0 byte). Vui lòng chọn tệp video hoàn chỉnh.',
    };
  }

  const lowerName = file.name.toLowerCase();
  const hasSupportedExt = SUPPORTED_VIDEO_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const mime = (file.type || '').toLowerCase();
  const hasSupportedMime =
    mime.startsWith('video/') &&
    (SUPPORTED_VIDEO_MIME_PREFIXES.includes(mime) || hasSupportedExt);

  if (!hasSupportedExt && !hasSupportedMime) {
    return {
      valid: false,
      errorMessage: 'Định dạng không được hỗ trợ. Vui lòng chọn tệp video MP4 hoặc WebM.',
    };
  }

  return { valid: true };
}
