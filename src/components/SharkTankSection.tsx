import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  ChevronDown,
  ChevronUp,
  Coins,
  ExternalLink,
  Info,
  PieChart,
  RotateCcw,
  ShieldAlert,
  Spotlight,
  Wrench,
} from 'lucide-react';
import {
  AI_TOOL_COMPARISON,
  BUDGET_ALLOCATION_ITEMS,
  CONTINGENCY_BREAKDOWN,
  CONTINGENCY_RULES,
  COST_RISK_TABLE,
  DEFAULT_UNIT_COST_SIMULATION,
  REVENUE_MODEL_DATA,
} from '../data/exhibitionData';
import {
  CAPITAL_CAP_VND,
  calculateBudgetSummary,
  calculateProductUnitEconomics,
  calculateSharkTankValuation,
  formatVnd,
  type ProductCostInput,
} from '../utils/startupFinance';

type Slide09Tab = 'ngan-sach' | 'cong-cu-ai' | 'du-phong-rui-ro' | 'tinh-gia-shark-tank';

const TABS: { id: Slide09Tab; label: string }[] = [
  { id: 'ngan-sach', label: '01 · Nguồn thu & Ngân sách 20M' },
  { id: 'cong-cu-ai', label: '02 · So sánh 7 Công cụ AI' },
  { id: 'du-phong-rui-ro', label: '03 · Dự phòng & Quản trị rủi ro' },
  { id: 'tinh-gia-shark-tank', label: '04 · Giá thành & Shark Tank' },
];

const UNIT_COST_FIELD_LABELS: {
  key: keyof ProductCostInput;
  label: string;
  group: 'direct' | 'allocated' | 'fixed' | 'price';
}[] = [
  { key: 'aiImageCost', label: '1. Chi phí AI tạo hình ảnh', group: 'direct' },
  { key: 'aiVideoCost', label: '2. Chi phí AI tạo video', group: 'direct' },
  { key: 'voiceCost', label: '3. Chi phí giọng đọc / thu âm', group: 'direct' },
  { key: 'audioLicenseCost', label: '4. Chi phí nhạc nền & tài nguyên bản quyền', group: 'direct' },
  { key: 'postProductionCost', label: '5. Chi phí hậu kỳ', group: 'direct' },
  { key: 'researchReviewCost', label: '6. Chi phí nghiên cứu & kiểm duyệt sử liệu', group: 'direct' },
  { key: 'allocatedOpsCost', label: '7. Chi phí cố định phân bổ (mạng, lưu trữ, web)', group: 'allocated' },
  { key: 'revisionCost', label: '8. Dự phòng chỉnh sửa theo sản phẩm', group: 'direct' },
  { key: 'fixedPeriodCost', label: 'Tổng chi phí cố định kỳ (để tính hòa vốn)', group: 'fixed' },
  { key: 'sellingPrice', label: '9. Giá bán dự kiến / 1 sản phẩm', group: 'price' },
];

