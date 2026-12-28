/*
 * 포트폴리오 작업 데이터
 * ------------------------------------------------------------
 * 작업을 추가/수정하려면 이 파일만 고치면 됩니다.
 * 숫자는 모두 피그마 1920px 프레임 기준 좌표(px)입니다.
 *
 *  id        : 주소창에 쓰이는 영문 id  (예: #/work/compass)
 *  category  : uiux | web | editorial | video  (탭)
 *  title/tag : 카드 아래 제목 / 오른쪽 작은 태그
 *  thumb     : 카드 썸네일 (835×470)
 *  titleImg, titleImgSize, introX, summary : UI/UX 탭 왼쪽 필기체 타이틀·소개 문구
 *  hover     : 썸네일에 마우스를 올렸을 때 (피그마 '… 호버' 프레임) 제목·설명·글상자 폭
 *  noDetail  : true면 상세 페이지 없이 카드만 보여 줌
 *  detail    : 상세 화면
 *     title, link(View Work 버튼 + 상세 이미지를 눌렀을 때 열리는 주소)
 *     desc      : 설명. "\n" 위치가 피그마와 같은 줄바꿈입니다 (모바일에서는 자연스럽게 이어짐)
 *     descWidth : 설명 글상자 폭
 *     button    : View Work 버튼 y좌표 (null이면 버튼 없음 = EDITORIAL)
 *     image     : 상세 이미지 (비우면 thumb 사용)
 *     media     : [x, y, 폭, 높이]   mediaBg : 이미지 뒤 배경 [x, y, 폭, 높이, 색]
 *     meta      : [라벨, 내용, y좌표]
 */
