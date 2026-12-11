import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Film,
  FolderUp,
  Maximize,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { ARTWORK_ASSETS, CINEMA_METADATA } from '../data/exhibitionData';
import { validateVideoFile } from '../utils/quizLogic';

export default function CinemaSection() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [localVideoUrl, setLocalVideoUrl] = useState<string | null>(null);
  const [localFileName, setLocalFileName] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [posterError, setPosterError] = useState(false);

  const activeVideoSrc = CINEMA_METADATA.officialVideoUrl ?? localVideoUrl;

  useEffect(() => {
    return () => {
      if (localVideoUrl) {
        URL.revokeObjectURL(localVideoUrl);
      }
    };
  }, [localVideoUrl]);

  const loadVideoFile = (file: File | undefined) => {
    if (!file) {
      return;
    }

    const validation = validateVideoFile({
      name: file.name,
      type: file.type,
      size: file.size,
    });

    if (!validation.valid) {
      setUploadError(validation.errorMessage ?? 'Không thể phát tệp này.');
      return;
    }

    if (localVideoUrl) {
      URL.revokeObjectURL(localVideoUrl);
    }

    const nextUrl = URL.createObjectURL(file);
    setLocalVideoUrl(nextUrl);
    setLocalFileName(file.name);
    setUploadError(null);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    loadVideoFile(file);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    loadVideoFile(file);
  };

  const handleClearVideo = () => {
    if (localVideoUrl) {
      URL.revokeObjectURL(localVideoUrl);
    }
    setLocalVideoUrl(null);
    setLocalFileName(null);
    setUploadError(null);
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) {
      return;
    }
    if (el.requestFullscreen) {
      void el.requestFullscreen();
    }
  };

  return (
    <section
      id="phong-chieu"
      aria-label="Slide 13: Phòng chiếu phim AI"
      className="flex h-full w-full flex-col overflow-y-auto bg-[#0C0B09] px-12 py-3 sm:px-16 lg:px-20"
    >
      <div className="mx-auto my-auto w-full max-w-5xl">
        {/* Screening Room Header */}
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C49A55]">
            SLIDE 13 · PHÒNG CHIẾU PHIM AI
          </p>
          <h2 className="mt-1 text-balance font-serif text-lg font-bold tracking-wide text-[#EDE5D5] sm:text-2xl lg:text-[26px]">
            BẠCH ĐẰNG 938 – BẢN HÙNG CA CỦA TRÍ TUỆ VÀ LÒNG QUẢ CẢM
          </h2>
          <p className="mx-auto mt-1 max-w-2xl text-balance font-serif text-xs italic text-[#EDE5D5]/80 sm:text-sm">
            “Không chỉ là một bộ phim ngắn, đây còn là cách thế hệ trẻ hôm nay tái hiện, cảm nhận
            và lan tỏa giá trị của một chiến thắng lịch sử.”
          </p>
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          id="cinema-video-upload"
          type="file"
          accept="video/mp4,video/webm,video/*"
          onChange={handleFileInputChange}
          tabIndex={-1}
          aria-hidden="true"
          className="sr-only"
        />

        {/* Cinema Screen Frame (16:9 centered, height-bounded for 720p/900p projectors) */}
        <div className="mx-auto mt-3 w-full max-w-[min(100%,calc(43dvh*16/9))] border-2 border-[#C49A55]/70 bg-[#10100E] p-1.5 shadow-[0_20px_60px_rgba(0,0,0,0.85)] sm:p-2">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`relative aspect-video w-full overflow-hidden bg-black transition-colors ${
              isDragging ? 'ring-2 ring-[#E4C789]' : ''
            }`}
          >
            {activeVideoSrc ? (
              <video
                ref={videoRef}
                src={activeVideoSrc}
                controls
                playsInline
                preload="metadata"
                poster={ARTWORK_ASSETS.cinemaPoster}
                onError={() =>
                  setUploadError(
                    'Trình duyệt không thể giải mã tệp video này. Vui lòng thử tệp MP4 (H.264) hoặc WebM.'
                  )
                }
                className="h-full w-full bg-black object-contain"
              >
                Trình duyệt của bạn không hỗ trợ phát video HTML5.
              </video>
            ) : (
              <div className="relative flex h-full w-full flex-col items-center justify-center p-4 text-center sm:p-6">
                {!posterError ? (
                  <img
                    src={ARTWORK_ASSETS.cinemaPoster}
                    alt="Khung hình minh họa chiến thắng Bạch Đằng năm 938"
                    referrerPolicy="no-referrer"
                    onError={() => setPosterError(true)}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
                  />
                ) : (
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_#38291D_0%,_#0A0A08_75%)]" />
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A08] via-[#0A0A08]/65 to-[#0A0A08]/80"
                />

                <div className="relative z-10 flex max-w-md flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center border border-[#C49A55]/70 bg-[#10100E]/85 text-[#E4C789]">
                    <Film className="h-6 w-6" />
                  </div>

                  <h3 className="mt-3 font-serif text-lg font-bold tracking-wide text-[#EDE5D5] sm:text-xl">
                    Sẵn sàng trình chiếu phim ngắn AI
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#EDE5D5]/80 sm:text-sm">
                    Chọn hoặc kéo thả tệp video chính thức của dự án (định dạng MP4, WebM) từ thiết
                    bị để trình chiếu trực tiếp trên màn hình 16:9.
                  </p>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#E4C789] bg-[#C49A55] px-6 py-2.5 text-xs font-bold tracking-wider text-[#10100E] transition-colors hover:bg-[#E4C789] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4C789] sm:text-sm"
                  >
                    <FolderUp className="h-4 w-4" />
                    <span>Chọn tệp video từ thiết bị</span>
                  </button>

                  <p className="mt-2.5 text-[11px] tracking-wider text-[#C49A55]/85">
                    Hỗ trợ MP4 · WebM · Toàn màn hình · Không tự động phát có âm thanh
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Cinema Control Ribbon */}
          {activeVideoSrc && (
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#C49A55]/25 bg-[#15120E] px-3 py-2">
              <div className="flex items-center gap-2 text-xs text-[#EDE5D5]/85">
                <Film className="h-3.5 w-3.5 shrink-0 text-[#C49A55]" />
                <span className="max-w-[220px] truncate font-medium sm:max-w-md">
                  {localFileName ?? CINEMA_METADATA.title}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleFullscreen}
                  className="inline-flex min-h-[34px] items-center gap-1.5 border border-[#C49A55]/35 bg-[#10100E] px-2.5 py-1 text-xs font-medium text-[#EDE5D5] transition-colors hover:border-[#C49A55] hover:text-[#E4C789]"
                >
                  <Maximize className="h-3.5 w-3.5" />
                  <span>Toàn màn hình</span>
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[34px] items-center gap-1.5 border border-[#C49A55]/35 bg-[#10100E] px-2.5 py-1 text-xs font-medium text-[#EDE5D5] transition-colors hover:border-[#C49A55] hover:text-[#E4C789]"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Đổi video</span>
                </button>
                {localVideoUrl && (
                  <button
                    type="button"
                    onClick={handleClearVideo}
                    className="inline-flex min-h-[34px] items-center gap-1.5 border border-[#702A24] bg-[#702A24]/25 px-2.5 py-1 text-xs font-medium text-[#EDE5D5] transition-colors hover:bg-[#702A24]/50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Gỡ video</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Upload Validation Error Banner */}
        {uploadError && (
          <div
            role="alert"
            className="mx-auto mt-2 flex max-w-3xl items-center gap-2 border border-[#702A24] bg-[#702A24]/30 px-3.5 py-2 text-xs text-[#EDE5D5]"
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-[#E68A82]" />
            <span>{uploadError}</span>
          </div>
        )}

        {/* Compact Film Dossier Below Player */}
        <div className="mx-auto mt-2.5 max-w-3xl border border-[#C49A55]/25 bg-[#15120E] px-4 py-2.5 sm:px-5">
          <div className="grid grid-cols-1 gap-x-6 gap-y-1 text-xs sm:grid-cols-2">
            <div>
              <span className="font-semibold tracking-wider text-[#C49A55]">TÊN TÁC PHẨM: </span>
              <span className="font-serif font-bold text-[#E4C789]">{CINEMA_METADATA.title}</span>
            </div>
            <div>
              <span className="font-semibold tracking-wider text-[#C49A55]">NHÂN VẬT TRUNG TÂM: </span>
              <span className="text-[#EDE5D5]">{CINEMA_METADATA.centralFigure}</span>
            </div>
            <div className="sm:col-span-2">
              <span className="font-semibold tracking-wider text-[#C49A55]">THỂ LOẠI &amp; Ý TƯỞNG: </span>
              <span className="text-[#EDE5D5]/85">
                {CINEMA_METADATA.genre} {CINEMA_METADATA.concept}
              </span>
            </div>
          </div>
          <p className="mt-1.5 border-t border-[#C49A55]/15 pt-1.5 font-serif text-[11px] italic text-[#EDE5D5]/65">
            Ghi chú: {CINEMA_METADATA.note}
          </p>
        </div>
      </div>
    </section>
  );
}
