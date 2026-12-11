import { useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Film,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { MARKET_FEASIBILITY_DATA } from '../data/exhibitionData';

type Slide08Tab = 'thi-truong' | 'giai-phap' | 'minh-chung';

const TABS: { id: Slide08Tab; label: string; shortLabel: string }[] = [
  { id: 'thi-truong', label: '01 · Thị trường & Khách hàng', shortLabel: 'Thị trường' },
  { id: 'giai-phap', label: '02 · Giải pháp & Lợi thế', shortLabel: 'Giải pháp & Lợi thế' },
  { id: 'minh-chung', label: '03 · Minh chứng & Kiểm chứng', shortLabel: 'Minh chứng' },
];

export default function FeasibilitySection() {
  const [activeTab, setActiveTab] = useState<Slide08Tab>('thi-truong');
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState<number>(0);
  const [activeBtsId, setActiveBtsId] = useState<string>(
    MARKET_FEASIBILITY_DATA.behindTheScenes[0]?.id ?? 'prompt-design'
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeBtsItem =
    MARKET_FEASIBILITY_DATA.behindTheScenes.find((item) => item.id === activeBtsId) ??
    MARKET_FEASIBILITY_DATA.behindTheScenes[0];

  return (
    <section
      aria-label="Slide 08: Thị trường, tính khả thi và lợi thế cạnh tranh"
      className="flex h-full w-full flex-col overflow-y-auto px-12 py-4 sm:px-16 lg:px-20"
    >
      <div className="mx-auto my-auto w-full max-w-6xl">
        {/* Slide Header */}
        <div className="border-b border-[#C49A55]/25 pb-3.5 text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#C49A55]">
            SLIDE 08 · THỊ TRƯỜNG, TÍNH KHẢ THI &amp; LỢI THẾ CẠNH TRANH
          </p>
          <h2 className="mt-1.5 text-balance font-serif text-xl font-bold tracking-wide text-[#EDE5D5] sm:text-3xl lg:text-[32px]">
            VIETHIST AI – GIẢI PHÁP SỐ HÓA VÀ TRUYỀN TẢI GIÁ TRỊ LỊCH SỬ
          </h2>
          <p className="mx-auto mt-1.5 max-w-4xl text-balance text-xs text-[#EDE5D5]/75 sm:text-sm">
            Định vị mô hình studio sản xuất phim ngắn lịch sử ứng dụng AI — minh chứng qua sản phẩm thử nghiệm trận Bạch Đằng 938.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Phân mục thị trường và tính khả thi"
          className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-08-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-08-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`border px-4 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C789] ${
                  isSelected
                    ? 'border-[#E4C789] bg-[#261D13] text-[#E4C789]'
                    : 'border-[#C49A55]/30 bg-[#171410] text-[#EDE5D5]/78 hover:border-[#C49A55]/65 hover:text-[#EDE5D5]'
                }`}
              >
                <span className="block text-xs font-semibold tracking-[0.12em] sm:text-[13px]">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Thị trường & Khách hàng */}
        {activeTab === 'thi-truong' && (
          <div
            role="tabpanel"
            id="panel-08-thi-truong"
            aria-labelledby="tab-08-thi-truong"
            className="mt-4 space-y-4"
          >
            {/* Market Problems + Research Disclaimer */}
            <div className="border border-[#C49A55]/35 bg-[#171410] p-4 sm:p-5">
              <div className="flex flex-col justify-between gap-2 border-b border-[#C49A55]/20 pb-2.5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4 shrink-0 text-[#C49A55]" />
                  <h3 className="font-serif text-base font-bold text-[#E4C789] sm:text-lg">
                    Bối cảnh &amp; Vấn đề thị trường quan sát ban đầu
                  </h3>
                </div>
                <span className="border border-[#C49A55]/35 bg-[#10100E] px-2.5 py-1 text-[11px] font-semibold tracking-[0.1em] text-[#C49A55]">
                  NGHIÊN CỨU BAN ĐẦU
                </span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
                {MARKET_FEASIBILITY_DATA.marketProblems.map((problem, index) => (
                  <div
                    key={problem}
                    className="border border-[#C49A55]/20 bg-[#10100E]/80 p-3.5"
                  >
                    <p className="font-serif text-xs font-bold tracking-[0.16em] text-[#C49A55]">
                      VẤN ĐỀ 0{index + 1}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#EDE5D5]/90 sm:text-[13px]">
                      {problem}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-start gap-2.5 border border-[#702A24]/60 bg-[#702A24]/18 px-3.5 py-2.5 text-xs leading-relaxed text-[#EDE5D5]/88">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E4C789]" />
                <span>{MARKET_FEASIBILITY_DATA.marketProblemsNote}</span>
              </div>
            </div>

            {/* 3 Target Customer Segments */}
            <div>
              <div className="mb-2.5 flex items-center gap-2">
                <Users className="h-4 w-4 text-[#C49A55]" />
                <h3 className="font-serif text-base font-bold text-[#E4C789] sm:text-lg">
                  3 Nhóm khách hàng mục tiêu trọng tâm
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                {MARKET_FEASIBILITY_DATA.customerSegments.map((segment) => (
                  <article
                    key={segment.id}
                    className="flex flex-col border border-[#C49A55]/30 bg-[#171410] p-4"
                  >
                    <div className="border-b border-[#C49A55]/20 pb-2.5">
                      <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C49A55]">
                        {segment.code}
                      </p>
                      <h4 className="mt-1 font-serif text-base font-bold text-[#E4C789]">
                        {segment.title}
                      </h4>
                    </div>

                    <div className="mt-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C49A55]">
                        Đối tượng tiêu biểu
                      </p>
                      <ul className="mt-1.5 grid grid-cols-1 gap-1.5">
                        {segment.targets.map((target) => (
                          <li
                            key={target}
                            className="flex items-center gap-2 text-xs text-[#EDE5D5]/90"
                          >
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 bg-[#C49A55]"
                            />
                            <span>{target}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-3 space-y-2 border-t border-[#C49A55]/15 pt-3 text-xs leading-relaxed">
                      <div>
                        <span className="font-semibold text-[#E4C789]">Nhu cầu: </span>
                        <span className="text-[#EDE5D5]/85">{segment.needs}</span>
                      </div>
                      <div className="border-l-2 border-[#C49A55] bg-[#10100E]/75 px-2.5 py-2">
                        <span className="font-semibold text-[#C49A55]">Sản phẩm phù hợp: </span>
                        <span className="text-[#EDE5D5]/90">{segment.productFit}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Giải pháp & Lợi thế */}
        {activeTab === 'giai-phap' && (
          <div
            role="tabpanel"
            id="panel-08-giai-phap"
            aria-labelledby="tab-08-giai-phap"
            className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12"
          >
            {/* 5-point Solution */}
            <div className="border border-[#C49A55]/35 bg-[#171410] p-4 sm:p-5 lg:col-span-5">
              <div className="flex items-center gap-2 border-b border-[#C49A55]/20 pb-2.5">
                <Sparkles className="h-4 w-4 shrink-0 text-[#C49A55]" />
                <h3 className="font-serif text-base font-bold text-[#E4C789] sm:text-lg">
                  Giải pháp của VIETHIST AI
                </h3>
              </div>

              <ul className="mt-3.5 space-y-2.5">
                {MARKET_FEASIBILITY_DATA.solutionPoints.map((point, idx) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 border border-[#C49A55]/20 bg-[#10100E]/80 p-3 text-xs leading-relaxed text-[#EDE5D5]/92 sm:text-[13px]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center border border-[#C49A55]/45 bg-[#261D13] font-serif text-[11px] font-bold text-[#E4C789]">
                      {idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Competitive Advantage Table */}
            <div className="flex flex-col justify-between border border-[#C49A55]/35 bg-[#171410] p-4 sm:p-5 lg:col-span-7">
              <div>
                <div className="flex items-center gap-2 border-b border-[#C49A55]/20 pb-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#C49A55]" />
                  <h3 className="font-serif text-base font-bold text-[#E4C789] sm:text-lg">
                    Lợi thế cạnh tranh cốt lõi
                  </h3>
                </div>

                <div className="mt-3.5 overflow-x-auto border border-[#C49A55]/25">
                  <table className="w-full min-w-[460px] border-collapse text-left text-xs sm:text-[13px]">
                    <thead>
                      <tr className="border-b border-[#C49A55]/30 bg-[#221A12] text-[#E4C789]">
                        <th className="w-36 px-3.5 py-2.5 font-serif font-bold">Tiêu chí</th>
                        <th className="px-3.5 py-2.5 font-serif font-bold">
                          Lợi thế của VIETHIST AI
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {MARKET_FEASIBILITY_DATA.competitiveAdvantages.map((row) => (
                        <tr
                          key={row.criterion}
                          className="border-b border-[#C49A55]/15 bg-[#10100E]/70 last:border-b-0"
                        >
                          <td className="px-3.5 py-2.5 font-semibold text-[#C49A55]">
                            {row.criterion}
                          </td>
                          <td className="px-3.5 py-2.5 leading-relaxed text-[#EDE5D5]/90">
                            {row.advantage}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-3.5 flex items-start gap-2.5 border border-[#C49A55]/30 bg-[#1B1610] px-3.5 py-2.5 text-xs leading-relaxed text-[#EDE5D5]/88">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A55]" />
                <span>{MARKET_FEASIBILITY_DATA.competitiveNote}</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Minh chứng & Kiểm chứng */}
        {activeTab === 'minh-chung' && (
          <div
            role="tabpanel"
            id="panel-08-minh-chung"
            aria-labelledby="tab-08-minh-chung"
            className="mt-4 space-y-4"
          >
            {/* 3 Proofs */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {MARKET_FEASIBILITY_DATA.proofItems.map((item) => (
                <div
                  key={item.id}
                  className="border border-[#C49A55]/35 bg-[#171410] p-3.5"
                >
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C49A55]">
                    {item.label}
                  </p>
                  <h3 className="mt-1 font-serif text-base font-bold text-[#E4C789]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#EDE5D5]/85">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* 6-step Workflow Interactive Bar */}
            <div className="border border-[#C49A55]/35 bg-[#171410] p-4">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#C49A55]" />
                  <h3 className="font-serif text-sm font-bold tracking-wide text-[#E4C789] sm:text-base">
                    Quy trình sản xuất 6 bước chuẩn hóa
                  </h3>
                </div>
                <span className="text-[11px] text-[#EDE5D5]/65">
                  Chọn từng bước để xem trọng tâm kiểm soát
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                {MARKET_FEASIBILITY_DATA.productionWorkflow.map((step, idx) => {
                  const isActive = activeWorkflowIdx === idx;
                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={() => setActiveWorkflowIdx(idx)}
                      className={`flex items-center justify-between border px-3 py-2 text-left text-xs transition-colors ${
                        isActive
                          ? 'border-[#E4C789] bg-[#261D13] text-[#E4C789]'
                          : 'border-[#C49A55]/25 bg-[#10100E] text-[#EDE5D5]/82 hover:border-[#C49A55]/60'
                      }`}
                    >
                      <span className="font-semibold">
                        0{idx + 1}. {step}
                      </span>
                      {idx < MARKET_FEASIBILITY_DATA.productionWorkflow.length - 1 && (
                        <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-[#C49A55]/70 lg:block" />
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 border-l-2 border-[#C49A55] bg-[#10100E]/75 px-3 py-2 text-xs text-[#EDE5D5]/88">
                <strong className="text-[#E4C789]">
                  Bước 0{activeWorkflowIdx + 1} –{' '}
                  {MARKET_FEASIBILITY_DATA.productionWorkflow[activeWorkflowIdx]}:
                </strong>{' '}
                {
                  [
                    'Tổng hợp chính sử và tư liệu văn hóa để khóa thông tin niên đại, nhân vật và bối cảnh.',
                    'Chuyển hóa sử liệu thành kịch bản phân hồi ngắn gọn, giàu nhịp điệu điện ảnh.',
                    'Xây dựng storyboard và bộ mô tả trang phục, chiến thuyền, đạo cụ nhất quán.',
                    'Tạo ảnh tĩnh kiểm chứng trước khi tạo chuyển động video AI nhằm hạn chế lãng phí tín dụng.',
                    'Dựng phim bằng CapCut, ghép giọng thuyết minh, nhạc nền có giấy phép và đồng bộ phụ đề.',
                    'Đối chiếu sử liệu và lỗi hiển thị trước khi bàn giao hoặc công chiếu chính thức.',
                  ][activeWorkflowIdx]
                }
              </p>
            </div>

            {/* Behind-the-Scenes Showcase + Validation Plan */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Behind the scenes */}
              <div className="border border-[#C49A55]/35 bg-[#171410] p-4 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C49A55]/20 pb-2.5">
                  <div className="flex items-center gap-2">
                    <Film className="h-4 w-4 text-[#C49A55]" />
                    <h3 className="font-serif text-sm font-bold text-[#E4C789] sm:text-base">
                      Hậu trường thử nghiệm (Prompt · Storyboard · Kiểm thử)
                    </h3>
                  </div>
                  <div className="flex gap-1.5">
                    {MARKET_FEASIBILITY_DATA.behindTheScenes.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveBtsId(item.id)}
                        className={`border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          activeBtsItem.id === item.id
                            ? 'border-[#E4C789] bg-[#C49A55] text-[#10100E]'
                            : 'border-[#C49A55]/30 bg-[#10100E] text-[#EDE5D5]/80 hover:border-[#C49A55]'
                        }`}
                      >
                        Mẫu 0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-5">
                  <div className="relative aspect-[16/10] overflow-hidden border border-[#C49A55]/30 bg-[#10100E] sm:col-span-2">
                    {!failedImages[activeBtsItem.id] ? (
                      <img
                        src={activeBtsItem.image}
                        alt={activeBtsItem.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [activeBtsItem.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-3 text-center text-xs text-[#EDE5D5]/70">
                        {activeBtsItem.imageAlt}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col justify-center sm:col-span-3">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#C49A55]">
                      {activeBtsItem.stage}
                    </p>
                    <h4 className="mt-1 font-serif text-sm font-bold text-[#E4C789] sm:text-base">
                      {activeBtsItem.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#EDE5D5]/88">
                      {activeBtsItem.detail}
                    </p>
                  </div>
                </div>
              </div>

              {/* Validation Plan */}
              <div className="flex flex-col justify-between border border-[#C49A55]/35 bg-[#171410] p-4 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between border-b border-[#C49A55]/20 pb-2.5">
                    <div className="flex items-center gap-2">
                      <ClipboardCheck className="h-4 w-4 text-[#C49A55]" />
                      <h3 className="font-serif text-sm font-bold text-[#E4C789] sm:text-base">
                        Kế hoạch kiểm chứng thị trường
                      </h3>
                    </div>
                    <span className="border border-[#C49A55]/35 bg-[#10100E] px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-[#C49A55]">
                      DỰ KIẾN
                    </span>
                  </div>

                  <ol className="mt-3 space-y-1.5">
                    {MARKET_FEASIBILITY_DATA.validationPlan.map((step, idx) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#EDE5D5]/90"
                      >
                        <span className="mt-0.5 font-serif text-xs font-bold tabular-nums text-[#C49A55]">
                          0{idx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-3 border border-[#702A24]/60 bg-[#702A24]/18 px-3 py-2 text-[11px] leading-relaxed text-[#EDE5D5]/85">
                  {MARKET_FEASIBILITY_DATA.validationPlanNote}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
