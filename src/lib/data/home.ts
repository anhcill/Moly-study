export interface NavItem {
  label: string;
  href: string;
  children?: Array<{
    label: string;
    description: string;
    href: string;
    external?: boolean;
  }>;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    label: "DU HỌC TRUNG QUỐC",
    href: "#lo-trinh-csca",
    children: [
      {
        label: "Định hướng trường & ngành học",
        description: "Đối chiếu yêu cầu môn thi theo mục tiêu du học Trung Quốc",
        href: "#chon-lo-trinh",
      },
      {
        label: "Lộ trình chuẩn bị 5 bước",
        description: "Từ đánh giá năng lực đến khi sẵn sàng bước vào phòng thi",
        href: "#lo-trinh-csca",
      },
      {
        label: "Tư vấn lộ trình 1-1 miễn phí",
        description: "Nhận tư vấn trực tiếp cùng đội ngũ MolyStudy",
        href: "#dang-ky-tu-van",
      },
    ],
  },
  {
    label: "CSCA",
    href: "#khoa-hoc-csca",
    children: [
      {
        label: "Tổng quan 5 nhóm môn thi CSCA",
        description: "Toán, Vật lý, Hóa học, Tiếng Trung Xã hội & Tự nhiên",
        href: "#nhom-mon-csca",
      },
      {
        label: "Khóa học luyện thi CSCA",
        description: "Lớp Online cùng giáo viên & Khóa Video MolyCourse",
        href: "#khoa-hoc-csca",
      },
      {
        label: "Thi thử trực tuyến MolyCSCA",
        description: "Đề mô phỏng chuẩn — chấm điểm ngay tại molycsca.com",
        href: "https://molycsca.com",
        external: true,
      },
    ],
  },
  {
    label: "HOẠT ĐỘNG NGOẠI KHÓA",
    href: "#thanh-tich-hoc-vien",
    children: [
      {
        label: "Thành tích & Câu chuyện học viên",
        description: "Ghi nhận hành trình tiến bộ và minh chứng kết quả",
        href: "#thanh-tich-hoc-vien",
      },
      {
        label: "Trải nghiệm cộng đồng Moly",
        description: "Video trải nghiệm lớp học, workshop & chia sẻ thực tế",
        href: "#cam-nhan-hoc-vien",
      },
    ],
  },
  {
    label: "HỌC CÙNG MENTOR",
    href: "#doi-ngu-giao-vien",
    children: [
      {
        label: "Đội ngũ giáo viên & gia sư",
        description: "Gặp gỡ các mentor Toán, Lý, Hóa, Tiếng Trung tại MolyStudy",
        href: "#doi-ngu-giao-vien",
      },
      {
        label: "Chọn hình thức học phù hợp",
        description: "Lớp Online tương tác trực tiếp hoặc Video tự học",
        href: "#chon-lo-trinh",
      },
    ],
  },
  {
    label: "SỔ TAY MOLY",
    href: "#cau-hoi-thuong-gap",
    children: [
      {
        label: "Câu hỏi thường gặp về CSCA",
        description: "Giải đáp chi tiết cách bắt đầu, lịch học và luyện đề",
        href: "#cau-hoi-thuong-gap",
      },
      {
        label: "Từ vựng & Tài liệu chuyên đề",
        description: "Tra cứu tài liệu ôn thi CSCA trên nền tảng MolyCSCA",
        href: "https://molycsca.com",
        external: true,
      },
    ],
  },
  {
    label: "HỆ SINH THÁI MOLY",
    href: "#he-sinh-thai-moly",
    children: [
      {
        label: "MolyCSCA — Luyện đề & Thi thử",
        description: "molycsca.com",
        href: "https://molycsca.com",
        external: true,
      },
      {
        label: "MolyCourse — Khóa học Video",
        description: "molycourse.online",
        href: "https://molycourse.online",
        external: true,
      },
      {
        label: "MolyInterview — Đồng hành du học",
        description: "Chuẩn bị kỹ năng phỏng vấn & hồ sơ du học",
        href: "#he-sinh-thai-moly",
      },
    ],
  },
];

