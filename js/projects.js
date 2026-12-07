/*
 * 포트폴리오 작업 데이터
 * ------------------------------------------------------------
 * 작업을 추가/수정하려면 이 파일만 고치면 됩니다.
 *
 *  id       : 주소창에 쓰이는 영문 id  (예: #/work/compass)
 *  category : uiux | web | editorial | video  (탭)
 *  title    : 카드 아래 제목
 *  tag      : 카드 오른쪽 작은 태그
 *  thumb    : 카드 썸네일 (16:9 권장)
 *  titleImg : (UI/UX 탭 전용) 왼쪽 필기체 타이틀 이미지
 *  titleImgWidth : 타이틀 이미지 폭 (피그마 px 기준)
 *  summary  : (UI/UX 탭 전용) 타이틀 이미지 아래 소개 문구
 *  detail   : 상세 화면 정보
 *     title, desc, link(View Work 버튼 주소, 비우면 버튼 숨김)
 *     images : 상세 이미지 배열 (비우면 thumb 사용, 4장이면 2×2 그리드)
 *     meta   : [라벨, 내용] 목록
 */
const PROJECTS = [
  /* ---------------- UI/UX ---------------- */
  {
    id: "compass",
    category: "uiux",
    title: "신규 앱서비스 제안 ‘COMPASS’ · Team",
    tag: "UI/UX",
    thumb: "assets/works/compass.png",
    titleImg: "assets/titles/compass.png",
    titleImgWidth: 354,
    summary:
      "타인과의 비교에서 오는 감정을 이해하고, 다른 사람의 성장 과정을 참고해 AI와 함께 나만의 목표를 설정하고 실천하며 성장하도록 돕는 서비스입니다.",
    detail: {
      title: "COMPASS",
      desc: "타인과의 비교에서 오는 감정을 이해하고, 다른 사람의 성장 과정을 참고해 AI와 함께 나만의 목표를 설정하고 실천하며 성장하도록 돕는 서비스입니다.",
      link: "",
      images: [],
      meta: [
        ["프로젝트 유형", "팀 프로젝트"],
        ["제작 기간", "2026.09 – 2026.11"],
        ["담당 역할", "프로젝트 총괄(팀장),<br>UI/UX 디자인, 인쇄물 디자인"],
      ],
    },
  },
  {
    id: "10x10",
    category: "uiux",
    title: "10x10 아이콘 리뉴얼",
    tag: "UI/UX",
    thumb: "assets/works/10x10.png",
    titleImg: "assets/titles/10x10.png",
    titleImgWidth: 672,
    summary:
      "취향 기반 탐색 경험을 강화하고 정보 접근성을 개선하여, 사용자가 원하는 상품을 더욱 편리하게 발견할 수 있도록 서비스를 리디자인했습니다.",
    detail: {
      title: "10x10 리뉴얼 디자인",
      desc: "취향 기반 탐색 경험을 강화하고 정보 접근성을 개선하여, 사용자가 원하는 상품을 더욱 편리하게 발견할 수 있도록 서비스를 리디자인했습니다.",
      link: "",
      images: [],
      meta: [
        ["프로젝트 유형", "개인 프로젝트"],
        ["제작 기간", "2026.03 – 2026.06"],
        ["담당 역할", "서비스 기획, UI/UX·쇼잉 디자인"],
      ],
    },
  },
  {
    id: "nolyuk",
    category: "uiux",
    title: "신규 앱서비스 제안 ‘NO력’ · Team",
    tag: "UI/UX",
    thumb: "assets/works/nolyuk.png",
    titleImg: "assets/titles/new-app-service.png",
    titleImgWidth: 572,
    summary:
      "실전 시뮬레이션과 감정 케어를 통해 거절에 대한 두려움을 극복하고, 반복 훈련과 심리적 피드백으로 건강한 소통 습관과 마음의 근력을 기르는 서비스입니다.",
    detail: {
      title: "NO력 앱서비스",
      desc: "실전 시뮬레이션과 감정 케어를 통해 거절에 대한 두려움을 극복하고, 반복 훈련과 심리적 피드백으로 건강한 소통 습관과 마음의 근력을 기르는 서비스입니다.",
      link: "",
      images: [],
      meta: [
        ["프로젝트 유형", "팀 프로젝트"],
        ["제작 기간", "2026.03 – 2026.06"],
        ["담당 역할", "팀장, UI/UX 디자인"],
        ["수상 내역", "2026 국제 커뮤니케이션 공모전 특선"],
      ],
    },
  },

  /* ---------------- WEB ---------------- */
  {
    id: "airmate",
    category: "web",
    title: "무인 에어택시 승객 안심 서비스",
    tag: "GUI",
    thumb: "assets/works/airmate.png",
    detail: {
      title: "AirMate 서비스",
      desc: "타인과의 비교에서 오는 감정을 이해하고, 다른 사람의 성장 과정을 참고해 AI와 함께 나만의 목표를 설정하고 실천하며 성장하도록 돕는 서비스입니다.",
      link: "",
      images: [],
      meta: [
        ["프로젝트 유형", "개인 프로젝트"],
        ["제작 기간", "2026.09 – 2026.12"],
        ["담당 역할", "서비스 기획, GUI·쇼잉 디자인"],
      ],
    },
  },
  {
    id: "espoir",
    category: "web",
    title: "에스쁘아 캠페인",
    tag: "BX",
    thumb: "assets/works/espoir.png",
    detail: {
      title: "에스쁘아 브랜드 캠페인",
      desc: "타인과의 비교에서 오는 감정을 이해하고, 다른 사람의 성장 과정을 참고해 AI와 함께 나만의 목표를 설정하고 실천하며 성장하도록 돕는 서비스입니다.",
      link: "",
      images: [],
      meta: [
        ["프로젝트 유형", "개인 프로젝트"],
        ["제작 기간", "2026.09 – 2026.12"],
        ["담당 역할", "캠페인 기획, 브랜딩 디자인"],
      ],
    },
  },
  {
    id: "typography",
    category: "web",
    title: "타이포그래피 에세이",
    tag: "Web",
    thumb: "assets/works/typography.png",
    detail: {
      title: "타이포그래피 에세이",
      desc: "타인과의 비교에서 오는 감정을 이해하고, 다른 사람의 성장 과정을 참고해 AI와 함께 나만의 목표를 설정하고 실천하며 성장하도록 돕는 서비스입니다.",
      link: "",
      images: [],
      meta: [
        ["프로젝트 유형", "개인 프로젝트"],
        ["제작 기간", "2026.03 – 2026.06"],
        ["담당 역할", "기획, 포스터·웹 디자인"],
      ],
    },
  },
  {
    id: "abba",
    category: "web",
    title: "ABBA 가상 콘서트 체험형 웹사이트",
    tag: "Web",
    thumb: "assets/works/abba.png",
    detail: {
      title: "ABBA 가상 콘서트 웹사이트",
      desc: "타인과의 비교에서 오는 감정을 이해하고, 다른 사람의 성장 과정을 참고해 AI와 함께 나만의 목표를 설정하고 실천하며 성장하도록 돕는 서비스입니다.",
      link: "",
      images: [],
      meta: [
        ["프로젝트 유형", "개인 프로젝트"],
        ["제작 기간", "2025.09 – 2025.12"],
        ["담당 역할", "기획, 웹 디자인"],
      ],
    },
  },

  /* ---------------- EDITORIAL ---------------- */
  {
    id: "dior",
    category: "editorial",
    title: "크리스찬 디올 소개 리플렛",
    tag: "Leaflet",
    thumb: "assets/works/dior.png",
    detail: {
      title: "크리스찬 디올 리플렛",
      desc: "타인과의 비교에서 오는 감정을 이해하고, 다른 사람의 성장 과정을 참고해 AI와 함께 나만의 목표를 설정하고 실천하며 성장하도록 돕는 서비스입니다.",
      link: "",
      images: [
        "assets/details/dior-1.png",
        "assets/details/dior-2.png",
        "assets/details/dior-3.png",
        "assets/details/dior-4.png",
      ],
      meta: [
        ["프로젝트 유형", "개인 프로젝트"],
        ["제작 기간", "2024.05 – 2024.06"],
        ["담당 역할", "기획, 리플렛 디자인"],
      ],
    },
  },
  {
    id: "compass-leaflet",
    category: "editorial",
    title: "COMPASS 소개 리플렛",
    tag: "Leaflet",
    thumb: "assets/works/compass-leaflet.png",
    detail: {
      title: "COMPASS 소개 리플렛",
      desc: "타인과의 비교에서 오는 감정을 이해하고, 다른 사람의 성장 과정을 참고해 AI와 함께 나만의 목표를 설정하고 실천하며 성장하도록 돕는 서비스입니다.",
      link: "",
      images: ["assets/details/compass-leaflet.png"],
      meta: [
        ["프로젝트 유형", "개인 프로젝트"],
        ["제작 기간", "2026.11"],
        ["담당 역할", "기획, 북커버 리디자인"],
      ],
    },
  },
  {
    id: "bookcover",
    category: "editorial",
    title: "북커버 리디자인",
    tag: "Bookcover",
    thumb: "assets/works/bookcover.png",
    detail: {
      title: "북커버 리디자인",
      desc: "타인과의 비교에서 오는 감정을 이해하고, 다른 사람의 성장 과정을 참고해 AI와 함께 나만의 목표를 설정하고 실천하며 성장하도록 돕는 서비스입니다.",
      link: "",
      images: [
        "assets/details/bookcover-1.png",
        "assets/details/bookcover-2.png",
        "assets/details/bookcover-3.png",
        "assets/details/bookcover-4.png",
      ],
      meta: [
        ["프로젝트 유형", "개인 프로젝트"],
        ["제작 기간", "2024.04 – 2024.05"],
        ["담당 역할", "기획, 북커버 리디자인"],
      ],
    },
  },
  {
    id: "icon",
    category: "editorial",
    title: "아이콘 디자인",
    tag: "Icon",
    thumb: "assets/works/icon.png",
    detail: {
      title: "아이콘 디자인",
      desc: "",
      link: "",
      images: [],
      meta: [],
    },
  },

  /* ---------------- VIDEO ---------------- */
  {
    id: "mamonde",
    category: "video",
    title: "마몽드 타이틀 시퀀스",
    tag: "3D Motion",
    thumb: "assets/works/mamonde.png",
    detail: {
      title: "마몽드 타이틀 시퀀스",
      desc: "타인과의 비교에서 오는 감정을 이해하고, 다른 사람의 성장 과정을 참고해 AI와 함께 나만의 목표를 설정하고 실천하며 성장하도록 돕는 서비스입니다.",
      link: "",
      images: [],
      meta: [
        ["프로젝트 유형", "개인 프로젝트"],
        ["제작 기간", "2025.09 – 2025.10"],
        ["담당 역할", "기획, 3D모션, 영상 편집"],
      ],
    },
  },
  {
    id: "ourbakery",
    category: "video",
    title: "아우어베이커리 타이틀 시퀀스",
    tag: "Video",
    thumb: "assets/works/ourbakery.png",
    detail: {
      title: "OURbakery 타이틀 시퀀스",
      desc: "타인과의 비교에서 오는 감정을 이해하고, 다른 사람의 성장 과정을 참고해 AI와 함께 나만의 목표를 설정하고 실천하며 성장하도록 돕는 서비스입니다.",
      link: "",
      images: [],
      meta: [
        ["프로젝트 유형", "개인 프로젝트"],
        ["제작 기간", "2025.03 – 2025.04"],
        ["담당 역할", "기획, 영상 촬영, 영상 편집"],
      ],
    },
  },
];
