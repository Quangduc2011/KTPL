export interface SlideMeta {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
}

export const PRESENTATION_SLIDES: SlideMeta[] = [
  { id: 'trang-bia', number: '01', shortLabel: 'Trang bìa', title: 'VIETHIST AI – Bạch Đằng 938' },
  { id: 'gioi-thieu', number: '02', shortLabel: 'Giới thiệu', title: 'Giới thiệu dự án' },
  { id: 'boi-canh', number: '03', shortLabel: 'Bối cảnh', title: 'Bối cảnh lịch sử' },
  { id: 'dien-bien', number: '04', shortLabel: 'Diễn biến', title: 'Diễn biến trận Bạch Đằng' },
  { id: 'nghe-thuat', number: '05', shortLabel: 'Quân sự', title: 'Nghệ thuật quân sự' },
  { id: 'ket-qua', number: '06', shortLabel: 'Kết quả', title: 'Kết quả và ý nghĩa lịch sử' },
  { id: 'diem-nhan-ai', number: '07', shortLabel: 'Phim AI', title: 'Điểm đặc sắc trong video AI' },
  { id: 'tinh-kha-thi', number: '08', shortLabel: 'Thị trường', title: 'Thị trường, khả thi & lợi thế' },
  { id: 'shark-tank', number: '09', shortLabel: 'Tài chính', title: 'Công nghệ, chi phí & tài chính' },
  { id: 'phap-ly', number: '10', shortLabel: 'Pháp lý', title: 'Mô hình pháp lý & tổ chức' },
  { id: 'tam-nhin', number: '11', shortLabel: 'Tầm nhìn', title: 'Tầm nhìn và định hướng tương lai' },
  { id: 'trac-nghiem', number: '12', shortLabel: 'Trắc nghiệm', title: 'Trắc nghiệm tương tác' },
  { id: 'phong-chieu', number: '13', shortLabel: 'Phòng chiếu', title: 'Phòng chiếu phim' },
  { id: 'thanh-vien', number: '14', shortLabel: 'Thành viên', title: 'Thành viên nhóm' },
  { id: 'ket-thuc', number: '15', shortLabel: 'Kết thúc', title: 'Kết thúc' },
];

export function clampSlideIndex(index: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return Math.max(0, Math.min(total - 1, Math.floor(index)));
}

export function getNextSlideIndex(current: number, total: number): number {
  return clampSlideIndex(current + 1, total);
}

export function getPrevSlideIndex(current: number, total: number): number {
  return clampSlideIndex(current - 1, total);
}

export function formatSlideCounter(index: number, total: number): string {
  const safeTotal = Math.max(1, total);
  const currentNum = clampSlideIndex(index, safeTotal) + 1;
  return `${String(currentNum).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`;
}

export interface KeyActionContext {
  key: string;
  isInteractiveTarget: boolean;
  isModalOpen?: boolean;
}

export type SlideKeyAction = 'next' | 'prev' | 'first' | 'last' | 'none';

export function resolveSlideKeyAction(ctx: KeyActionContext): SlideKeyAction {
  if (ctx.isModalOpen) {
    return 'none';
  }

  switch (ctx.key) {
    case 'ArrowRight':
      return ctx.isInteractiveTarget ? 'none' : 'next';
    case 'ArrowLeft':
      return ctx.isInteractiveTarget ? 'none' : 'prev';
    case ' ':
    case 'Enter':
      return ctx.isInteractiveTarget ? 'none' : 'next';
    case 'Home':
      return ctx.isInteractiveTarget ? 'none' : 'first';
    case 'End':
      return ctx.isInteractiveTarget ? 'none' : 'last';
    default:
      return 'none';
  }
}

export function findSlideIndexById(slides: SlideMeta[], id: string): number {
  const idx = slides.findIndex((s) => s.id === id);
  return idx >= 0 ? idx : 0;
}