export interface ImpactStat {
  id: string;
  target?: number;
  prefix?: string;
  suffix?: string;
  padDigits?: number;
  staticValue?: string;
  accent?: boolean;
  description: string;
}

export const IMPACT_STATS: ImpactStat[] = [
  {
    id: "students-guided",
    target: 1500,
    prefix: "+",
    description: "học viên đã được tư vấn & tạo lộ trình CSCA",
  },
  {
    id: "students-passed",
    target: 650,
    prefix: "+",
    description: "học viên thi đỗ CSCA & chinh phục du học Trung Quốc",
  },
  {
    id: "five-subjects",
    target: 5,
    padDigits: 2,
    suffix: " MÔN",
    description: "trọng tâm CSCA: Toán, Lý, Hóa, Tiếng Trung XH & TN",
  },
  {
    id: "commitment",
    staticValue: "CAM KẾT",
    accent: true,
    description: "Đào tạo CSCA bài bản — Đồng hành sát sao đến ngày thi",
  },
];

export interface KeyHighlight {
  id: string;
  countTarget?: number;
  countPadDigits?: number;
  countSuffix?: string;
  value: string;
  description: string;
}

export const KEY_HIGHLIGHTS: KeyHighlight[] = [
  {
    id: "five-subjects",
    countTarget: 5,
    countPadDigits: 2,
    countSuffix: " MÔN",
    value: "05 MÔN",
    description: "Nhóm môn CSCA trọng tâm: Toán, Lý, Hóa, Tiếng Trung XH & TN",
  },
  {
    id: "online",
    value: "ONLINE",
    description: "Học trực tiếp cùng giáo viên, tương tác và giải đáp trong lớp",
  },
  {
    id: "video",
    value: "VIDEO",
    description: "Chủ động nhịp học theo lộ trình bài giảng trên MolyCourse",
  },
  {
    id: "practice",
    value: "PRACTICE",
    description: "Luyện đề mô phỏng, từ vựng và theo dõi tiến bộ trên MolyCSCA",
  },
];

export interface RoadmapStep {
  step: number;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    step: 2,
    title: "ĐỊNH HƯỚNG ĐẦU VÀO & CHỌN MÔN THI PHÙ HỢP",
    description:
      "Trao đổi năng lực hiện tại, đối chiếu trường & ngành học tại Trung Quốc để chọn đúng tổ hợp môn CSCA (Toán, Vật lý, Hóa học, Tiếng Trung XH/TN) và hình thức học phù hợp nhất.",
    ctaLabel: "Nhận tư vấn miễn phí →",
    ctaHref: "#dang-ky-tu-van",
  },
  {
    step: 3,
    title: "HỌC CHẮC NỀN TẢNG CÙNG GIÁO VIÊN & BÀI GIẢNG VIDEO",
    description:
      "Hệ thống hóa toàn bộ kiến thức cốt lõi từng môn theo đúng cấu trúc đề CSCA. Kết hợp giờ học tương tác trực tiếp với giáo viên và bài giảng record trên MolyCourse để xem lại bất cứ lúc nào.",
    ctaLabel: "Xem các khóa học →",
    ctaHref: "#khoa-hoc-csca",
  },
  {
    step: 4,
    title: "LUYỆN TỪNG DẠNG BÀI, THUẬT NGỮ & BÀI TẬP CHUYÊN ĐỀ",
    description:
      "Nắm chắc thuật ngữ học thuật tiếng Trung chuyên ngành (Toán, Lý, Hóa, Xã hội, Tự nhiên), thực hành bài tập phân dạng có lời giải và sửa lỗi chi tiết cùng mentor.",
    ctaLabel: "Chọn lộ trình học →",
    ctaHref: "#chon-lo-trinh",
  },
  {
    step: 5,
    title: "THI THỬ TRÊN MOLYCSCA — PHÂN TÍCH LỖI SAI & CẢI THIỆN",
    description:
      "Làm đề thi mô phỏng bấm giờ trực tiếp trên molycsca.com, chấm điểm tức thì, thống kê điểm yếu theo từng chuyên đề để tối ưu tốc độ và độ chính xác.",
    ctaLabel: "Luyện đề trên MolyCSCA →",
    ctaHref: "https://molycsca.com",
  },
  {
    step: 6,
    title: "TỔNG ÔN, KHO TÀI LIỆU & SẴN SÀNG DỰ THI CSCA",
    description:
      "Tổng rà soát công thức, bộ từ vựng trọng tâm trong Sổ tay Moly, chiến thuật phân bổ thời gian phòng thi và đồng hành chuẩn bị bước tiếp theo cho hồ sơ du học Trung Quốc.",
    ctaLabel: "Đăng ký tư vấn ngay →",
    ctaHref: "#dang-ky-tu-van",
  },
];