export default function SharkTankSection() {
  const [activeTab, setActiveTab] = useState<Slide09Tab>('ngan-sach');
  const [expandedBudgetIds, setExpandedBudgetIds] = useState<Record<number, boolean>>({
    1: true,
    14: true,
  });

  const [unitCostInput, setUnitCostInput] = useState<ProductCostInput>(
    DEFAULT_UNIT_COST_SIMULATION
  );
  const [sharkInvestment, setSharkInvestment] = useState<number>(CAPITAL_CAP_VND);
  const [sharkEquity, setSharkEquity] = useState<number>(15);

  const budgetSummary = useMemo(
    () => calculateBudgetSummary(BUDGET_ALLOCATION_ITEMS),
    []
  );

  const unitEconomics = useMemo(
    () => calculateProductUnitEconomics(unitCostInput),
    [unitCostInput]
  );

  const sharkValuation = useMemo(
    () =>
      calculateSharkTankValuation({
        investmentAmount: sharkInvestment,
        equityPercent: sharkEquity,
      }),
    [sharkInvestment, sharkEquity]
  );

  const toggleBudgetRow = (id: number) => {
    setExpandedBudgetIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleUnitCostChange = (key: keyof ProductCostInput, rawValue: string) => {
    const parsed = rawValue === '' ? 0 : Number(rawValue);
    setUnitCostInput((prev) => ({
      ...prev,
      [key]: Number.isFinite(parsed) && parsed >= 0 ? parsed : 0,
    }));
  };

  const implementationSharePercent =
    Math.round((budgetSummary.implementationTotal / budgetSummary.grandTotal) * 10000) / 100;
  const contingencySharePercent =
    Math.round((budgetSummary.contingencyTotal / budgetSummary.grandTotal) * 10000) / 100;

  return (
    <section
      aria-label="Slide 09: Công nghệ, chi phí và chiến lược tài chính"
      className="relative flex h-full w-full flex-col overflow-y-auto bg-[radial-gradient(ellipse_at_top,_rgba(196,154,85,0.16)_0%,_rgba(56,41,29,0.2)_34%,_#10100E_74%)] px-12 py-4 sm:px-16 lg:px-20"
    >
      <div className="mx-auto my-auto w-full max-w-6xl">
        {/* Header */}
        <div className="border-b border-[#C49A55]/25 pb-3 text-center">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.24em] text-[#E4C789]">
            <Spotlight className="h-4 w-4 text-[#C49A55]" />
            <span>SLIDE 09 · KINH DOANH, CÔNG CỤ AI &amp; TÀI CHÍNH KHỞI NGHIỆP</span>
          </div>
          <h2 className="mt-1 text-balance font-serif text-xl font-bold tracking-wide text-[#EDE5D5] sm:text-3xl lg:text-[32px]">
            KẾ HOẠCH VỐN{' '}
            <span className="tabular-nums text-[#E4C789]">20.000.000 VNĐ</span> &amp; MÔ HÌNH TÀI CHÍNH
          </h2>

          {/* Cost Terminology Distinction Bar */}
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-[11px]">
            <span className="border border-[#C49A55]/35 bg-[#171410] px-2.5 py-1 text-[#EDE5D5]/90">
              <strong className="text-[#E4C789]">Giá niêm yết:</strong> công bố của nhà cung cấp
            </span>
            <span className="border border-[#C49A55]/35 bg-[#171410] px-2.5 py-1 text-[#EDE5D5]/90">
              <strong className="text-[#E4C789]">Dự toán:</strong> kế hoạch phân bổ ngân sách 20 triệu
            </span>
            <span className="border border-[#C49A55]/35 bg-[#171410] px-2.5 py-1 text-[#EDE5D5]/90">
              <strong className="text-[#E4C789]">Chi phí thực tế:</strong> khoản đã chi kèm chứng từ
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Phân mục tài chính và công cụ AI"
          className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-09-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-09-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C789] ${
                  isSelected
                    ? 'border-[#E4C789] bg-[#261D13] text-[#E4C789]'
                    : 'border-[#C49A55]/30 bg-[#171410] text-[#EDE5D5]/78 hover:border-[#C49A55]/65 hover:text-[#EDE5D5]'
                }`}
              >
                <span className="block text-xs font-semibold tracking-[0.06em]">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: NGUỒN THU & NGÂN SÁCH 20.000.000 VNĐ */}
        {activeTab === 'ngan-sach' && (
          <div
            role="tabpanel"
            id="panel-09-ngan-sach"
            aria-labelledby="tab-09-ngan-sach"
            className="mt-4 space-y-4"
          >
            {/* Revenue Model */}
            <div className="border border-[#C49A55]/35 bg-[#171410] p-4">
              <div className="flex flex-col justify-between gap-2 border-b border-[#C49A55]/20 pb-2.5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                  <Coins className="h-4 w-4 text-[#C49A55]" />
                  <h3 className="font-serif text-base font-bold text-[#E4C789]">
                    4 Nguồn thu dự kiến (Chiến lược khởi động)
                  </h3>
                </div>
                <span className="border border-[#E4C789]/55 bg-[#261D13] px-2.5 py-1 text-[11px] font-semibold text-[#E4C789]">
                  {REVENUE_MODEL_DATA.primaryNote}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {REVENUE_MODEL_DATA.streams.map((stream) => (
                  <div
                    key={stream.order}
                    className={`border p-3 ${
                      stream.isPrimary
                        ? 'border-[#E4C789]/70 bg-[#261D13]/90'
                        : 'border-[#C49A55]/25 bg-[#10100E]/80'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-xs font-bold text-[#C49A55]">
                        NGUỒN THU {stream.order}
                      </span>
                      {stream.isPrimary && (
                        <span className="bg-[#C49A55] px-1.5 py-0.5 text-[10px] font-bold text-[#10100E]">
                          CHỦ LỰC
                        </span>
                      )}
                    </div>
                    <h4 className="mt-1 font-serif text-sm font-bold text-[#E4C789]">
                      {stream.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#EDE5D5]/85">
                      {stream.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-start gap-2 border border-[#702A24]/60 bg-[#702A24]/18 px-3 py-2 text-xs text-[#EDE5D5]/88">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E4C789]" />
                <span>{REVENUE_MODEL_DATA.adRevenueDisclaimer}</span>
              </div>
            </div>

            {/* Budget Summary + Proportional Bar Chart */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="border border-[#C49A55]/35 bg-[#171410] p-4 lg:col-span-5">
                <div className="flex items-center gap-2 border-b border-[#C49A55]/20 pb-2.5">
                  <PieChart className="h-4 w-4 text-[#C49A55]" />
                  <h3 className="font-serif text-base font-bold text-[#E4C789]">
                    Cơ cấu dự toán tổng hợp (14 mục)
                  </h3>
                </div>

                <div className="mt-3 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between border border-[#C49A55]/20 bg-[#10100E] px-3 py-2.5">
                    <span className="text-[#EDE5D5]/85">
                      Ngân sách triển khai trực tiếp (Mục 1–13)
                    </span>
                    <span className="font-serif text-sm font-bold tabular-nums text-[#E4C789]">
                      {formatVnd(budgetSummary.implementationTotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border border-[#C49A55]/20 bg-[#10100E] px-3 py-2.5">
                    <span className="text-[#EDE5D5]/85">
                      Quỹ dự phòng phát sinh (Mục 14)
                    </span>
                    <span className="font-serif text-sm font-bold tabular-nums text-[#C49A55]">
                      {formatVnd(budgetSummary.contingencyTotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border border-[#E4C789]/70 bg-[#261D13] px-3 py-2.5">
                    <span className="font-semibold text-[#EDE5D5]">
                      TỔNG DỰ TOÁN (KHỚP HẠN MỨC 20M)
                    </span>
                    <span className="font-serif text-base font-bold tabular-nums text-[#E4C789]">
                      {formatVnd(budgetSummary.grandTotal)}
                    </span>
                  </div>
                </div>

                {/* Proportional Visual Bar synced directly to budgetSummary */}
                <div className="mt-4">
                  <div className="mb-1.5 flex justify-between text-[11px] text-[#EDE5D5]/80">
                    <span>Triển khai ({implementationSharePercent}%)</span>
                    <span>Dự phòng ({contingencySharePercent}%)</span>
                  </div>
                  <div
                    role="img"
                    aria-label={`Biểu đồ tỷ trọng ngân sách: triển khai ${implementationSharePercent}% và dự phòng ${contingencySharePercent}%`}
                    className="flex h-4 w-full overflow-hidden border border-[#C49A55]/45 bg-[#10100E]"
                  >
                    <div
                      style={{ width: `${implementationSharePercent}%` }}
                      className="h-full bg-[#C49A55]"
                    />
                    <div
                      style={{ width: `${contingencySharePercent}%` }}
                      className="h-full bg-[#702A24]"
                    />
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    {BUDGET_ALLOCATION_ITEMS.filter((item) => item.amount > 0).map((item) => {
                      const pct = Math.round((item.amount / budgetSummary.grandTotal) * 10000) / 100;
                      return (
                        <div key={item.id} className="flex items-center gap-2 text-[11px]">
                          <span className="w-5 shrink-0 tabular-nums text-[#C49A55]">
                            {String(item.id).padStart(2, '0')}
                          </span>
                          <span className="w-28 shrink-0 truncate text-[#EDE5D5]/80" title={item.title}>
                            {item.title}
                          </span>
                          <div className="h-2 flex-1 bg-[#10100E]">
                            <div
                              style={{ width: `${Math.min(100, Math.max(2, pct * 4.5))}%` }}
                              className={`h-full ${
                                item.isContingency ? 'bg-[#702A24]' : 'bg-[#C49A55]/85'
                              }`}
                            />
                          </div>
                          <span className="w-11 shrink-0 text-right tabular-nums text-[#EDE5D5]/75">
                            {pct}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 14 Expandable Budget Items */}
              <div className="border border-[#C49A55]/35 bg-[#171410] p-4 lg:col-span-7">
                <div className="flex items-center justify-between border-b border-[#C49A55]/20 pb-2.5">
                  <h3 className="font-serif text-base font-bold text-[#E4C789]">
                    Chi tiết 14 hạng mục dự toán (Nhấn để xem phân rã)
                  </h3>
                  <span className="text-[11px] text-[#EDE5D5]/65">
                    3 tháng khởi động
                  </span>
                </div>

                <div className="mt-3 space-y-1.5">
                  {BUDGET_ALLOCATION_ITEMS.map((item) => {
                    const isOpen = Boolean(expandedBudgetIds[item.id]);
                    return (
                      <div
                        key={item.id}
                        className={`border ${
                          item.isContingency
                            ? 'border-[#702A24]/70 bg-[#1B1211]'
                            : 'border-[#C49A55]/25 bg-[#10100E]/85'
                        }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => toggleBudgetRow(item.id)}
                          className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left transition-colors hover:bg-[#221A12]"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="font-serif text-xs font-bold tabular-nums text-[#C49A55]">
                              {String(item.id).padStart(2, '0')}
                            </span>
                            <span className="truncate text-xs font-semibold text-[#EDE5D5] sm:text-[13px]">
                              {item.title}
                            </span>
                          </div>
                          <div className="flex shrink-0 items-center gap-2.5">
                            <span className="font-serif text-xs font-bold tabular-nums text-[#E4C789] sm:text-sm">
                              {formatVnd(item.amount)}
                            </span>
                            {isOpen ? (
                              <ChevronUp className="h-4 w-4 text-[#C49A55]" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-[#C49A55]" />
                            )}
                          </div>
                        </button>

                        {isOpen && (
                          <div className="border-t border-[#C49A55]/15 bg-[#14120F] px-3 py-2.5 text-xs">
                            <ul className="space-y-1">
                              {item.breakdown.map((sub) => (
                                <li
                                  key={sub.label}
                                  className="flex items-start justify-between gap-4 text-[#EDE5D5]/88"
                                >
                                  <span>• {sub.label}</span>
                                  <span className="shrink-0 font-semibold tabular-nums text-[#E4C789]">
                                    {formatVnd(sub.amount)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                            {item.notes && item.notes.length > 0 && (
                              <div className="mt-2 space-y-1 border-t border-[#C49A55]/15 pt-2 text-[11px] text-[#C49A55]">
                                {item.notes.map((note) => (
                                  <p key={note}>※ {note}</p>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SO SÁNH 7 CÔNG CỤ AI */}
        {activeTab === 'cong-cu-ai' && (
          <div
            role="tabpanel"
            id="panel-09-cong-cu-ai"
            aria-labelledby="tab-09-cong-cu-ai"
            className="mt-4 space-y-3.5"
          >
            <div className="flex flex-col justify-between gap-2 border border-[#C49A55]/35 bg-[#171410] px-4 py-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <Wrench className="h-4 w-4 shrink-0 text-[#C49A55]" />
                <p className="text-xs leading-relaxed text-[#EDE5D5]/90 sm:text-[13px]">
                  Bảng đối chiếu minh bạch 7 công cụ: tách rõ <strong className="text-[#E4C789]">Giá niêm yết</strong> (USD/VNĐ theo nhà cung cấp) với <strong className="text-[#E4C789]">Dự toán triển khai</strong>; các gói gắn nhãn <strong className="text-[#E4C789]">Chỉ so sánh</strong> không cộng dồn vào ngân sách.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto border border-[#C49A55]/35 bg-[#171410]">
              <table className="w-full min-w-[980px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#C49A55]/35 bg-[#221A12] text-[#E4C789]">
                    <th className="px-3 py-2.5 font-serif font-bold">Tên công cụ &amp; Nguồn</th>
                    <th className="px-3 py-2.5 font-serif font-bold">Chức năng chính</th>
                    <th className="px-3 py-2.5 font-serif font-bold">Giá niêm yết</th>
                    <th className="px-3 py-2.5 font-serif font-bold">Hạn mức sử dụng</th>
                    <th className="px-3 py-2.5 font-serif font-bold">Ưu điểm</th>
                    <th className="px-3 py-2.5 font-serif font-bold">Hạn chế</th>
                    <th className="px-3 py-2.5 font-serif font-bold">Điều kiện tuổi / tài khoản</th>
                    <th className="px-3 py-2.5 font-serif font-bold">Mức độ phù hợp với VietHist AI</th>
                  </tr>
                </thead>
                <tbody>
                  {AI_TOOL_COMPARISON.map((tool) => (
                    <tr
                      key={tool.id}
                      className="border-b border-[#C49A55]/15 bg-[#10100E]/75 align-top last:border-b-0"
                    >
                      <td className="px-3 py-3">
                        <p className="font-serif text-[13px] font-bold text-[#E4C789]">
                          {tool.name}
                        </p>
                        <a
                          href={tool.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#C49A55] underline decoration-[#C49A55]/50 underline-offset-2 hover:text-[#E4C789]"
                        >
                          <span>{tool.officialLabel}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        {tool.isComparisonOnly && (
                          <span className="mt-1.5 inline-block border border-[#702A24]/80 bg-[#702A24]/30 px-1.5 py-0.5 text-[10px] font-semibold text-[#EDE5D5]">
                            Chỉ so sánh
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-3 leading-relaxed text-[#EDE5D5]/88">
                        {tool.mainFunction}
                      </td>
                      <td className="px-3 py-3 leading-relaxed text-[#EDE5D5]/90">
                        {tool.listedPrice}
                      </td>
                      <td className="px-3 py-3 leading-relaxed text-[#EDE5D5]/85">
                        {tool.usageLimit}
                      </td>
                      <td className="px-3 py-3 leading-relaxed text-[#EDE5D5]/85">
                        {tool.pros}
                      </td>
                      <td className="px-3 py-3 leading-relaxed text-[#EDE5D5]/85">
                        {tool.cons}
                      </td>
                      <td className="px-3 py-3 leading-relaxed text-[#E4C789]/90">
                        {tool.ageCondition}
                      </td>
                      <td className="px-3 py-3 leading-relaxed">
                        <p className="font-semibold text-[#E4C789]">{tool.fitStatus}</p>
                        <p className="mt-1 text-[11px] text-[#EDE5D5]/82">{tool.fitNote}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: DỰ PHÒNG & QUẢN TRỊ RỦI RO */}
        {activeTab === 'du-phong-rui-ro' && (
          <div
            role="tabpanel"
            id="panel-09-du-phong-rui-ro"
            aria-labelledby="tab-09-du-phong-rui-ro"
            className="mt-4 space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* 3.650.000 Contingency Table */}
              <div className="border border-[#C49A55]/35 bg-[#171410] p-4 lg:col-span-7">
                <div className="flex items-center justify-between border-b border-[#C49A55]/20 pb-2.5">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-[#C49A55]" />
                    <h3 className="font-serif text-base font-bold text-[#E4C789]">
                      Cơ cấu Quỹ dự phòng phát sinh (Mục 14)
                    </h3>
                  </div>
                  <span className="font-serif text-sm font-bold tabular-nums text-[#E4C789]">
                    {formatVnd(budgetSummary.contingencyTotal)}
                  </span>
                </div>

                <div className="mt-3 overflow-x-auto border border-[#C49A55]/25">
                  <table className="w-full min-w-[400px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#C49A55]/30 bg-[#221A12] text-[#E4C789]">
                        <th className="px-3 py-2 font-serif font-bold">Nội dung dự phòng</th>
                        <th className="px-3 py-2 text-right font-serif font-bold">Hạn mức dự kiến</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CONTINGENCY_BREAKDOWN.map((line) => (
                        <tr
                          key={line.label}
                          className="border-b border-[#C49A55]/15 bg-[#10100E]/75 last:border-b-0"
                        >
                          <td className="px-3 py-2 text-[#EDE5D5]/90">{line.label}</td>
                          <td className="px-3 py-2 text-right font-semibold tabular-nums text-[#E4C789]">
                            {formatVnd(line.amount)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 4 Contingency Rules */}
              <div className="border border-[#C49A55]/35 bg-[#171410] p-4 lg:col-span-5">
                <h3 className="border-b border-[#C49A55]/20 pb-2.5 font-serif text-base font-bold text-[#E4C789]">
                  4 Nguyên tắc sử dụng quỹ dự phòng
                </h3>
                <ul className="mt-3 space-y-2">
                  {CONTINGENCY_RULES.map((rule, idx) => (
                    <li
                      key={rule}
                      className="flex items-start gap-2.5 border border-[#C49A55]/20 bg-[#10100E]/80 p-2.5 text-xs leading-relaxed text-[#EDE5D5]/90"
                    >
                      <span className="font-serif font-bold text-[#C49A55]">0{idx + 1}.</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 7-Row Cost Risk Table */}
            <div className="border border-[#C49A55]/35 bg-[#171410] p-4">
              <div className="flex flex-col justify-between gap-1 border-b border-[#C49A55]/20 pb-2.5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-[#C49A55]" />
                  <h3 className="font-serif text-base font-bold text-[#E4C789]">
                    Bảng 7 tình huống rủi ro chi phí &amp; biện pháp kiểm soát
                  </h3>
                </div>
                <span className="text-[11px] text-[#C49A55]">
                  Ánh xạ vào quỹ 3.650.000 VNĐ — không tính trùng lặp vào tổng vốn 20M
                </span>
              </div>

              <div className="mt-3 overflow-x-auto border border-[#C49A55]/25">
                <table className="w-full min-w-[760px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#C49A55]/30 bg-[#221A12] text-[#E4C789]">
                      <th className="px-3 py-2 font-serif font-bold">Tình huống</th>
                      <th className="px-3 py-2 font-serif font-bold">Nguyên nhân</th>
                      <th className="px-3 py-2 font-serif font-bold">Hạng mục chi</th>
                      <th className="px-3 py-2 text-right font-serif font-bold">Mức dự phòng</th>
                      <th className="px-3 py-2 font-serif font-bold">Biện pháp kiểm soát</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COST_RISK_TABLE.map((row) => (
                      <tr
                        key={row.scenario}
                        className="border-b border-[#C49A55]/15 bg-[#10100E]/75 align-top last:border-b-0"
                      >
                        <td className="px-3 py-2.5 font-semibold text-[#E4C789]">
                          {row.scenario}
                        </td>
                        <td className="px-3 py-2.5 leading-relaxed text-[#EDE5D5]/85">
                          {row.cause}
                        </td>
                        <td className="px-3 py-2.5 leading-relaxed text-[#C49A55]">
                          {row.budgetLine}
                        </td>
                        <td className="px-3 py-2.5 text-right font-semibold tabular-nums text-[#E4C789]">
                          {formatVnd(row.contingencyAmount)}
                        </td>
                        <td className="px-3 py-2.5 leading-relaxed text-[#EDE5D5]/88">
                          {row.controlMeasure}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CÔNG CỤ TÍNH GIÁ THÀNH & ĐỊNH GIÁ SHARK TANK */}
        {activeTab === 'tinh-gia-shark-tank' && (
          <div
            role="tabpanel"
            id="panel-09-tinh-gia-shark-tank"
            aria-labelledby="tab-09-tinh-gia-shark-tank"
            className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12"
          >
            {/* Interactive Unit Cost & Break-Even Calculator */}
            <div className="border border-[#C49A55]/35 bg-[#171410] p-4 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C49A55]/20 pb-2.5">
                <div className="flex items-center gap-2">
                  <Calculator className="h-4 w-4 text-[#C49A55]" />
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#E4C789]">
                      Mô phỏng tính giá thành 1 sản phẩm &amp; điểm hòa vốn
                    </h3>
                    <p className="text-[11px] font-semibold text-[#C49A55]">
                      Ví dụ mô phỏng – có thể chỉnh sửa (không phải hợp đồng thực tế)
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setUnitCostInput(DEFAULT_UNIT_COST_SIMULATION)}
                  className="inline-flex items-center gap-1.5 border border-[#C49A55]/40 bg-[#10100E] px-2.5 py-1 text-[11px] font-semibold text-[#E4C789] hover:border-[#E4C789]"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Khôi phục ví dụ</span>
                </button>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {UNIT_COST_FIELD_LABELS.map((field) => (
                  <label
                    key={field.key}
                    className="flex flex-col gap-1 border border-[#C49A55]/20 bg-[#10100E]/80 px-2.5 py-2"
                  >
                    <span className="text-[11px] text-[#EDE5D5]/85">{field.label}</span>
                    <input
                      type="number"
                      min={0}
                      step={50000}
                      value={unitCostInput[field.key]}
                      onChange={(e) => handleUnitCostChange(field.key, e.target.value)}
                      className="w-full border border-[#C49A55]/35 bg-[#171410] px-2.5 py-1 font-serif text-sm font-bold tabular-nums text-[#E4C789] focus:border-[#E4C789] focus:outline-none"
                    />
                  </label>
                ))}
              </div>

              {/* Computed Results */}
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <div className="border border-[#C49A55]/30 bg-[#10100E] p-2.5">
                  <p className="text-[10px] uppercase tracking-[0.1em] text-[#C49A55]">
                    Tổng giá thành
                  </p>
                  <p className="mt-1 font-serif text-sm font-bold tabular-nums text-[#EDE5D5]">
                    {formatVnd(unitEconomics.totalUnitCost)}
                  </p>
                </div>
                <div className="border border-[#C49A55]/30 bg-[#10100E] p-2.5">
                  <p className="text-[10px] uppercase tracking-[0.1em] text-[#C49A55]">
                    Lợi nhuận gộp
                  </p>
                  <p
                    className={`mt-1 font-serif text-sm font-bold tabular-nums ${
                      unitEconomics.grossProfit >= 0 ? 'text-[#E4C789]' : 'text-red-400'
                    }`}
                  >
                    {formatVnd(unitEconomics.grossProfit)}
                  </p>
                </div>
                <div className="border border-[#C49A55]/30 bg-[#10100E] p-2.5">
                  <p className="text-[10px] uppercase tracking-[0.1em] text-[#C49A55]">
                    Tỷ suất LN gộp
                  </p>
                  <p className="mt-1 font-serif text-sm font-bold tabular-nums text-[#E4C789]">
                    {unitEconomics.grossMarginPercent}%
                  </p>
                </div>
                <div className="border border-[#E4C789]/55 bg-[#261D13] p-2.5">
                  <p className="text-[10px] uppercase tracking-[0.1em] text-[#C49A55]">
                    Điểm hòa vốn
                  </p>
                  <p className="mt-1 font-serif text-sm font-bold tabular-nums text-[#E4C789]">
                    {unitEconomics.breakEvenUnits !== null
                      ? `${unitEconomics.breakEvenUnits} sản phẩm`
                      : 'Chưa hòa vốn'}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Shark Tank Valuation Simulator */}
            <div className="flex flex-col justify-between border border-[#C49A55]/35 bg-[#171410] p-4 lg:col-span-5">
              <div>
                <div className="border-b border-[#C49A55]/20 pb-2.5">
                  <h3 className="font-serif text-base font-bold text-[#E4C789]">
                    Mô phỏng đàm phán Shark Tank
                  </h3>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#C49A55]">
                    Ví dụ mô phỏng – có thể chỉnh sửa tỷ lệ góp vốn
                  </p>
                </div>

                <div className="mt-3 space-y-3">
                  <label className="flex flex-col gap-1 border border-[#C49A55]/25 bg-[#10100E] px-3 py-2.5">
                    <span className="text-xs text-[#EDE5D5]/88">
                      Số vốn kêu gọi (VNĐ)
                    </span>
                    <input
                      type="number"
                      min={0}
                      step={1000000}
                      value={sharkInvestment}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setSharkInvestment(Number.isFinite(val) && val >= 0 ? val : 0);
                      }}
                      className="w-full border border-[#C49A55]/35 bg-[#171410] px-2.5 py-1.5 font-serif text-sm font-bold tabular-nums text-[#E4C789] focus:border-[#E4C789] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1 border border-[#C49A55]/25 bg-[#10100E] px-3 py-2.5">
                    <span className="text-xs text-[#EDE5D5]/88">
                      Tỷ lệ phần vốn góp đề xuất (%)
                    </span>
                    <input
                      type="number"
                      min={0.1}
                      max={100}
                      step={1}
                      value={sharkEquity}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setSharkEquity(Number.isFinite(val) && val >= 0 ? Math.min(100, val) : 0);
                      }}
                      className="w-full border border-[#C49A55]/35 bg-[#171410] px-2.5 py-1.5 font-serif text-sm font-bold tabular-nums text-[#E4C789] focus:border-[#E4C789] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="mt-3.5 space-y-2">
                  <div className="flex items-center justify-between border border-[#E4C789]/55 bg-[#261D13] px-3 py-2.5 text-xs">
                    <span className="text-[#EDE5D5]/90">Định giá sau đầu tư (Post-money)</span>
                    <span className="font-serif text-sm font-bold tabular-nums text-[#E4C789]">
                      {sharkValuation.postMoneyValuation !== null
                        ? formatVnd(sharkValuation.postMoneyValuation)
                        : 'Chưa xác định'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border border-[#C49A55]/25 bg-[#10100E] px-3 py-2.5 text-xs">
                    <span className="text-[#EDE5D5]/90">Định giá trước đầu tư (Pre-money)</span>
                    <span className="font-serif text-sm font-bold tabular-nums text-[#EDE5D5]">
                      {sharkValuation.preMoneyValuation !== null
                        ? formatVnd(sharkValuation.preMoneyValuation)
                        : 'Chưa xác định'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border border-[#C49A55]/25 bg-[#10100E] px-3 py-2 text-xs">
                    <span className="text-[#EDE5D5]/80">Tỷ lệ nhóm sáng lập nắm giữ</span>
                    <span className="font-serif font-bold tabular-nums text-[#C49A55]">
                      {sharkValuation.founderPercent}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3.5 flex items-start gap-2 border border-[#702A24]/60 bg-[#702A24]/20 px-3 py-2.5 text-[11px] leading-relaxed text-[#EDE5D5]/90">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E4C789]" />
                <span>
                  Phương án mô phỏng đàm phán Shark Tank — không phải định giá doanh nghiệp đã được kiểm toán hoặc thẩm định.
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
