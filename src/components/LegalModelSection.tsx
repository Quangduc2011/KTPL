import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  FileCheck2,
  GitBranch,
  Info,
  Scale,
  Users,
} from 'lucide-react';
import { LEGAL_FOUNDATION_DATA } from '../data/exhibitionData';

type Slide10Tab = 'mo-hinh-co-cau' | 'quan-tri-lo-trinh';

const TABS: { id: Slide10Tab; label: string }[] = [
  { id: 'mo-hinh-co-cau', label: '01 · Mô hình pháp lý & Cơ cấu tổ chức' },
  { id: 'quan-tri-lo-trinh', label: '02 · Nguyên tắc quản trị & Lộ trình pháp lý' },
];

export default function LegalModelSection() {
  const [activeTab, setActiveTab] = useState<Slide10Tab>('mo-hinh-co-cau');

  return (
    <section
      aria-label="Slide 10: Mô hình pháp lý và cơ cấu tổ chức"
      className="flex h-full w-full flex-col overflow-y-auto px-12 py-4 sm:px-16 lg:px-20"
    >
      <div className="mx-auto my-auto w-full max-w-6xl">
        {/* Slide Header */}
        <div className="border-b border-[#C49A55]/25 pb-3 text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#C49A55]">
            SLIDE 10 · MÔ HÌNH PHÁP LÝ VÀ CƠ CẤU TỔ CHỨC
          </p>
          <h2 className="mt-1.5 text-balance font-serif text-xl font-bold tracking-wide text-[#EDE5D5] sm:text-3xl lg:text-[32px]">
            VIETHIST AI – NỀN TẢNG PHÁP LÝ CHO DOANH NGHIỆP SÁNG TẠO
          </h2>
        </div>

        {/* Anchor Banner */}
        <div className="mt-3.5 flex flex-col items-start justify-between gap-3 border border-[#C49A55]/45 bg-[#1B1610] px-4 py-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E4C789]/50 bg-[#38291D]/70 text-[#E4C789]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C49A55]">
                LOẠI HÌNH DOANH NGHIỆP ĐỀ XUẤT
              </p>
              <p className="font-serif text-base font-bold text-[#E4C789] sm:text-lg">
                {LEGAL_FOUNDATION_DATA.modelName}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-[0.1em] text-[#EDE5D5]/85">
            <span className="border border-[#C49A55]/30 bg-[#10100E] px-2.5 py-1">
              2 – 50 Thành viên
            </span>
            <span className="border border-[#C49A55]/30 bg-[#10100E] px-2.5 py-1">
              Trách nhiệm hữu hạn theo vốn góp
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Phân mục pháp lý và tổ chức"
          className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-10-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-10-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`border px-4 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C789] ${
                  isSelected
                    ? 'border-[#E4C789] bg-[#261D13] text-[#E4C789]'
                    : 'border-[#C49A55]/30 bg-[#171410] text-[#EDE5D5]/78 hover:border-[#C49A55]/65 hover:text-[#EDE5D5]'
                }`}
              >
                <span className="block text-xs font-semibold tracking-[0.1em] sm:text-[13px]">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: MÔ HÌNH PHÁP LÝ & CƠ CẤU TỔ CHỨC */}
        {activeTab === 'mo-hinh-co-cau' && (
          <div
            role="tabpanel"
            id="panel-10-mo-hinh-co-cau"
            aria-labelledby="tab-10-mo-hinh-co-cau"
            className="mt-4 space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* 5 Legal Characteristics */}
              <div className="border border-[#C49A55]/35 bg-[#171410] p-4 lg:col-span-6">
                <div className="flex items-center gap-2 border-b border-[#C49A55]/20 pb-2.5">
                  <Scale className="h-4 w-4 text-[#C49A55]" />
                  <h3 className="font-serif text-base font-bold text-[#E4C789]">
                    Đặc điểm pháp lý cơ bản
                  </h3>
                </div>
                <ul className="mt-3 space-y-2">
                  {LEGAL_FOUNDATION_DATA.characteristics.map((trait) => (
                    <li
                      key={trait}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#EDE5D5]/90 sm:text-[13px]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A55]" />
                      <span>{trait}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4 Selection Reasons */}
              <div className="border border-[#C49A55]/35 bg-[#171410] p-4 lg:col-span-6">
                <div className="flex items-center gap-2 border-b border-[#C49A55]/20 pb-2.5">
                  <FileCheck2 className="h-4 w-4 text-[#C49A55]" />
                  <h3 className="font-serif text-base font-bold text-[#E4C789]">
                    4 Lý do VIETHIST AI lựa chọn mô hình
                  </h3>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {LEGAL_FOUNDATION_DATA.selectionReasons.map((reason) => (
                    <div
                      key={reason.order}
                      className="border border-[#C49A55]/20 bg-[#10100E]/80 p-3"
                    >
                      <span className="font-serif text-xs font-bold text-[#C49A55]">
                        {reason.order}
                      </span>
                      <h4 className="mt-0.5 font-serif text-[13px] font-bold text-[#E4C789]">
                        {reason.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#EDE5D5]/84">
                        {reason.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Visual Organizational Hierarchy */}
            <div className="border border-[#C49A55]/35 bg-[#171410] p-4">
              <div className="flex items-center gap-2 border-b border-[#C49A55]/20 pb-2.5">
                <Users className="h-4 w-4 text-[#C49A55]" />
                <h3 className="font-serif text-base font-bold text-[#E4C789]">
                  Sơ đồ cơ cấu tổ chức &amp; phân công nhiệm vụ
                </h3>
              </div>

              {/* Top 3 Governance Tiers */}
              <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-3">
                {LEGAL_FOUNDATION_DATA.orgTopHierarchy.map((tier, idx) => (
                  <div
                    key={tier.role}
                    className={`border p-3 ${
                      idx === 0
                        ? 'border-[#E4C789]/65 bg-[#261D13]'
                        : 'border-[#C49A55]/30 bg-[#10100E]'
                    }`}
                  >
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-[#C49A55]">
                      CẤP {idx + 1}
                    </p>
                    <h4 className="mt-0.5 font-serif text-sm font-bold text-[#E4C789]">
                      {tier.role}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#EDE5D5]/86">
                      {tier.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* 4 Functional Departments */}
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {LEGAL_FOUNDATION_DATA.departments.map((dept) => (
                  <article
                    key={dept.id}
                    className="border border-[#C49A55]/25 bg-[#10100E]/85 p-3"
                  >
                    <h4 className="border-b border-[#C49A55]/15 pb-1.5 font-serif text-[13px] font-bold text-[#E4C789]">
                      {dept.title}
                    </h4>
                    <ul className="mt-2 space-y-1.5">
                      {dept.responsibilities.map((resp) => (
                        <li
                          key={resp}
                          className="flex items-start gap-2 text-[11px] leading-relaxed text-[#EDE5D5]/86"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 bg-[#C49A55]"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: NGUYÊN TẮC QUẢN TRỊ & LỘ TRÌNH PHÁP LÝ */}
        {activeTab === 'quan-tri-lo-trinh' && (
          <div
            role="tabpanel"
            id="panel-10-quan-tri-lo-trinh"
            aria-labelledby="tab-10-quan-tri-lo-trinh"
            className="mt-4 space-y-4"
          >
            {/* 6 Governance Principles */}
            <div className="border border-[#C49A55]/35 bg-[#171410] p-4">
              <div className="flex items-center gap-2 border-b border-[#C49A55]/20 pb-2.5">
                <Scale className="h-4 w-4 text-[#C49A55]" />
                <h3 className="font-serif text-base font-bold text-[#E4C789]">
                  6 Nguyên tắc quản trị nội bộ &amp; quyền lợi thành viên
                </h3>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {LEGAL_FOUNDATION_DATA.governancePrinciples.map((principle) => (
                  <div
                    key={principle.order}
                    className="border border-[#C49A55]/25 bg-[#10100E]/80 p-3"
                  >
                    <span className="font-serif text-xs font-bold text-[#C49A55]">
                      NGUYÊN TẮC {principle.order}
                    </span>
                    <h4 className="mt-0.5 font-serif text-sm font-bold text-[#E4C789]">
                      {principle.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#EDE5D5]/86">
                      {principle.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Legal Transition Roadmap Diagram */}
            <div className="border border-[#C49A55]/35 bg-[#171410] p-4">
              <div className="flex items-center gap-2 border-b border-[#C49A55]/20 pb-2.5">
                <GitBranch className="h-4 w-4 text-[#C49A55]" />
                <h3 className="font-serif text-base font-bold text-[#E4C789]">
                  Lộ trình chuyển đổi loại hình doanh nghiệp khi mở rộng
                </h3>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {LEGAL_FOUNDATION_DATA.legalRoadmapSteps.map((step, idx) => (
                  <div
                    key={step}
                    className="flex items-center justify-between gap-2 border border-[#C49A55]/35 bg-[#10100E] px-3 py-3"
                  >
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.14em] text-[#C49A55]">
                        BƯỚC 0{idx + 1}
                      </p>
                      <p className="mt-0.5 font-serif text-xs font-bold text-[#E4C789]">
                        {step}
                      </p>
                    </div>
                    {idx < LEGAL_FOUNDATION_DATA.legalRoadmapSteps.length - 1 && (
                      <ArrowRight className="hidden h-4 w-4 shrink-0 text-[#C49A55] lg:block" />
                    )}
                  </div>
                ))}
              </div>

              <p className="mt-3 border-l-2 border-[#C49A55] bg-[#10100E]/75 px-3.5 py-2.5 text-xs leading-relaxed text-[#EDE5D5]/90">
                {LEGAL_FOUNDATION_DATA.legalRoadmapNote}
              </p>
            </div>
          </div>
        )}

        {/* Permanent Verbatim Student Educational Disclaimer */}
        <div className="mt-4 flex items-start gap-2.5 border border-[#E4C789]/45 bg-[#1B1610] px-4 py-3 text-xs leading-relaxed text-[#EDE5D5]/92">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E4C789]" />
          <p>{LEGAL_FOUNDATION_DATA.studentDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}