export const SUBJECT_OPTIONS = [
  {
    id: "Toán CSCA",
    title: "Toán CSCA",
    subtitle: "Đại số, hàm số & hình học trọng tâm",
  },
  {
    id: "Vật lý CSCA",
    title: "Vật lý CSCA",
    subtitle: "Nguyên lý, công thức & giải đề",
  },
  {
    id: "Hóa học CSCA",
    title: "Hóa học CSCA",
    subtitle: "Lý thuyết nền, phản ứng & thuật ngữ",
  },
  {
    id: "Tiếng Trung Xã hội",
    title: "Tiếng Trung Xã hội",
    subtitle: "Từ vựng, đọc hiểu & ngữ cảnh XH",
  },
  {
    id: "Tiếng Trung Tự nhiên",
    title: "Tiếng Trung Tự nhiên",
    subtitle: "Thuật ngữ học thuật khối tự nhiên",
  },
  {
    id: "Combo đa môn CSCA",
    title: "Combo đa môn CSCA",
    subtitle: "Tư vấn tổ hợp theo ngành & trường",
  },
] as const;

export const LEARNING_MODE_OPTIONS = [
  {
    id: "Lớp Online cùng giáo viên",
    title: "Lớp Online cùng giáo viên",
    subtitle: "Tương tác trực tiếp, sửa bài chi tiết",
  },
  {
    id: "Khóa học Video (MolyCourse)",
    title: "Khóa học Video (MolyCourse)",
    subtitle: "Chủ động thời gian, xem lại mọi lúc",
  },
  {
    id: "Luyện đề tự học (MolyCSCA)",
    title: "Luyện đề tự học (MolyCSCA)",
    subtitle: "Thi thử trực tuyến & theo dõi tiến bộ",
  },
] as const;

export type CourseFilter = "all" | "online" | "video";

export interface FeaturedCourse {
  code: string;
  subjectValue: string;
  modeBadge: string;
  category: "online" | "video";
  headlineLines: [string, string];
  description: string;
  bullets: [string, string, string];
  ctaText: string;
}