const PROJECTS = [
  {
    id: "compass",
    hover: { title: "COMPASS", desc: "타인과의 비교에서 오는 감정을 이해하고, 다른 사람의 성장\n을 참고해 AI와 함께 나만의 목표 설정과 실천을 돕는 서비스", width: 473 },
    category: "uiux",
    title: "신규 앱서비스 제안 ‘COMPASS’· Team",
    tag: "UI/UX",
    thumb: "assets/works/compass.png",
    titleImg: "assets/titles/compass.png",
    titleImgSize: [354, 191],
    introX: 100,
    summary: "타인과의 비교에서 오는 감정을 이해하고, 다른 사람의 성장 과정을 참고해 \nAI와 함께 나만의 목표를 설정하고 실천하며 성장하도록 돕는 서비스입니다.",
    detail: {
      title: "COMPASS",
      desc: "타인과의 비교에서 오는 감정을 이해하고, 다른 사\n람의 성장 과정을 참고해 AI와 함께 나만의 목표를 \n설정하고 실천하며 성장하도록 돕는 서비스입니다.",
      descWidth: 453,
      button: 454,
      link: "https://yundaeun8291.github.io/compass-website/?rev=eb71ff4",
      image: "",
      media: [0, 180, 1282, 721],
      meta: [
        ["프로젝트 유형", "팀 프로젝트", 716],
        ["제작 기간", "2026.09 – 2026.11", 776],
        ["담당 역할", "프로젝트 총괄(팀장), 도입 영상 편집, \nUI/UX 디자인, 리플렛 디자인", 841],
      ],
    },
  },
  {
    id: "10x10",
    hover: { title: "텐바이텐 리뉴얼 디자인", desc: "기존의 텐바이텐을 취향 기반의 상품 탐색과 사용자 간 소통이 \n가능한 커뮤니티 중심의 서비스로 리디자인한 프로젝트", width: 490 },
    category: "uiux",
    title: "10x10 아이콘 리뉴얼",
    tag: "UI/UX",
    thumb: "assets/works/10x10.jpg",
    titleImg: "assets/titles/10x10.png",
    titleImgSize: [672, 136],
    introX: 100,
    summary: "취향 기반 탐색 경험을 강화하고 정보 접근성을 개선하여, 사용자가 원하는 상품을 \n더욱 편리하게 발견할 수 있도록 서비스를 리디자인했습니다.",
    detail: {
      title: "10x10 리뉴얼 디자인",
      desc: "기존 텐바이텐의 복잡한 카테고리 구조를 개선하\n고, 핸드드로잉 스타일의 아이콘을 적용해 시각적 \n일관성과 탐색의 편의성을 높였습니다. 상품 탐색\n부터 기록 공유 및 소통까지 가능한 커뮤니티 중심\n의 서비스로 재구성했습니다.",
      descWidth: 442,
      button: 470,
      link: "https://yoonchaewon2005-hub.github.io/10x10-Renewal/",
      image: "assets/details/10x10.jpg",
      media: [0, 180, 1280, 721],
      meta: [
        ["프로젝트 유형", "개인 프로젝트", 751],
        ["제작 기간", "2026.03 – 2026.06", 811],
        ["담당 역할", "서비스 기획, UI/UX·쇼잉 디자인", 876],
      ],
    },
  },
  {
    id: "nolyuk",
    hover: { title: "NO력", desc: "거절과 소통에 어려움을 겪는 사회초년생을 위한 \n실전 훈련과 정서적 케어로 회복하는 서비스", width: 378 },
    category: "uiux",
    title: "신규 앱서비스 제안 ‘NO력’ · Team",
    tag: "UI/UX",
    thumb: "assets/works/nolyuk.png",
    titleImg: "assets/titles/new-app-service.png",
    titleImgSize: [572, 136],
    introX: 100,
    summary: "실전 시뮬레이션과 감정 케어를 통해 거절에 대한 두려움을 극복하고, 반복 훈련\n과 심리적 피드백으로 건강한 소통 습관과 마음의 근력을 기르는 서비스입니다.",
    detail: {
      title: "NO력 앱서비스",
      desc: "NO력은 거절에 대한 두려움과 소통의 어려움을 \n겪는 사회초년생을 위한 실전 훈련 서비스입니다. \n상황별 시뮬레이션과 감정 케어, 반복 훈련을 통해 \n거절에 대한 부담을 줄이고 건강한 소통 습관을 형\n성하도록 돕습니다.",
      descWidth: 442,
      button: 469,
      link: "https://yoonchaewon2005-hub.github.io/NO-RYEOK/main.html",
      image: "",
      media: [0, 180, 1281, 721],
      meta: [
        ["프로젝트 유형", "팀 프로젝트", 691],
        ["제작 기간", "2026.03 – 2026.06", 751],
        ["담당 역할", "팀장, UI/UX 디자인", 816],
        ["수상 내역", "2026 국제 커뮤니케이션 공모전 특선", 876],
      ],
    },
  },
  {
    id: "airmate",
    hover: { title: "AirMate", desc: "2060년대 무인 에어택시 이용 환경을 가정해 직관적인 \n비행 정보와 맞춤형 편의 기능을 제공하는 승객 안심 서비스", width: 460 },
    category: "web",
    title: "무인 에어택시 승객 안심 서비스",
    tag: "GUI",
    thumb: "assets/works/airmate.png",
    detail: {
      title: "AirMate 서비스",
      desc: "AirMate는 무인 에어택시가 상용화된 2060년대\n를 가상으로 설정한 승객 안심 서비스입니다. 이동 \n시간의 단축과 승객의 심리적 안정감을 고려하여 \n효율적이고 편안한 비행 경험을 제안합니다.",
      descWidth: 442,
      button: 454,
      link: "https://yoonchaewon2005-hub.github.io/AIRMATE/",
      image: "assets/details/airmate.jpg",
      media: [0, 180, 1281, 721],
      meta: [
        ["프로젝트 유형", "개인 프로젝트", 751],
        ["제작 기간", "2026.09 – 2026.12", 811],
        ["담당 역할", "서비스 기획, GUI·쇼잉 디자인", 876],
      ],
    },
  },
  {
    id: "espoir",
    hover: { title: "에스쁘아 브랜드 캠페인", desc: "다양한 피부와 취향을 가진 사람들이 글리터를 이용해 \n자신이 원하는 모습을 표현하는 브랜드 캠페인", width: 482 },
    category: "web",
    title: "에스쁘아 캠페인",
    tag: "BX",
    thumb: "assets/works/espoir.jpg",
    detail: {
      title: "에스쁘아 브랜드 캠페인",
      desc: "에스쁘아의 자유로운 자기표현을 중심으로 기획한 \n브랜드 캠페인입니다. 기존 메이크업의 틀에서 벗\n어나 글리터를 활용해 자신만의 아름다움을 발견\n하고 표현하는 경험을 제안합니다.",
      descWidth: 447,
      button: 454,
      link: "https://yoonchaewon2005-hub.github.io/ESPOIR_campaign/",
      image: "",
      media: [0, 180, 1281, 721],
      meta: [
        ["프로젝트 유형", "개인 프로젝트", 751],
        ["제작 기간", "2026.09 – 2026.12", 811],
        ["담당 역할", "캠페인 기획, 브랜딩 디자인", 876],
      ],
    },
  },
  {
    id: "typography",
    hover: { title: "타이포그래피 에세이", desc: "윤고딕과 Baskerville의 조형적 특징과 타이포그래피의 \n표현 원리를 시각화한 인터랙티브 웹사이트", width: 435 },
    category: "web",
    title: "타이포그래피 에세이",
    tag: "Web",
    thumb: "assets/works/typography.jpg",
    detail: {
      title: "타이포그래피 에세이",
      desc: "윤고딕과 Baskerville의 조형적 특징을 분석한 \n타이포그래피 에세이입니다. 자간과 행간, 크기\n와 무게, 질감, 형태, 컬러 등 다양한 시각 요소의 \n표현 원리를 편집디자인으로 구현했습니다.",
      descWidth: 435,
      button: 454,
      link: "https://yoonchaewon2005-hub.github.io/Typography_Essay_CW/index.html",
      image: "assets/works/typography.jpg",
      media: [0, 179, 1282, 722],
      meta: [
        ["프로젝트 유형", "개인 프로젝트", 751],
        ["제작 기간", "2026.03 – 2026.06", 811],
        ["담당 역할", "기획, 포스터·웹 디자인", 876],
      ],
    },
  },
  {
    id: "abba",
    hover: { title: "ABBA 가상 콘서트 웹사이트", desc: "팝 그룹 ABBA의 가상 콘서트를 주제로, \n공연 관람의 설렘과 현장감을 담아낸 체험형 웹사이트", width: 573 },
    category: "web",
    title: "ABBA 가상 콘서트 체험형 웹사이트",
    tag: "Web",
    thumb: "assets/works/abba.png",
    detail: {
      title: "ABBA 가상 콘서트 웹사이트",
      desc: "ABBA의 가상 콘서트를 주제로 제작한 인터랙티브 \n웹사이트입니다. 콘서트 좌석 선택, 대표곡 소개, 굿\n즈 탐색 및 구매 등 다양한 인터랙션을 통해 실제 콘\n서트를 즐기는 듯한 몰입감 있는 경험을 제안합니다.",
      descWidth: 463,
      button: 454,
      link: "https://www.figma.com/proto/CA5Vv88ZaK1RE1fxzevwu2/ABBAnite_%EC%9C%A4%EC%B1%84%EC%9B%90?node-id=283-457&viewport=1971%2C655%2C0.11&t=YCCnGnNbjC83z5Ol-1&scaling=contain&content-scaling=fixed&page-id=0%3A1",
      image: "",
      media: [0, 179, 1282, 722],
      meta: [
        ["프로젝트 유형", "개인 프로젝트", 751],
        ["제작 기간", "2025.09 – 2025.12", 811],
        ["담당 역할", "기획, 웹 디자인", 876],
      ],
    },
  },
  {
    id: "dior",
    hover: { title: "크리스찬 디올 리플렛", desc: "디올의 생애와 디자인 철학, \n독창적인 패션 미학을 시각적으로 담아낸 리플렛", width: 482 },
    category: "editorial",
    title: "크리스찬 디올 소개 리플렛",
    tag: "Leaflet",
    thumb: "assets/works/dior.png",
    detail: {
      title: "크리스찬 디올 리플렛",
      desc: "패션 디자이너 크리스찬 디올의 생애와 성장 과정, 디자인 철\n학을 담은 리플렛입니다. 디자이너의 발자취와 패션 세계를 \n시각적으로 재구성하여 그의 독창적인 미학과 정체성을 전달\n하고자 했습니다.",
      descWidth: 540,
      button: null,
      link: "",
      image: "assets/details/dior.png",
      media: [101, 150, 1032, 780],
      meta: [
        ["프로젝트 유형", "개인 프로젝트", 775],
        ["제작 기간", "2024.05 – 2024.06", 835],
        ["담당 역할", "기획, 리플렛 디자인", 900],
      ],
    },
  },
  {
    id: "compass-leaflet",
    hover: { title: "COMPASS 소개 리플렛", desc: "나침반을 모티프로 서비스의 기획 의도와 핵심 기능을 시각화한 리플렛", width: 564 },
    category: "editorial",
    title: "COMPASS 소개 리플렛",
    tag: "Leaflet",
    thumb: "assets/works/compass-leaflet.png",
    detail: {
      title: "COMPASS 소개 리플렛",
      desc: "COMPASS의 서비스 기획 의도와 네이밍의 의미, 핵심 기능\n을 소개하는 리플렛입니다. 앞뒤 표지가 하나의 나침반으로 \n이어지도록 디자인하여 서비스의 콘셉트를 시각적으로 표현\n했습니다.",
      descWidth: 540,
      button: null,
      link: "",
      image: "assets/details/compass-leaflet.png",
      media: [101, 210, 937, 625],
      mediaBg: [100, 150, 938, 780, "#d8e7e1"],
      meta: [
        ["프로젝트 유형", "개인 프로젝트", 775],
        ["제작 기간", "2026.11", 835],
        ["담당 역할", "리플렛 디자인", 900],
      ],
    },
  },
  {
    id: "bookcover",
    hover: { title: "북커버 리디자인", desc: "소설 『오늘 밤, 세계에서 이 사랑이 사라진다 해도』의 \n정서와 분위기를 재해석한 북커버 디자인", width: 482 },
    category: "editorial",
    title: "북커버 리디자인",
    tag: "Bookcover",
    thumb: "assets/works/bookcover.png",
    detail: {
      title: "북커버 리디자인",
      desc: "소설 『오늘 밤, 세계에서 이 사랑이 사라진다 해도』의 북커버 \n리디자인 프로젝트입니다. 작품에서 느낀 정서와 분위기를 개\n인적인 시각으로 재해석하여 표지 디자인으로 표현했습니다.",
      descWidth: 544,
      button: null,
      link: "",
      image: "assets/details/bookcover.png",
      media: [101, 150, 804, 780],
      meta: [
        ["프로젝트 유형", "개인 프로젝트", 775],
        ["제작 기간", "2024.04 – 2024.05", 835],
        ["담당 역할", "기획, 북커버 리디자인", 900],
      ],
    },
  },
  {
    id: "icon",
    hover: { title: "아이콘 디자인", desc: "다양한 베이커리 종류를 아이콘으로 시각화한 디자인", width: 482 },
    category: "editorial",
    title: "아이콘 디자인",
    tag: "Icon",
    thumb: "assets/works/icon.jpg",
    noDetail: true, // 상세 페이지 없음 (카드만 표시)
  },
  {
    id: "mamonde",
    hover: { title: "마몽드 타이틀 시퀀스", desc: "꽃의 생명력을 모티프로 마몽드의 브랜드 철학과 \n몽환적인 이미지를 표현한 3D 모션 영상", width: 482 },
    category: "video",
    title: "마몽드 타이틀 시퀀스",
    tag: "3D Motion",
    thumb: "assets/works/mamonde.png",
    detail: {
      title: "마몽드 타이틀 시퀀스",
      desc: "꽃의 생명력을 모티프로 한 마몽드의 브랜드 철학\n을 3D 모션으로 표현한 타이틀 시퀀스입니다. 자\n연 속에서 제품들이 춤추듯 어우러지며 꽃을 이루\n는 과정을 통해 화사하고 몽환적인 브랜드 이미지\n를 전달합니다.",
      descWidth: 442,
      button: 464,
      link: "https://youtu.be/30JRCsAjNSI",
      image: "",
      media: [0, 180, 1281, 721],
      meta: [
        ["프로젝트 유형", "개인 프로젝트", 751],
        ["제작 기간", "2025.09 – 2025.10", 811],
        ["담당 역할", "기획, 3D모션, 영상 편집", 876],
      ],
    },
  },
  {
    id: "ourbakery",
    hover: { title: "OURbakery 타이틀 시퀀스", desc: "대표 메뉴와 공간의 분위기를 통해 \n아우어베이커리의 브랜드 매력을 전달하는 홍보 영상", width: 580 },
    category: "video",
    title: "아우어베이커리 타이틀 시퀀스",
    tag: "Video",
    thumb: "assets/works/ourbakery.png",
    detail: {
      title: "OURbakery 타이틀 시퀀스",
      desc: "아우어베이커리의 브랜드를 홍보하기 위해 제작\n한 타이틀 시퀀스입니다. 여러 지점을 직접 촬영하\n고 대표 메뉴와 매장 분위기를 담아 브랜드의 매력\n을 시각적으로 전달했습니다.",
      descWidth: 442,
      button: 454,
      link: "https://youtu.be/ogSingqVGDA?si=AvDJgoE-pIq5sFV1",
      image: "assets/details/ourbakery.jpg",
      media: [0, 180, 1281, 721],
      meta: [
        ["프로젝트 유형", "개인 프로젝트", 751],
        ["제작 기간", "2025.03 – 2025.04", 811],
        ["담당 역할", "기획, 영상 촬영, 영상 편집", 876],
      ],
    },
  },
];
