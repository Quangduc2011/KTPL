export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ProjectPillar {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface ContextBeat {
  id: string;
  era: string;
  heading: string;
  narrative: string;
}

export interface BattleStage {
  id: string;
  stageNumber: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export interface MilitaryArtFactor {
  id: string;
  orderLabel: string;
  title: string;
  description: string;
}

export interface AiHighlight {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface TimelineMilestone {
  year: string;
  eraLabel: string;
  title: string;
  summary: string;
  detail: string;
  location: string;
}

export interface QuizOption {
  key: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface TeamMember {
  order: string;
  name: string;
}

export const ARTWORK_ASSETS = {
  heroFleet: '/src/assets/images/hero_bach_dang_fleet_1796366950652.jpg',
  ngoQuyenStrategy: '/src/assets/images/ngo_quyen_strategy_1796366951507.jpg',
  woodenStakes: '/src/assets/images/bach_dang_wooden_stakes_1796366951029.jpg',
  cinemaPoster: '/src/assets/images/cinema_poster_still_1796366952111.jpg',
  stage1DaiLa: '/src/assets/images/stage1_dai_la_march_1796376459004.jpg',
  stage3Decoy: '/src/assets/images/stage3_decoy_boats_1796376459338.jpg',
  victory939: '/src/assets/images/ngo_quyen_victory_939_1796376463987.jpg',
  feasibilitySetup: '/src/assets/images/feasibility_setup_1796377416794.jpg',
  feasibilityEthics: '/src/assets/images/feasibility_ethics_1796377417971.jpg',
  feasibilityProduct: '/src/assets/images/feasibility_product_1796377417107.jpg',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'trang-chu', label: 'Trang chủ', href: '#trang-chu' },
  { id: 've-du-an', label: 'Dự án', href: '#ve-du-an' },
  { id: 'boi-canh', label: 'Bối cảnh', href: '#boi-canh' },
  { id: 'dien-bien', label: 'Diễn biến', href: '#dien-bien' },
  { id: 'nghe-thuat', label: 'Quân sự', href: '#nghe-thuat' },
  { id: 'trac-nghiem', label: 'Trắc nghiệm', href: '#trac-nghiem' },
  { id: 'phong-chieu', label: 'Phòng chiếu', href: '#phong-chieu' },
  { id: 'thanh-vien', label: 'Thành viên', href: '#thanh-vien' },
];

export const PROJECT_PILLARS: ProjectPillar[] = [
  {
    id: 'gia-tri-lich-su',
    index: '01',
    title: 'GIÁ TRỊ LỊCH SỬ',
    description:
      'Gìn giữ và lan tỏa những trang sử hào hùng, giúp kiến thức lịch sử dân tộc trở nên gần gũi và giàu cảm xúc hơn với người xem.',
  },
  {
    id: 'suc-manh-ai',
    index: '02',
    title: 'SỨC MẠNH CÔNG NGHỆ AI',
    description:
      'Ứng dụng trí tuệ nhân tạo trong xây dựng nhân vật, bối cảnh, mô phỏng chiến trận và hậu kỳ phim ngắn lịch sử.',
  },
  {
    id: 'sang-tao-dien-anh',
    index: '03',
    title: 'SÁNG TẠO ĐIỆN ẢNH',
    description:
      'Kết hợp hình ảnh, âm thanh, lời thuyết minh và nhịp điệu kể chuyện điện ảnh để tái hiện quá khứ một cách sống động.',
  },
];

export const CONTEXT_BEATS: ContextBeat[] = [
  {
    id: 'tu-chu-931',
    era: 'Năm 931',
    heading: 'Khôi phục quyền tự chủ',
    narrative:
      'Năm 931, Dương Đình Nghệ đánh đuổi quân Nam Hán, giành lại quyền tự chủ và xưng Tiết độ sứ Tĩnh Hải quân, đặt nền móng cho tinh thần tự cường của dân tộc.',
  },
  {
    id: 'bien-co-937',
    era: 'Cuối năm 937',
    heading: 'Biến cố phản nghịch và cuộc tiến quân ra Bắc',
    narrative:
      'Cuối năm 937, nha tướng Kiều Công Tiễn sát hại Dương Đình Nghệ để cướp quyền. Trước hành động phản bội ấy, Ngô Quyền – con rể và là tướng tài của Dương Đình Nghệ – đã tập hợp lực lượng từ Ái Châu tiến quân ra Bắc để trừng trị kẻ phản nghịch.',
  },
  {
    id: 'nam-han-xam-luoc',
    era: 'Trước thềm 938',
    heading: 'Kiều Công Tiễn cầu cứu, Nam Hán cất quân xâm lược',
    narrative:
      'Kiều Công Tiễn hoảng sợ, sai người mang vàng bạc sang cầu cứu nhà Nam Hán. Vua Nam Hán Lưu Cung nhân cơ hội này quyết định xâm lược Tĩnh Hải quân lần thứ hai, giao cho Lưu Hoằng Tháo trực tiếp chỉ huy đạo thủy quân tiến vào nước ta.',
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '931',
    eraLabel: 'Nền tự chủ',
    title: 'Dương Đình Nghệ giành lại quyền tự chủ',
    summary: 'Dương Đình Nghệ đánh đuổi quân Nam Hán, xưng Tiết độ sứ Tĩnh Hải quân.',
    detail:
      'Dương Đình Nghệ tiến quân ra Đại La đánh tan lực lượng xâm lược Nam Hán, giành lại quyền tự chủ cho người Việt.',
    location: 'Thành Đại La · Tĩnh Hải quân',
  },
  {
    year: '937',
    eraLabel: 'Biến cố nội bộ',
    title: 'Kiều Công Tiễn sát hại Dương Đình Nghệ',
    summary: 'Kiều Công Tiễn phản bội, đoạt quyền rồi cầu cứu nhà Nam Hán.',
    detail:
      'Cuối năm 937, Kiều Công Tiễn sát hại Dương Đình Nghệ; Ngô Quyền từ Ái Châu dấy binh ra Bắc trừng trị kẻ phản nghịch, khiến Kiều Công Tiễn cầu viện Nam Hán.',
    location: 'Ái Châu – Đại La',
  },
  {
    year: '938',
    eraLabel: 'Quyết chiến Bạch Đằng',
    title: 'Ngô Quyền đại phá quân Nam Hán',
    summary: 'Trận địa cọc ngầm và con nước thủy triều nhấn chìm thủy quân Lưu Hoằng Tháo.',
    detail:
      'Ngô Quyền dẹp xong Kiều Công Tiễn, bố trí bãi cọc nhọn trên sông Bạch Đằng và dùng thuyền nhẹ nhử địch vào đúng lúc thủy triều rút để phản công toàn thắng.',
    location: 'Cửa sông Bạch Đằng',
  },
  {
    year: '939',
    eraLabel: 'Kỷ nguyên độc lập',
    title: 'Ngô Quyền lên ngôi vua, lập nhà Ngô',
    summary: 'Ngô Quyền xưng Ngô Vương, đóng đô ở Cổ Loa, mở kỷ nguyên độc lập lâu dài.',
    detail:
      'Sau chiến thắng Bạch Đằng, năm 939 Ngô Quyền lên ngôi vua, xưng Ngô Vương, đóng đô ở Cổ Loa và thành lập nhà Ngô — khẳng định nền độc lập tự chủ của đất nước.',
    location: 'Kinh đô Cổ Loa',
  },
];

export const BATTLE_STAGES: BattleStage[] = [
  {
    id: 'giai-doan-1',
    stageNumber: '01',
    label: 'GIAI ĐOẠN 1',
    title: 'DẸP LOẠN TRONG NƯỚC',
    description:
      'Ngô Quyền tập hợp lực lượng, tiến ra thành Đại La, bao vây và tiêu diệt Kiều Công Tiễn trước khi quân Nam Hán kịp tiến vào biên giới.',
    image: ARTWORK_ASSETS.stage1DaiLa,
    imageAlt: 'Quân đội Ngô Quyền tiến ra thành Đại La trừng trị Kiều Công Tiễn năm 938',
    imageCaption: 'Giai đoạn 1 · Ngô Quyền hành quân ra Đại La, ổn định nội bộ trước khi đón đánh ngoại xâm.',
  },
  {
    id: 'giai-doan-2',
    stageNumber: '02',
    label: 'GIAI ĐOẠN 2',
    title: 'CHUẨN BỊ TRẬN ĐỊA',
    description:
      'Nhận định vị trí chiến lược của sông Bạch Đằng, Ngô Quyền cho quân bí mật bố trí trận địa cọc nhọn dưới lòng sông, tính toán quy luật thủy triều để tạo thế trận quyết định.',
    image: ARTWORK_ASSETS.ngoQuyenStrategy,
    imageAlt: 'Ngô Quyền nghiên cứu sa bàn cửa sông Bạch Đằng và kế sách đóng cọc nhọn',
    imageCaption: 'Giai đoạn 2 · Tính toán con nước thủy triều và bí mật đóng cọc nhọn bịt sắt dưới lòng sông.',
  },
  {
    id: 'giai-doan-3',
    stageNumber: '03',
    label: 'GIAI ĐOẠN 3',
    title: 'NHỬ ĐỊCH VÀO TRẬN ĐỊA',
    description:
      'Khi quân Nam Hán do Lưu Hoằng Tháo chỉ huy tiến vào cửa sông Bạch Đằng, quân ta sử dụng thuyền nhẹ khiêu chiến rồi giả vờ rút lui lên thượng lưu, dụ đối phương tiến sâu vào trận địa.',
    image: ARTWORK_ASSETS.stage3Decoy,
    imageAlt: 'Thuyền nhẹ Đại Việt khiêu chiến và nhử hạm đội lớn Nam Hán tiến sâu vào cửa sông Bạch Đằng',
    imageCaption: 'Giai đoạn 3 · Thuyền nhẹ cơ động khiêu chiến, dẫn dụ thủy quân Nam Hán vượt qua bãi cọc khi triều lên.',
  },
  {
    id: 'giai-doan-4',
    stageNumber: '04',
    label: 'GIAI ĐOẠN 4',
    title: 'PHẢN CÔNG VÀ TOÀN THẮNG',
    description:
      'Khi thủy triều rút, những chiến thuyền lớn của Nam Hán bị mắc cạn và va phải bãi cọc ngầm. Ngô Quyền lập tức phát lệnh phản công, quân ta đồng loạt tiến công khiến quân địch đại bại. Lưu Hoằng Tháo tử trận.',
    image: ARTWORK_ASSETS.woodenStakes,
    imageAlt: 'Chiến thuyền Nam Hán mắc cạn và vỡ nát trên bãi cọc ngầm khi thủy triều rút',
    imageCaption: 'Giai đoạn 4 · Nước triều rút lộ bãi cọc nhọn, quân ta đồng loạt phản công đánh tan quân xâm lược.',
  },
];

export const MILITARY_ART_FACTORS: MilitaryArtFactor[] = [
  {
    id: 'bo-tri-tran-dia',
    orderLabel: 'THỨ NHẤT',
    title: 'NGHỆ THUẬT BỐ TRÍ TRẬN ĐỊA',
    description:
      'Ngô Quyền cho đóng cọc nhọn dưới lòng sông Bạch Đằng, tạo nên một trận địa thủy chiến được chuẩn bị từ trước.',
  },
  {
    id: 'quy-luat-thuy-trieu',
    orderLabel: 'THỨ HAI',
    title: 'LỢI DỤNG QUY LUẬT THỦY TRIỀU',
    description:
      'Quân ta lựa chọn thời điểm triều lên để che giấu bãi cọc, sau đó dụ chiến thuyền đối phương tiến vào. Khi thủy triều rút, bãi cọc phát huy tác dụng, khiến thuyền địch mắc cạn và bị phá hủy.',
  },
  {
    id: 'nghi-binh-phan-cong',
    orderLabel: 'THỨ BA',
    title: 'NGHI BINH VÀ PHẢN CÔNG',
    description:
      'Việc sử dụng thuyền nhẹ khiêu chiến rồi giả vờ rút lui đã khiến quân Nam Hán chủ quan, tiến sâu vào khu vực phục kích.',
  },
];

export const OUTCOME_DATA = {
  results: [
    'Quân Nam Hán thất bại nặng nề.',
    'Lưu Hoằng Tháo tử trận.',
    'Vua Nam Hán buộc phải rút quân.',
    'Âm mưu xâm lược Tĩnh Hải quân bị đập tan.',
    'Năm 939, Ngô Quyền lên ngôi vua, xưng Ngô Vương, đóng đô ở Cổ Loa và thành lập nhà Ngô.',
  ],
  significance: [
    'Chấm dứt thời kỳ Bắc thuộc kéo dài hơn một nghìn năm.',
    'Khẳng định ý chí độc lập, tự chủ và sức mạnh của dân tộc Việt Nam.',
    'Mở ra thời kỳ xây dựng và phát triển quốc gia độc lập, tự chủ lâu dài.',
    'Đặt nền móng cho sự phát triển rực rỡ của các triều đại phong kiến Việt Nam sau này.',
  ],
};

export const AI_HIGHLIGHTS: AiHighlight[] = [
  {
    id: 'bam-sat-su-lieu',
    number: '01',
    title: 'BÁM SÁT SỬ LIỆU – GIỮ TRỌN HỒN CỐT THUẦN VIỆT',
    description:
      'Nhóm tinh chỉnh nhiều câu lệnh AI chi tiết nhằm tái hiện nhân vật Ngô Quyền, binh sĩ Tĩnh Hải quân, chiến thuyền và bối cảnh thế kỷ X, hướng đến sự phù hợp với lịch sử Việt Nam.',
    image: ARTWORK_ASSETS.heroFleet,
    imageAlt: 'Tái hiện chiến thuyền và trang phục quân lính Tĩnh Hải quân thế kỷ X bằng AI',
  },
  {
    id: 'tai-hien-tran-dia',
    number: '02',
    title: 'TÁI HIỆN TRẬN ĐỊA – TRỰC QUAN HÓA CHIẾN THUẬT',
    description:
      'Ứng dụng AI để mô phỏng diễn biến thủy triều, trận địa cọc ngầm, những chiến thuyền trên sông và khoảnh khắc quân ta phản công.',
    image: ARTWORK_ASSETS.woodenStakes,
    imageAlt: 'Mô phỏng trận địa cọc ngầm và thủy triều trên sông Bạch Đằng',
  },
  {
    id: 'trai-nghiem-dien-anh',
    number: '03',
    title: 'TRẢI NGHIỆM ĐIỆN ẢNH – KẾT HỢP NGHE VÀ NHÌN',
    description:
      'Kết hợp hình ảnh AI, giọng thuyết minh, lời thoại nhân vật, nhạc nền sử thi và hiệu ứng âm thanh chiến trận để tạo nên trải nghiệm lịch sử sống động.',
    image: ARTWORK_ASSETS.victory939,
    imageAlt: 'Không gian âm thanh hào hùng và hình ảnh trống đồng trong trải nghiệm điện ảnh lịch sử',
  },
];

// STRICTLY PRESERVED — DO NOT MODIFY QUIZ QUESTIONS, OPTIONS, ANSWERS, OR EXPLANATIONS
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question:
      'Năm 938, vị tướng nào đã lãnh đạo quân dân Tĩnh Hải quân đánh bại quân Nam Hán trên sông Bạch Đằng?',
    options: [
      { key: 'A', text: 'Dương Đình Nghệ' },
      { key: 'B', text: 'Ngô Quyền' },
      { key: 'C', text: 'Lê Hoàn' },
      { key: 'D', text: 'Trần Hưng Đạo' },
    ],
    correctKey: 'B',
    explanation: 'Ngô Quyền là người trực tiếp lãnh đạo chiến thắng Bạch Đằng năm 938.',
  },
  {
    id: 2,
    question:
      'Vũ khí và chiến thuật đặc biệt nào đã góp phần quyết định thắng lợi của quân ta trong trận Bạch Đằng năm 938?',
    options: [
      { key: 'A', text: 'Sử dụng hỏa công trên diện rộng.' },
      { key: 'B', text: 'Dùng voi chiến tấn công.' },
      { key: 'C', text: 'Đóng cọc nhọn dưới lòng sông, lợi dụng thủy triều.' },
      { key: 'D', text: 'Dùng máy bắn đá từ hai bên bờ.' },
    ],
    correctKey: 'C',
    explanation:
      'Ngô Quyền cho đóng cọc nhọn dưới lòng sông và lợi dụng quy luật thủy triều để đánh bại chiến thuyền quân Nam Hán.',
  },
  {
    id: 3,
    question:
      'Chiến thắng Bạch Đằng năm 938 có ý nghĩa lịch sử quan trọng nhất là gì?',
    options: [
      { key: 'A', text: 'Mở rộng lãnh thổ xuống phương Nam.' },
      { key: 'B', text: 'Chấm dứt hơn 1.000 năm Bắc thuộc, mở ra thời kỳ độc lập tự chủ.' },
      { key: 'C', text: 'Thống nhất toàn bộ các quốc gia Đông Nam Á.' },
      { key: 'D', text: 'Đánh dấu sự thành lập nhà nước Đại Việt.' },
    ],
    correctKey: 'B',
    explanation:
      'Chiến thắng đã chấm dứt thời kỳ Bắc thuộc kéo dài, mở ra kỷ nguyên độc lập, tự chủ của dân tộc.',
  },
];

// STRICTLY PRESERVED — DO NOT CHANGE VIDEO SOURCE/CONFIG
export const CINEMA_METADATA = {
  title: 'BẠCH ĐẰNG 938 – BẢN HÙNG CA ĐỘC LẬP',
  genre: 'Phim ngắn lịch sử – Chiến tranh – Tái hiện lịch sử bằng AI.',
  event: 'Chiến thắng Bạch Đằng năm 938.',
  centralFigure: 'Ngô Quyền.',
  concept:
    'Tái hiện diễn biến và tinh thần chiến đấu của quân dân ta trong chiến thắng Bạch Đằng thông qua hình ảnh, âm thanh và công nghệ AI.',
  note: 'Đây là sản phẩm tái hiện lịch sử có sử dụng công nghệ AI, hình ảnh trong phim mang tính minh họa nghệ thuật.',
  officialVideoUrl: null as string | null,
};

// STRICTLY PRESERVED — 12 TEAM MEMBERS
export const TEAM_MEMBERS: TeamMember[] = [
  { order: '01', name: 'Vi Quang Đức' },
  { order: '02', name: 'Lương Đình Nguyên' },
  { order: '03', name: 'Lê Gia Bảo' },
  { order: '04', name: 'Lục Phương Linh' },
  { order: '05', name: 'Hùng Gia Linh' },
  { order: '06', name: 'Lương Thúy Nga' },
  { order: '07', name: 'Nguyễn Thị Hiền' },
  { order: '08', name: 'Đinh Thị Kim Bông' },
  { order: '09', name: 'Sùng Nhân Xuân' },
  { order: '10', name: 'Nông Thu Thủy' },
  { order: '11', name: 'Hoàng Minh Quang' },
  { order: '12', name: 'Lò Thị Hồng Thắm' },
];

import type { BudgetCategoryItem } from '../utils/startupFinance';

// ============================================================================
// SLIDE 08 – THỊ TRƯỜNG, TÍNH KHẢ THI VÀ LỢI THẾ CẠNH TRANH
// ============================================================================

export const MARKET_FEASIBILITY_DATA = {
  marketProblems: [
    'Phương thức tiếp cận lịch sử truyền thống đôi khi chưa tạo đủ sự hấp dẫn đối với một bộ phận người trẻ.',
    'Sản xuất phim lịch sử theo phương thức truyền thống có thể đòi hỏi nhiều chi phí về nhân sự, thiết bị, bối cảnh và thời gian.',
    'Các tổ chức giáo dục, bảo tàng và đơn vị văn hóa có nhu cầu sử dụng hình thức trực quan để truyền tải nội dung lịch sử.',
  ],
  marketProblemsNote:
    'Lưu ý: Đây là các vấn đề nghiên cứu ban đầu, chưa phải kết luận khảo sát thị trường. Chưa công bố tỷ lệ phần trăm hay số liệu thống kê thị trường chính thức.',
  customerSegments: [
    {
      id: 'giao-duc',
      code: 'NHÓM 1',
      title: 'GIÁO DỤC',
      targets: [
        'Trường học',
        'Giáo viên',
        'Trung tâm giáo dục',
        'Đơn vị sản xuất học liệu',
      ],
      needs:
        'Cần tư liệu trực quan, ngắn gọn, bám sát chương trình và chuẩn sử liệu để minh họa bài giảng trên lớp.',
      productFit:
        'Gói video ngắn lịch sử theo chuyên đề bài học, kèm bản thuyết minh và phụ đề chuẩn hóa.',
    },
    {
      id: 'van-hoa-di-san',
      code: 'NHÓM 2',
      title: 'VĂN HÓA VÀ DI SẢN',
      targets: [
        'Bảo tàng',
        'Khu di tích lịch sử',
        'Đơn vị quản lý di sản',
        'Tổ chức hoạt động văn hóa',
      ],
      needs:
        'Cần nội dung tái hiện không gian, nhân vật và diễn biến sự kiện để trình chiếu tại khu trưng bày hoặc giới thiệu di tích.',
      productFit:
        'Video tái hiện sự kiện lịch sử gắn với di tích, trình chiếu màn hình 16:9 tại không gian triển lãm.',
    },
    {
      id: 'truyen-thong',
      code: 'NHÓM 3',
      title: 'TRUYỀN THÔNG',
      targets: [
        'Đơn vị truyền thông',
        'Đơn vị tổ chức sự kiện',
        'Nhà sáng tạo nội dung lịch sử',
        'Đơn vị quảng bá du lịch văn hóa',
      ],
      needs:
        'Cần video kể chuyện giàu cảm xúc, thời lượng linh hoạt cho sự kiện kỷ niệm, chiến dịch văn hóa và nền tảng số.',
      productFit:
        'Phim ngắn đặt hàng theo kịch bản riêng, tùy chỉnh giọng đọc, nhịp dựng và định dạng đa nền tảng.',
    },
  ],
  solutionPoints: [
    'Sản xuất phim ngắn lịch sử bằng công nghệ AI.',
    'Tạo hình nhân vật, bối cảnh và chuyển động.',
    'Tái hiện sự kiện lịch sử bằng hình ảnh và âm thanh.',
    'Kiểm duyệt nội dung dựa trên tư liệu lịch sử.',
    'Cá nhân hóa nội dung theo yêu cầu của khách hàng.',
  ],
  competitiveAdvantages: [
    {
      criterion: 'Công nghệ',
      advantage: 'Ứng dụng AI trong sản xuất hình ảnh và video.',
    },
    {
      criterion: 'Chi phí',
      advantage: 'Hạn chế nhu cầu sử dụng trường quay và thiết bị vật lý đắt tiền.',
    },
    {
      criterion: 'Nội dung',
      advantage: 'Có quy trình nghiên cứu và kiểm chứng lịch sử.',
    },
    {
      criterion: 'Cá nhân hóa',
      advantage: 'Có thể sản xuất theo yêu cầu từng khách hàng.',
    },
    {
      criterion: 'Khả năng mở rộng',
      advantage: 'Phát triển thư viện nội dung lịch sử số.',
    },
  ],
  competitiveNote:
    'Nguyên tắc minh bạch: VietHist AI không tuyên bố chi phí thấp hơn mọi studio truyền thống khi chưa có dữ liệu đối chứng thực tế theo từng quy mô dự án.',
  productionWorkflow: [
    'Nghiên cứu',
    'Biên kịch',
    'Thiết kế',
    'Tạo hình AI',
    'Hậu kỳ',
    'Kiểm duyệt',
  ],
  proofItems: [
    {
      id: 'video-938',
      label: 'MINH CHỨNG 01',
      title: 'Video Bạch Đằng 938',
      description: 'Sản phẩm thử nghiệm đầu tiên tái hiện trận thủy chiến Bạch Đằng năm 938.',
    },
    {
      id: 'web-viethist',
      label: 'MINH CHỨNG 02',
      title: 'Website VIETHIST AI',
      description: 'Nền tảng giới thiệu dự án, hồ sơ khởi nghiệp và phòng chiếu phim trực tuyến.',
    },
    {
      id: 'quy-trinh-6-buoc',
      label: 'MINH CHỨNG 03',
      title: 'Quy trình sản xuất 6 bước',
      description:
        'Chuẩn hóa từ khâu nghiên cứu tư liệu đến tạo hình AI, hậu kỳ và kiểm duyệt nội dung.',
    },
  ],
  behindTheScenes: [
    {
      id: 'prompt-design',
      stage: 'BƯỚC 01 · PROMPT & BỐI CẢNH SỬ LIỆU',
      title: 'Thiết kế prompt nhân vật & thuyền chiến thế kỷ X',
      detail:
        'Câu lệnh mô tả trang phục Tĩnh Hải quân, thuyền gỗ mái chèo, địa hình núi đá vôi cửa sông Bạch Đằng và ánh sáng bình minh cổ điển; loại bỏ chi tiết giáp trụ ngoại lai.',
      image: ARTWORK_ASSETS.stage1DaiLa,
      imageAlt: 'Ảnh thử nghiệm phân cảnh hành quân ra thành Đại La năm 938',
    },
    {
      id: 'storyboard-flow',
      stage: 'BƯỚC 02 · STORYBOARD & NHỊP DỰNG',
      title: 'Phân cảnh sa bàn chiến thuật & mưu kế nhử địch',
      detail:
        'Chia mạch phim theo 4 hồi rõ ràng: dẹp loạn nội bộ → đóng cọc ngầm → thuyền nhẹ khiêu chiến → thủy triều rút và tổng phản công.',
      image: ARTWORK_ASSETS.ngoQuyenStrategy,
      imageAlt: 'Khung hình storyboard Ngô Quyền bàn định kế sách đóng cọc Bạch Đằng',
    },
    {
      id: 'iteration-check',
      stage: 'BƯỚC 03 · KIỂM THỬ & HIỆU CHỈNH VIDEO',
      title: 'Đối chiếu chuyển động sóng nước & bãi cọc',
      detail:
        'Kiểm tra lại các khung hình tạo tự động bị sai lệch kết cấu thuyền hoặc cọc gỗ, chọn phiên bản đạt độ chân thực lịch sử và đưa vào hậu kỳ âm thanh.',
      image: ARTWORK_ASSETS.stage3Decoy,
      imageAlt: 'Phiên bản hình ảnh thử nghiệm cảnh thuyền nhẹ nhử địch trên sông Bạch Đằng',
    },
  ],
  validationPlan: [
    'Khảo sát nhu cầu học liệu trực quan.',
    'Phỏng vấn giáo viên và khách hàng tiềm năng.',
    'Tổ chức trình chiếu video thử nghiệm.',
    'Thu thập phản hồi về nội dung, chất lượng và mức giá.',
    'Điều chỉnh sản phẩm trước khi mở rộng.',
  ],
  validationPlanNote:
    'Lưu ý: Đây là kế hoạch kiểm chứng thị trường dự kiến triển khai trong giai đoạn khởi động, chưa phải kết quả khảo sát đã thu thập.',
};

// ============================================================================
// SLIDE 09 – MÔ HÌNH KINH DOANH, CÔNG CỤ VÀ CHIẾN LƯỢC TÀI CHÍNH
// ============================================================================

export const REVENUE_MODEL_DATA = {
  streams: [
    {
      order: '01',
      title: 'Sản xuất video theo yêu cầu',
      detail: 'Thực hiện phim ngắn đặt hàng riêng cho trường học, bảo tàng và tổ chức.',
      isPrimary: true,
    },
    {
      order: '02',
      title: 'Gói video giáo dục theo chủ đề',
      detail: 'Cung cấp bộ học liệu video lịch sử theo chuyên đề giảng dạy.',
      isPrimary: false,
    },
    {
      order: '03',
      title: 'Hợp tác sự kiện văn hóa & du lịch',
      detail: 'Sản xuất nội dung trình chiếu cho triển lãm, lễ kỷ niệm và điểm du lịch văn hóa.',
      isPrimary: false,
    },
    {
      order: '04',
      title: 'Phát triển kênh nội dung số',
      detail: 'Xây dựng kênh trên YouTube, TikTok và các nền tảng phù hợp để mở rộng nhận diện.',
      isPrimary: false,
    },
  ],
  primaryNote: 'Nguồn thu chủ lực giai đoạn đầu: Sản xuất video theo yêu cầu.',
  adRevenueDisclaimer:
    'Nguyên tắc thận trọng: Không mặc định có doanh thu quảng cáo khi kênh chưa đáp ứng đầy đủ điều kiện bật kiếm tiền của nền tảng.',
};

export interface AiToolComparisonItem {
  id: string;
  name: string;
  provider: string;
  officialUrl: string;
  officialLabel: string;
  mainFunction: string;
  listedPrice: string;
  usageLimit: string;
  pros: string;
  cons: string;
  ageCondition: string;
  fitStatus: string;
  fitNote: string;
  isComparisonOnly: boolean;
}

export const AI_TOOL_COMPARISON: AiToolComparisonItem[] = [
  {
    id: 'google-flow-veo',
    name: 'Google Flow / Veo',
    provider: 'Google',
    officialUrl: 'https://one.google.com/about/google-ai-plans/',
    officialLabel: 'Google AI Plans',
    mainFunction: 'Tạo video từ văn bản/hình ảnh, mở rộng cảnh và xây dựng mạch phim.',
    listedPrice:
      'Thuê bao Google AI kèm tín dụng Flow theo gói & thị trường (Free $0; Plus $4.99; Pro $19.99; Ultra từ $99.99/tháng theo trang chính thức tại thời điểm kiểm tra).',
    usageLimit:
      'Tín dụng Flow theo gói; Veo 3.1 Lite tham khảo mức 10 tín dụng/lượt tạo 4, 6 hoặc 8 giây (gói Ultra có mức khác).',
    pros: 'Quy trình làm phim liền mạch, xây dựng cảnh và hỗ trợ tính nhất quán.',
    cons: 'Giới hạn tín dụng, điều kiện tài khoản và tốn chi phí khi phải tạo lại cảnh.',
    ageCondition: 'Bắt buộc xác minh người dùng từ 18 tuổi trở lên.',
    fitStatus: 'Chỉ tham khảo giai đoạn mở rộng',
    fitNote:
      'Công cụ tham khảo khi có người vận hành đủ điều kiện; KHÔNG đưa vào danh sách công cụ nhóm học sinh trực tiếp sử dụng.',
    isComparisonOnly: true,
  },
  {
    id: 'runway-standard',
    name: 'Runway Standard',
    provider: 'Runway',
    officialUrl: 'https://runwayml.com/pricing',
    officialLabel: 'Runway Pricing',
    mainFunction: 'Text-to-video, image-to-video, dựng và xử lý video AI.',
    listedPrice: '15 USD/tháng (thanh toán tháng) hoặc 12 USD/tháng (thanh toán theo năm).',
    usageLimit:
      '625 tín dụng/tháng (quy đổi theo công bố: khoảng 52 giây Gen-4.5 ở mức 12 credits/giây hoặc ~104 giây Gen-4 Turbo).',
    pros: 'Hệ sinh thái công cụ dựng và xử lý video AI đa dạng.',
    cons: 'Tín dụng có thể hết nhanh khi phải tạo lại nhiều lần.',
    ageCondition:
      'Người dưới 18 tuổi cần có sự đồng ý của cha mẹ hoặc người giám hộ theo điều khoản dịch vụ.',
    fitStatus: 'Ứng viên thử nghiệm (chọn 1 gói)',
    fitNote:
      'Ứng viên thử nghiệm nếu đáp ứng điều kiện tài khoản và thanh toán; không mua song song cùng Kling/Flow.',
    isComparisonOnly: false,
  },
  {
    id: 'kling-ai-lite',
    name: 'Kling AI (Lite / Standard)',
    provider: 'Kling AI',
    officialUrl: 'https://klingai.com/',
    officialLabel: 'Kling AI',
    mainFunction: 'Image-to-video, text-to-video và tạo chuyển động nhân vật.',
    listedPrice:
      'Tham khảo mức 14,90 USD/tháng (gói Lite theo bảng đối chiếu) hoặc gói Standard trên trang trực tiếp tại thời điểm kiểm tra.',
    usageLimit:
      '400 tín dụng/tháng (tham khảo mức Lite: tạo khoảng 14 video cơ bản hoặc ~100 hình ảnh tùy tác vụ).',
    pros: 'Phù hợp tạo chuyển động cho cảnh nhân vật và bối cảnh lịch sử.',
    cons: 'Kết quả đầu ra và mức tiêu hao phụ thuộc từng tác vụ.',
    ageCondition:
      'Tại Việt Nam có yêu cầu độ tuổi và sự đồng ý/đại diện của phụ huynh đối với người chưa thành niên theo điều khoản áp dụng.',
    fitStatus: 'Thử nghiệm thay thế (không mua trùng)',
    fitNote:
      'Phương án thử nghiệm thay thế Runway; chỉ chọn 1 nền tảng video AI chủ lực sau đánh giá.',
    isComparisonOnly: true,
  },
  {
    id: 'gemini-flash-tts',
    name: 'Gemini Flash Text-to-Speech',
    provider: 'Google AI / Gemini API',
    officialUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
    officialLabel: 'Gemini API Pricing',
    mainFunction: 'Chuyển văn bản kịch bản thành giọng đọc thuyết minh.',
    listedPrice:
      'Có Free Tier; bản trả phí tính theo token đầu vào/đầu ra theo bảng giá API chính thức.',
    usageLimit: 'Giới hạn số lượt/phút (RPM/TPM) theo Free Tier hoặc hạn mức trả phí.',
    pros: 'Tạo bản nháp giọng đọc nhanh, dễ tích hợp thử nghiệm.',
    cons: 'Dữ liệu Free Tier có thể được dùng để cải thiện sản phẩm theo bảng giá API; cần kiểm tra quyền thương mại.',
    ageCondition: 'Tuân thủ điều khoản độ tuổi và tài khoản Google AI Studio / Cloud.',
    fitStatus: 'Thử nghiệm bản nháp',
    fitNote: 'Cân nhắc chuyển gói trả phí hoặc thu âm giọng người khi sản xuất thương mại.',
    isComparisonOnly: true,
  },
  {
    id: 'elevenlabs-starter',
    name: 'ElevenLabs Starter',
    provider: 'ElevenLabs',
    officialUrl: 'https://elevenlabs.io/pricing',
    officialLabel: 'ElevenLabs Pricing',
    mainFunction: 'Tạo giọng thuyết minh, thiết kế giọng và xử lý âm thanh.',
    listedPrice: '6 USD/tháng (thanh toán tháng) hoặc 5 USD/tháng (thanh toán năm).',
    usageLimit: '30.000 credits/tháng (khoảng ~30 phút thuyết minh chuẩn theo công bố).',
    pros: 'Gói Starter bao gồm Commercial License theo bảng giá nhà cung cấp.',
    cons: 'Hạn mức tín dụng 30.000 credits và điều khoản sử dụng cần kiểm tra trước khi xuất bản.',
    ageCondition: 'Tuân thủ điều khoản độ tuổi và quy định sử dụng giọng nói hợp pháp.',
    fitStatus: 'Lựa chọn giọng đọc thương mại',
    fitNote: 'Phù hợp cho phần thuyết minh chính thức hoặc kết hợp thu âm giọng người.',
    isComparisonOnly: false,
  },
  {
    id: 'canva-pro',
    name: 'Canva Pro',
    provider: 'Canva',
    officialUrl: 'https://www.canva.com/vi_vn/pricing/',
    officialLabel: 'Canva VN Pricing',
    mainFunction: 'Thiết kế poster, thumbnail, nhận diện thương hiệu và tài liệu truyền thông.',
    listedPrice: '150.000 VNĐ/tháng (giá tham khảo chính thức tại Việt Nam).',
    usageLimit: 'Theo điều kiện gói cá nhân (dự toán thuê bao 3 tháng = 450.000 VNĐ).',
    pros: 'Nhanh chóng đồng bộ bộ nhận diện thương hiệu và ấn phẩm trình bày.',
    cons: 'Chi phí duy trì định kỳ hàng tháng.',
    ageCondition: 'Theo điều khoản tài khoản Canva tại Việt Nam.',
    fitStatus: 'Công cụ thiết kế chủ lực',
    fitNote: 'Đưa trực tiếp vào dự toán 3 tháng (450.000 VNĐ) để thiết kế ấn phẩm dự án.',
    isComparisonOnly: false,
  },
  {
    id: 'capcut-free',
    name: 'CapCut Free',
    provider: 'CapCut',
    officialUrl: 'https://www.capcut.com/',
    officialLabel: 'CapCut',
    mainFunction: 'Dựng video, gắn phụ đề, chỉnh màu cơ bản và hậu kỳ.',
    listedPrice: '0 VNĐ (dùng tính năng miễn phí).',
    usageLimit: 'Giới hạn một số hiệu ứng và tính năng nâng cao thuộc gói trả phí.',
    pros: 'Tiết kiệm tối đa chi phí phần mềm dựng phim ở giai đoạn khởi động.',
    cons: 'Một số tính năng nâng cao cần trả phí (không mua CapCut Pro trong ngân sách cơ sở).',
    ageCondition: 'Theo điều khoản dịch vụ CapCut hiện hành.',
    fitStatus: 'Công cụ hậu kỳ chính (0 VNĐ)',
    fitNote: 'Công cụ dựng và đồng bộ phụ đề/âm thanh chủ lực trong giai đoạn khởi động 3 tháng.',
    isComparisonOnly: false,
  },
];

export const BUDGET_ALLOCATION_ITEMS: BudgetCategoryItem[] = [
  {
    id: 1,
    title: 'Công cụ AI tạo ảnh và video',
    amount: 4_000_000,
    notes: [
      'Chỉ chọn một nền tảng video AI chủ lực sau khi thử nghiệm; không mua cùng lúc Runway, Kling và Flow.',
      'Đối với công cụ có giới hạn tuổi, phải đáp ứng đầy đủ điều khoản sử dụng, không tạo tài khoản bằng thông tin sai hoặc tìm cách vượt qua xác minh.',
    ],
    breakdown: [
      { label: 'Tín dụng thử nghiệm công cụ tạo video AI', amount: 1_500_000 },
      { label: 'Tín dụng tạo hình ảnh và bối cảnh', amount: 1_000_000 },
      { label: 'Tín dụng tạo video bổ sung cho các cảnh cần thiết', amount: 1_000_000 },
      { label: 'Phí chuyển đổi ngoại tệ, thanh toán và chi phí liên quan', amount: 500_000 },
    ],
  },
  {
    id: 2,
    title: 'Canva Pro (thuê bao dự kiến 3 tháng)',
    amount: 450_000,
    breakdown: [
      { label: 'Thiết kế poster, thumbnail video, nhận diện thương hiệu & tài liệu giới thiệu (150.000 VNĐ/tháng × 3 tháng)', amount: 450_000 },
    ],
  },
  {
    id: 3,
    title: 'CapCut Free',
    amount: 0,
    notes: ['Không mua gói CapCut Pro trong phương án ngân sách cơ sở.'],
    breakdown: [
      { label: 'Sử dụng tính năng miễn phí: dựng phim, phụ đề, chỉnh màu cơ bản, đồng bộ âm thanh', amount: 0 },
    ],
  },
  {
    id: 4,
    title: 'Giọng đọc và âm thanh',
    amount: 900_000,
    breakdown: [
      { label: 'Giọng đọc AI hoặc thu âm giọng người', amount: 500_000 },
      { label: 'Xử lý tạp âm và hiệu chỉnh âm thanh', amount: 250_000 },
      { label: 'Thu lại lời thoại, phụ đề đồng bộ và hoàn thiện', amount: 150_000 },
    ],
  },
  {
    id: 5,
    title: 'Bản quyền tài nguyên',
    amount: 1_000_000,
    breakdown: [
      { label: 'Nhạc nền có giấy phép phù hợp', amount: 400_000 },
      { label: 'Hình ảnh và video minh họa được phép sử dụng', amount: 400_000 },
      { label: 'Font chữ, hiệu ứng và tài nguyên âm thanh', amount: 200_000 },
    ],
  },
  {
    id: 6,
    title: 'Website và lưu trữ',
    amount: 800_000,
    breakdown: [
      { label: 'Tên miền', amount: 350_000 },
      { label: 'Hosting hoặc nâng cấp dịch vụ lưu trữ', amount: 250_000 },
      { label: 'Sao lưu trực tuyến và các dịch vụ phụ trợ', amount: 200_000 },
    ],
  },
  {
    id: 7,
    title: 'Nghiên cứu lịch sử',
    amount: 2_000_000,
    breakdown: [
      { label: 'Tài liệu tham khảo và sách', amount: 400_000 },
      { label: 'Chi phí sao chụp, tiếp cận tư liệu và tài liệu chuyên ngành', amount: 300_000 },
      { label: 'Cố vấn hoặc thẩm định nội dung lịch sử', amount: 1_000_000 },
      { label: 'Xử lý và tổ chức dữ liệu nghiên cứu', amount: 300_000 },
    ],
  },
  {
    id: 8,
    title: 'Hậu kỳ chuyên sâu',
    amount: 2_000_000,
    breakdown: [
      { label: 'Đồ họa chuyển động và hiệu chỉnh màu', amount: 800_000 },
      { label: 'Hỗ trợ chỉnh sửa cảnh khó', amount: 700_000 },
      { label: 'Đồng bộ phụ đề và âm thanh', amount: 300_000 },
      { label: 'Kiểm tra chất lượng bản xuất cuối', amount: 200_000 },
    ],
  },
  {
    id: 9,
    title: 'Marketing',
    amount: 2_000_000,
    breakdown: [
      { label: 'Thiết kế tài liệu thương hiệu', amount: 400_000 },
      { label: 'Truyền thông và quảng bá sản phẩm mẫu', amount: 800_000 },
      { label: 'Tư liệu giới thiệu và trình bày sản phẩm', amount: 500_000 },
      { label: 'Nội dung truyền thông và hồ sơ hợp tác', amount: 300_000 },
    ],
  },
  {
    id: 10,
    title: 'Khảo sát và thử nghiệm',
    amount: 1_000_000,
    breakdown: [
      { label: 'In ấn phiếu khảo sát', amount: 200_000 },
      { label: 'Tổ chức trình chiếu và thử nghiệm sản phẩm', amount: 400_000 },
      { label: 'Tổng hợp và phân tích phản hồi', amount: 200_000 },
      { label: 'Chi phí hậu cần', amount: 200_000 },
    ],
  },
  {
    id: 11,
    title: 'Internet và liên lạc',
    amount: 700_000,
    breakdown: [
      { label: 'Kết nối Internet phục vụ sản xuất, dữ liệu di động và liên lạc đối tác (3 tháng)', amount: 700_000 },
    ],
  },
  {
    id: 12,
    title: 'Sao lưu dữ liệu',
    amount: 1_000_000,
    breakdown: [
      { label: 'Phương tiện lưu trữ dự phòng', amount: 700_000 },
      { label: 'Dung lượng lưu trữ trực tuyến bổ sung', amount: 300_000 },
    ],
  },
  {
    id: 13,
    title: 'Đi lại và họp nhóm',
    amount: 500_000,
    breakdown: [
      { label: 'Đi lại thu thập tư liệu, gặp gỡ đối tác và phối hợp sản xuất', amount: 500_000 },
    ],
  },
  {
    id: 14,
    title: 'Quỹ dự phòng phát sinh',
    amount: 3_650_000,
    isContingency: true,
    notes: [
      'Không phải khoản chi bắt buộc; chỉ giải ngân khi có phát sinh thực tế và được phụ trách tài chính phê duyệt.',
    ],
    breakdown: [
      { label: 'Tạo lại hình ảnh/video AI', amount: 1_200_000 },
      { label: 'Chỉnh sửa theo yêu cầu phát sinh', amount: 700_000 },
      { label: 'Mua hoặc thay thế tài nguyên có bản quyền', amount: 600_000 },
      { label: 'Thu lại giọng đọc và chỉnh sửa âm thanh', amount: 350_000 },
      { label: 'Mở rộng lưu trữ và đường truyền', amount: 300_000 },
      { label: 'Sự cố kỹ thuật, khôi phục dữ liệu', amount: 500_000 },
    ],
  },
];

export const CONTINGENCY_BREAKDOWN = BUDGET_ALLOCATION_ITEMS[13].breakdown;

export const CONTINGENCY_RULES = [
  'Quỹ dự phòng không phải khoản chi bắt buộc trong ngân sách triển khai cơ sở.',
  'Chỉ sử dụng khi có tình huống phát sinh thực tế làm gián đoạn hoặc vượt khung chi phí đã dự toán.',
  'Mỗi khoản chi phải nêu rõ lý do, mức chi và được người phụ trách tài chính phê duyệt.',
  'Nếu không dùng hết trong 3 tháng khởi động, số tiền còn lại được giữ làm vốn lưu động.',
];

export interface CostRiskRow {
  scenario: string;
  cause: string;
  budgetLine: string;
  contingencyAmount: number;
  controlMeasure: string;
}

export const COST_RISK_TABLE: CostRiskRow[] = [
  {
    scenario: 'AI tạo sai khuôn mặt hoặc trang phục nhân vật',
    cause: 'Prompt chưa đủ ràng buộc sử liệu hoặc sai lệch thế hệ ảnh liên tiếp.',
    budgetLine: 'Tạo lại hình ảnh/video AI',
    contingencyAmount: 1_200_000,
    controlMeasure: 'Khóa bộ mô tả nhân vật chuẩn và tạo ảnh tĩnh kiểm duyệt trước khi chuyển sang video.',
  },
  {
    scenario: 'Chuyển động video không đạt yêu cầu',
    cause: 'Chuyển động phức tạp (chiến thuyền, sóng nước) bị biến dạng khung hình.',
    budgetLine: 'Tạo lại hình ảnh/video AI (dùng chung hạn mức mục 1 dự phòng)',
    contingencyAmount: 1_200_000,
    controlMeasure: 'Chia cảnh dưới 5 giây, ưu tiên góc máy ổn định và thử nghiệm kịch bản chuyển động thấp.',
  },
  {
    scenario: 'Khách hàng yêu cầu thêm vòng chỉnh sửa',
    cause: 'Thay đổi nhịp dựng, chữ chạy hoặc chi tiết minh họa ngoài phạm vi thống nhất ban đầu.',
    budgetLine: 'Chỉnh sửa theo yêu cầu phát sinh',
    contingencyAmount: 700_000,
    controlMeasure: 'Chốt storyboard và số vòng chỉnh sửa miễn phí rõ ràng trong thỏa thuận ban đầu.',
  },
  {
    scenario: 'Giọng đọc không đạt chất lượng',
    cause: 'Ngữ điệu AI thiếu cảm xúc sử thi hoặc phòng thu có tạp âm nền.',
    budgetLine: 'Thu lại giọng đọc và chỉnh sửa âm thanh',
    contingencyAmount: 350_000,
    controlMeasure: 'Thử nghiệm đoạn mẫu 30 giây trước khi thu toàn bộ và kiểm tra kịch bản ngắt nghỉ.',
  },
  {
    scenario: 'Tài nguyên hình ảnh hoặc âm thanh có vấn đề bản quyền',
    cause: 'Nhạc nền hoặc tài nguyên bên thứ ba phát sinh giới hạn giấy phép thương mại.',
    budgetLine: 'Mua hoặc thay thế tài nguyên có bản quyền',
    contingencyAmount: 600_000,
    controlMeasure: 'Lưu trữ đầy đủ hóa đơn/chứng nhận giấy phép ngay khi tải tài nguyên về kho.',
  },
  {
    scenario: 'Thiếu dung lượng lưu trữ',
    cause: 'File video gốc độ phân giải cao và nhiều bản xuất hậu kỳ tăng nhanh.',
    budgetLine: 'Mở rộng lưu trữ và đường truyền',
    contingencyAmount: 300_000,
    controlMeasure: 'Dọn định kỳ bản nháp lỗi và phân loại thư mục lưu trữ theo từng dự án.',
  },
  {
    scenario: 'Mất dữ liệu hoặc lỗi kỹ thuật',
    cause: 'Hỏng ổ cứng cá nhân, mất điện đột ngột hoặc lỗi phần mềm dựng.',
    budgetLine: 'Sự cố kỹ thuật, khôi phục dữ liệu',
    contingencyAmount: 500_000,
    controlMeasure: 'Sao lưu song song giữa thiết bị vật lý và đám mây cuối mỗi ngày làm việc.',
  },
];

export const DEFAULT_UNIT_COST_SIMULATION = {
  aiImageCost: 200_000,
  aiVideoCost: 500_000,
  voiceCost: 150_000,
  audioLicenseCost: 150_000,
  postProductionCost: 300_000,
  researchReviewCost: 200_000,
  allocatedOpsCost: 400_000,
  revisionCost: 100_000,
  fixedPeriodCost: 4_800_000,
  sellingPrice: 3_200_000,
};

// ============================================================================
// SLIDE 10 – MÔ HÌNH PHÁP LÝ VÀ CƠ CẤU TỔ CHỨC
// ============================================================================

export const LEGAL_FOUNDATION_DATA = {
  modelName: 'CÔNG TY TNHH HAI THÀNH VIÊN TRỞ LÊN',
  characteristics: [
    'Có từ 2 đến 50 thành viên (là tổ chức hoặc cá nhân).',
    'Thành viên chịu trách nhiệm về các khoản nợ và nghĩa vụ tài sản của doanh nghiệp trong phạm vi số vốn đã góp vào doanh nghiệp, theo quy định của Luật Doanh nghiệp.',
    'Có tư cách pháp nhân kể từ ngày được cấp Giấy chứng nhận đăng ký doanh nghiệp.',
    'Cơ cấu quản trị gọn, phù hợp với mô hình nhóm sáng lập cùng tham gia điều hành.',
    'Không được phát hành cổ phần, trừ trường hợp chuyển đổi thành công ty cổ phần theo quy định pháp luật.',
  ],
  selectionReasons: [
    {
      order: '01',
      title: 'Phù hợp mô hình nhiều người cùng góp vốn',
      detail: 'Cho phép từ 2 thành viên trở lên cùng góp vốn và cam kết đồng hành xây dựng dự án.',
    },
    {
      order: '02',
      title: 'Xác định rõ tỷ lệ vốn góp & quyền lợi',
      detail: 'Tỷ lệ phần vốn góp làm cơ sở minh bạch cho quyền biểu quyết và chia lợi nhuận.',
    },
    {
      order: '03',
      title: 'Cơ chế quản lý tập thể qua Hội đồng thành viên',
      detail: 'Các quyết định quan trọng được thảo luận và thông qua tại cơ quan quyết định cao nhất.',
    },
    {
      order: '04',
      title: 'Phù hợp quy mô khởi đầu',
      detail: 'Thủ tục quản trị tinh gọn hơn công ty cổ phần nhưng vẫn tách bạch tài sản doanh nghiệp và cá nhân.',
    },
  ],
  orgTopHierarchy: [
    {
      role: 'HỘI ĐỒNG THÀNH VIÊN',
      description: 'Cơ quan quyết định cao nhất gồm tất cả thành viên công ty; quyết định chiến lược, ngân sách và sửa đổi điều lệ.',
    },
    {
      role: 'CHỦ TỊCH HỘI ĐỒNG THÀNH VIÊN',
      description: 'Chủ trì họp Hội đồng thành viên, giám sát việc tổ chức thực hiện các nghị quyết của Hội đồng thành viên.',
    },
    {
      role: 'GIÁM ĐỐC / CEO',
      description: 'Điều hành hoạt động kinh doanh hằng ngày, chịu trách nhiệm triển khai kế hoạch sản xuất và ký kết giao dịch theo thẩm quyền.',
    },
  ],
  departments: [
    {
      id: 'noi-dung-lich-su',
      title: 'Bộ phận Nội dung & Nghiên cứu lịch sử',
      responsibilities: [
        'Sưu tầm, đối chiếu chính sử và tư liệu lịch sử.',
        'Xây dựng kịch bản, lời thoại và kiểm duyệt tính chính xác trước khi xuất bản.',
      ],
    },
    {
      id: 'san-xuat-ai',
      title: 'Bộ phận Sản xuất & Công nghệ AI',
      responsibilities: [
        'Thiết kế prompt, tạo hình nhân vật/bối cảnh và dựng video AI.',
        'Thực hiện hậu kỳ, đồng bộ giọng đọc, phụ đề và kiểm soát chất lượng bản xuất.',
      ],
    },
    {
      id: 'tai-chinh-van-hanh',
      title: 'Bộ phận Tài chính & Vận hành',
      responsibilities: [
        'Quản lý ngân sách 20.000.000 VNĐ, theo dõi dự toán và phê duyệt quỹ dự phòng.',
        'Quản lý tài khoản công cụ, bản quyền tài nguyên, lưu trữ dữ liệu và tính giá thành.',
      ],
    },
    {
      id: 'marketing-khach-hang',
      title: 'Bộ phận Marketing & Phát triển khách hàng',
      responsibilities: [
        'Xây dựng bộ nhận diện, vận hành website và trình chiếu thử nghiệm.',
        'Khảo sát thị trường, tiếp cận trường học, bảo tàng và đơn vị đối tác.',
      ],
    },
  ],
  governancePrinciples: [
    {
      order: '01',
      title: 'Xác định vốn góp',
      detail: 'Ghi nhận rõ giá trị, tỷ lệ và tiến độ góp vốn của từng thành viên trong sổ đăng ký thành viên.',
    },
    {
      order: '02',
      title: 'Xác định quyền biểu quyết',
      detail: 'Thành viên có số phiếu biểu quyết tương ứng với phần vốn góp tại Hội đồng thành viên.',
    },
    {
      order: '03',
      title: 'Quản lý tài chính minh bạch',
      detail: 'Tách bạch chi phí dự toán, chứng từ thực chi và điều kiện giải ngân quỹ dự phòng.',
    },
    {
      order: '04',
      title: 'Phân chia lợi nhuận theo luật & điều lệ',
      detail: 'Chỉ chia lợi nhuận sau khi hoàn thành nghĩa vụ thuế, tài chính và bảo đảm khả năng thanh toán nợ.',
    },
    {
      order: '05',
      title: 'Quy định chuyển nhượng vốn góp',
      detail: 'Ưu tiên chào bán cho các thành viên còn lại theo tỷ lệ tương ứng trước khi chuyển nhượng cho người ngoài.',
    },
    {
      order: '06',
      title: 'Giải quyết bất đồng nội bộ',
      detail: 'Ưu tiên thương lượng, hòa giải trên cơ sở điều lệ công ty và quy định của pháp luật Việt Nam.',
    },
  ],
  legalRoadmapSteps: [
    'CÔNG TY TNHH HAI THÀNH VIÊN TRỞ LÊN',
    'MỞ RỘNG QUY MÔ',
    'CÔNG TY CỔ PHẦN',
    'HUY ĐỘNG VỐN QUY MÔ LỚN',
  ],
  legalRoadmapNote:
    'Chuyển đổi sang Công ty Cổ phần là một lựa chọn chiến lược khi doanh nghiệp có nhu cầu huy động vốn từ số lượng lớn nhà đầu tư và đáp ứng đầy đủ điều kiện pháp luật; đây không phải nghĩa vụ chuyển đổi tự động.',
  studentDisclaimer:
    'VIETHIST AI hiện là mô hình doanh nghiệp giả định được xây dựng trong khuôn khổ hoạt động học tập môn Giáo dục Kinh tế và Pháp luật. Việc thành lập và quản lý doanh nghiệp thực tế phải tuân thủ đầy đủ điều kiện về chủ thể, vốn và thủ tục đăng ký theo pháp luật.',
};

export const VISION_ROADMAP_DATA = {
  stages: [
    {
      id: 'khoi-dau',
      stageLabel: 'GIAI ĐOẠN 1',
      title: 'KHỞI ĐẦU',
      points: [
        'Hoạt động theo mô hình Công ty TNHH hai thành viên trở lên.',
        'Hoàn thiện sản phẩm phim ngắn lịch sử.',
        'Xây dựng đội ngũ sản xuất và phát triển thương hiệu VIETHIST AI.',
      ],
    },
    {
      id: 'mo-rong',
      stageLabel: 'GIAI ĐOẠN 2',
      title: 'MỞ RỘNG',
      points: [
        'Mở rộng quy mô sản xuất.',
        'Đầu tư thêm công nghệ và công cụ AI.',
        'Phát triển thư viện phim lịch sử Việt Nam.',
        'Mở rộng đối tượng khán giả và hoạt động truyền thông.',
      ],
    },
    {
      id: 'huy-dong-von',
      stageLabel: 'GIAI ĐOẠN 3',
      title: 'HUY ĐỘNG VỐN QUY MÔ LỚN',
      points: [
        'Khi doanh nghiệp phát triển và có nhu cầu huy động vốn từ số lượng lớn nhà đầu tư, cân nhắc chuyển đổi sang mô hình Công ty Cổ phần.',
        'Có khả năng huy động vốn thông qua phát hành cổ phần theo quy định pháp luật.',
        'Mở rộng đội ngũ, công nghệ và hệ thống phân phối sản phẩm.',
      ],
    },
  ],
  diagramSteps: [
    'CÔNG TY TNHH HAI THÀNH VIÊN TRỞ LÊN',
    'PHÁT TRIỂN VÀ MỞ RỘNG',
    'CÔNG TY CỔ PHẦN',
    'HUY ĐỘNG VỐN QUY MÔ LỚN',
  ],
  closingQuote:
    'Không chỉ tái hiện lịch sử bằng AI, chúng tôi hướng đến xây dựng một doanh nghiệp sáng tạo mang giá trị văn hóa và giáo dục lâu dài.',
};