export const FEATURED_COURSES: FeaturedCourse[] = [
  {
    code: "01 / TOÁN CSCA",
    subjectValue: "Toán CSCA",
    modeBadge: "LỚP ONLINE",
    category: "online",
    headlineLines: ["Xây tư duy.", "Vững phương pháp."],
    description:
      "Củng cố kiến thức Toán và rèn cách tiếp cận từng dạng bài trọng tâm cùng giáo viên Moly.",
    bullets: [
      "Đại số, hàm số và hình học",
      "Phân tích cách giải từng dạng bài",
      "Luyện tập qua đề mô phỏng CSCA",
    ],
    ctaText: "Tư vấn lớp & lịch học  →",
  },
  {
    code: "02 / VẬT LÝ CSCA",
    subjectValue: "Vật lý CSCA",
    modeBadge: "LỚP ONLINE",
    category: "online",
    headlineLines: ["Hiểu nguyên lý.", "Giải quyết bài toán."],
    description:
      "Hệ thống kiến thức Vật lý, kết nối công thức với bản chất và cách vận dụng thực tế.",
    bullets: [
      "Kiến thức và công thức nền tảng",
      "Bài tập phân loại theo chủ đề",
      "Rèn kỹ năng xử lý đề thi nhanh",
    ],
    ctaText: "Tư vấn lớp & lịch học  →",
  },
  {
    code: "03 / HÓA HỌC CSCA",
    subjectValue: "Hóa học CSCA",
    modeBadge: "LỚP ONLINE",
    category: "online",
    headlineLines: ["Nắm kiến thức.", "Kết nối phản ứng."],
    description:
      "Xây nền Hóa học có hệ thống, hiểu mối liên hệ phản ứng và luyện các dạng câu hỏi.",
    bullets: [
      "Củng cố lý thuyết trọng tâm",
      "Học thuật ngữ Hóa chuyên môn",
      "Luyện bài và sửa lỗi sai chi tiết",
    ],
    ctaText: "Tư vấn lớp & lịch học  →",
  },
];

export interface CompactProgram {
  code: string;
  subjectValue: string;
  modeValue: string;
  badge: string;
  category: "online" | "video";
  headline: string;
  description: string;
  ctaText: string;
}

export const SECONDARY_PROGRAMS: CompactProgram[] = [
  {
    code: "04 / TIẾNG TRUNG CSCA",
    subjectValue: "Tiếng Trung Xã hội",
    modeValue: "Lớp Online cùng giáo viên",
    badge: "LỚP ONLINE",
    category: "online",
    headline: "Hiểu ngôn ngữ. Đọc đề tự tin.",
    description:
      "Tiếng Trung theo định hướng môn thi CSCA (Xã hội & Tự nhiên), tập trung từ vựng, đọc hiểu và thuật ngữ học thuật.",
    ctaText: "Khám phá chương trình  →",
  },
  {
    code: "05 / KHÓA HỌC VIDEO",
    subjectValue: "Combo đa môn CSCA",
    modeValue: "Khóa học Video (MolyCourse)",
    badge: "MOLYCOURSE",
    category: "video",
    headline: "Chủ động học. Xem lại khi cần.",
    description:
      "Khóa record Toán CSCA và Tiếng Trung Xã hội trên MolyCourse, linh hoạt học và ôn lại theo đúng nhịp của bạn.",
    ctaText: "Khám phá chương trình  →",
  },
];

export interface TeacherProfile {
  initials: string;
  specialty: string;
  role: string;
  name: string;
  bio: string;
}

export const TEACHERS: TeacherProfile[] = [
  {
    initials: "QS",
    specialty: "TOÁN CSCA",
    role: "Gia sư Toán CSCA • MolyCourse",
    name: "Lê Bá Quang Sang",
    bio: "Đồng hành môn Toán; có khóa record Toán CSCA trên MolyCourse.",
  },
  {
    initials: "BL",
    specialty: "HÓA & TTXH",
    role: "Hóa học & Tiếng Trung Xã hội",
    name: "Nguyễn Bảo Lam",
    bio: "Hỗ trợ học Hóa & Tiếng Trung Xã hội; có khóa record TTXH trên MolyCourse.",
  },
  {
    initials: "MĐ",
    specialty: "TOÁN & LÝ",
    role: "Giáo viên Toán & Vật lý CSCA",
    name: "Nguyễn Minh Đức",
    bio: "Đồng hành cùng học viên ở hai môn Toán và Vật lý trong lộ trình ôn CSCA.",
  },
];

export const SUBJECT_PILLS = [
  { label: "01 • TOÁN CSCA", subjectValue: "Toán CSCA" },
  { label: "02 • VẬT LÝ CSCA", subjectValue: "Vật lý CSCA" },
  { label: "03 • HÓA HỌC CSCA", subjectValue: "Hóa học CSCA" },
  { label: "04 • TIẾNG TRUNG XH", subjectValue: "Tiếng Trung Xã hội" },
  { label: "05 • TIẾNG TRUNG TN", subjectValue: "Tiếng Trung Tự nhiên" },
] as const;

export const ACHIEVEMENT_SLOTS = [
  {
    score: "— / 100",
    status: "CHỜ MINH CHỨNG",
    title: "VỊ TRÍ BẢNG ĐIỂM • TOÁN CSCA",
    description:
      "Không gian cập nhật bảng điểm & minh chứng kết quả học viên sau khi xác nhận.",
  },
  {
    score: "— / 100",
    status: "CHỜ MINH CHỨNG",
    title: "VỊ TRÍ BẢNG ĐIỂM • TIẾNG TRUNG CSCA",
    description:
      "Không gian cập nhật bảng điểm & câu chuyện học tập thực tế từ học viên Moly.",
  },
] as const;

export const TESTIMONIALS = [
  {
    avatar: "H1",
    name: "Học viên Toán CSCA • Mẫu trình bày",
    quote:
      "“Điều mình cần là một lộ trình rõ ràng và có người giải thích ngay khi chưa hiểu. Học cùng giáo viên rồi ôn lại từng dạng giúp mình nắm chắc kiến thức nền.”",
  },
  {
    avatar: "H2",
    name: "Học viên CSCA Online • Mẫu trình bày",
    quote:
      "“Học kiến thức trên lớp rồi luyện đề ngay trên hệ thống MolyCSCA giúp mình giữ nhịp học đều hơn và nhìn rõ từng chuyên đề cần củng cố.”",
  },
] as const;

export const ECOSYSTEM_PLATFORMS = [
  {
    eyebrow: "01 / LUYỆN TẬP & THI THỬ",
    name: "MolyCSCA",
    description:
      "Luyện đề mô phỏng, học từ vựng chuyên ngành, tra cứu tài liệu và theo dõi tiến bộ ôn luyện CSCA.",
    linkText: "molycsca.com  →",
    href: "https://molycsca.com",
    external: true,
  },
  {
    eyebrow: "02 / BÀI GIẢNG VIDEO",
    name: "MolyCourse",
    description:
      "Khóa học record theo lộ trình bài bản cho Toán CSCA & Tiếng Trung XH, chủ động xem lại mọi lúc.",
    linkText: "molycourse.online  →",
    href: "https://molycourse.online",
    external: true,
  },
  {
    eyebrow: "03 / ĐỒNG HÀNH DU HỌC",
    name: "MolyInterview",
    description:
      "Chuẩn bị kỹ năng phỏng vấn và các sản phẩm hỗ trợ mở rộng trong hệ sinh thái du học Moly.",
    linkText: "Tìm hiểu cùng Moly  →",
    href: "#dang-ky-tu-van",
    external: false,
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
  ctaHighlight?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Mình chưa có nền tảng, nên bắt đầu ôn thi CSCA thế nào?",
    answer:
      "Bạn có thể trao đổi trực tiếp với đội ngũ MolyStudy về nền tảng hiện tại và ngành/trường Trung Quốc mục tiêu. Moly sẽ tư vấn tổ hợp môn thi, hình thức học (Lớp Online hoặc Khóa Video) và lộ trình phù hợp nhất — ",
    ctaHighlight: "ĐĂNG KÝ TƯ VẤN TẠI ĐÂY.",
  },
  {
    question:
      "Lớp học online cùng giáo viên và khóa video MolyCourse khác nhau thế nào?",
    answer:
      "Lớp Online cùng giáo viên giúp bạn tương tác trực tiếp, hỏi đáp ngay trên lớp và được sửa bài chi tiết theo lịch cố định. Khóa Video trên MolyCourse cho phép bạn chủ động thời gian, xem lại bài giảng nhiều lần theo đúng tốc độ học cá nhân — có thể kết hợp cả hai để tối ưu hiệu quả.",
  },
  {
    question: "Mình luyện đề mô phỏng CSCA và theo dõi kết quả ở đâu?",
    answer:
      "Bạn luyện đề thi thử bấm giờ, học từ vựng thuật ngữ chuyên ngành và xem phân tích lỗi sai trực tiếp trên nền tảng molycsca.com trong hệ sinh thái MolyStudy.",
  },
  {
    question:
      "Làm sao để biết lịch khai giảng, thời khóa biểu và học phí các lớp CSCA?",
    answer:
      "Lịch khai giảng, sĩ số và học phí được cập nhật theo từng đợt thi CSCA và tổ hợp môn bạn chọn. Bạn có thể để lại thông tin tại biểu mẫu tư vấn hoặc nhắn trực tiếp Zalo 0812 352 005 để nhận lịch khai giảng mới nhất.",
  },
  {
    question:
      "MolyStudy có hỗ trợ định hướng chọn môn theo trường du học Trung Quốc không?",
    answer:
      "Có. Trước khi xếp lớp, đội ngũ tư vấn và mentor MolyStudy sẽ đối chiếu ngành học và nhóm trường Trung Quốc mục tiêu của bạn để xác định chính xác các môn CSCA cần thi, tránh học lan man.",
  },
];

export const HERO_SLIDES = [
  {
    brandLeft: "moly",
    brandRight: "csca.com",
    eyebrow: "NỀN TẢNG ÔN LUYỆN TRỰC TUYẾN",
    title: "CSCA 2026",
    bullets: [
      "▸  5 môn thi: Toán • Lý • Hóa • Tiếng Trung",
      "▸  Đề mô phỏng chuẩn — Chấm điểm ngay",
      "▸  Đồng bộ MolyCSCA • MolyCourse",
    ],
    ctaLabel: "LUYỆN ĐỀ NGAY",
    ctaHref: "https://molycsca.com",
    external: true,
    monitorHeader: "MolyCSCA • Toán học",
    monitorTimer: "42:18",
    questionLine1: "Câu 12/40: Cho hàm số f(x) = x² − 4x + 3.",
    questionLine2: "Giá trị cực tiểu trên đoạn [0, 4] là:",
    options: [
      { key: "A", label: "A.  −2", correct: false },
      { key: "B", label: "B.  −1   ✓ Đáp án đúng", correct: true },
      { key: "C", label: "C.  0", correct: false },
      { key: "D", label: "D.  3", correct: false },
    ],
  },
  {
    brandLeft: "moly",
    brandRight: "course.online",
    eyebrow: "KHÓA HỌC VIDEO CHỦ ĐỘNG",
    title: "MOLYCOURSE",
    bullets: [
      "▸  Bài giảng quay sẵn theo chuyên đề CSCA",
      "▸  Toán CSCA & Tiếng Trung Xã hội bài bản",
      "▸  Xem lại không giới hạn theo nhịp học riêng",
    ],
    ctaLabel: "KHÁM PHÁ KHÓA HỌC",
    ctaHref: "https://molycourse.online",
    external: true,
    monitorHeader: "MolyCourse • Video",
    monitorTimer: "18:45",
    questionLine1: "Chuyên đề 04: Hàm số & Cực trị CSCA.",
    questionLine2: "Hệ thống 12 dạng bài trọng tâm:",
    options: [
      { key: "A", label: "01.  Khảo sát & bảng biến thiên", correct: false },
      { key: "B", label: "02.  Cực trị trên đoạn [a, b]  ✓ Đang học", correct: true },
      { key: "C", label: "03.  Thuật ngữ Toán tiếng Trung", correct: false },
      { key: "D", label: "04.  Bài tập kiểm tra cuối chương", correct: false },
    ],
  },
  {
    brandLeft: "moly",
    brandRight: "study.vn",
    eyebrow: "HỌC ONLINE CÙNG MENTOR",
    title: "LỘ TRÌNH 5 BƯỚC",
    bullets: [
      "▸  Định hướng chọn môn theo trường Trung Quốc",
      "▸  Học trực tiếp cùng giáo viên & gia sư Moly",
      "▸  Chữa bài chi tiết, bám sát tiến độ hàng tuần",
    ],
    ctaLabel: "NHẬN TƯ VẤN NGAY",
    ctaHref: "#dang-ky-tu-van",
    external: false,
    monitorHeader: "MolyStudy • Mentor",
    monitorTimer: "LIVE",
    questionLine1: "Lộ trình cá nhân hóa theo tổ hợp môn:",
    questionLine2: "Toán • Vật lý • Hóa học • Tiếng Trung:",
    options: [
      { key: "A", label: "Bước 1: Đánh giá đầu vào & chọn môn", correct: false },
      { key: "B", label: "Bước 2: Học nền tảng cùng mentor  ✓", correct: true },
      { key: "C", label: "Bước 3: Luyện đề trên MolyCSCA", correct: false },
      { key: "D", label: "Bước 4: Tổng ôn sẵn sàng dự thi", correct: false },
    ],
  },
  {
    brandLeft: "moly",
    brandRight: "csca.com",
    eyebrow: "SỔ TAY MOLY & TỪ VỰNG CHUYÊN NGÀNH",
    title: "TỪ VỰNG CSCA",
    bullets: [
      "▸  Bộ thuật ngữ Toán • Lý • Hóa song ngữ",
      "▸  Tiếng Trung Xã hội & Tự nhiên theo chủ đề",
      "▸  Đọc hiểu đề thi chuẩn xác, tránh mất điểm",
    ],
    ctaLabel: "XEM SỔ TAY MOLY",
    ctaHref: "#cau-hoi-thuong-gap",
    external: false,
    monitorHeader: "Sổ tay • Thuật ngữ",
    monitorTimer: "120 từ",
    questionLine1: "Thuật ngữ Toán CSCA — Hàm số (函数):",
    questionLine2: "Ý nghĩa đúng của “极小值” là gì?",
    options: [
      { key: "A", label: "A.  Giá trị cực đại", correct: false },
      { key: "B", label: "B.  Giá trị cực tiểu  ✓ Chính xác", correct: true },
      { key: "C", label: "C.  Đạo hàm bậc hai", correct: false },
      { key: "D", label: "D.  Tiệm cận đứng", correct: false },
    ],
  },
  {
    brandLeft: "moly",
    brandRight: "interview",
    eyebrow: "ĐỒNG HÀNH DU HỌC TRUNG QUỐC",
    title: "HỆ SINH THÁI",
    bullets: [
      "▸  MolyCSCA: Thi thử & theo dõi tiến độ",
      "▸  MolyCourse: Khóa video học chủ động",
      "▸  MolyInterview: Chuẩn bị phỏng vấn du học",
    ],
    ctaLabel: "KHÁM PHÁ HỆ SINH THÁI",
    ctaHref: "#he-sinh-thai-moly",
    external: false,
    monitorHeader: "Moly • Du học TQ",
    monitorTimer: "2026",
    questionLine1: "Hành trình du học Trung Quốc trọn vẹn:",
    questionLine2: "Chuẩn bị năng lực học thuật & phỏng vấn:",
    options: [
      { key: "A", label: "01.  Chọn trường & ngành mục tiêu", correct: false },
      { key: "B", label: "02.  Chinh phục điểm thi CSCA  ✓", correct: true },
      { key: "C", label: "03.  Hoạt động ngoại khóa & hồ sơ", correct: false },
      { key: "D", label: "04.  Luyện phỏng vấn MolyInterview", correct: false },
    ],
  },
] as const;
