# Little Spark: 2026 Design Portfolio

윤채원 디자인 포트폴리오 사이트입니다. HTML, CSS, JS로만 만들어서 빌드 과정 없이 GitHub Pages에 바로 올릴 수 있습니다.

```
index.html          페이지 구조
css/style.css       스타일 (피그마 1920px 기준, 화면 폭에 맞춰 비율 축소, 900px 이하는 모바일 레이아웃)
js/projects.js      작업 목록 데이터 (작업 추가나 문구 수정은 이 파일만 고치면 됨)
js/main.js          탭 전환, 상세 화면, Top 버튼
assets/             이미지 (아래 표대로 피그마에서 내보내기)
```

## 1. 이미지 넣기

아래 레이어를 선택하고 **PNG 2x**로 Export한 뒤, 표의 파일 이름으로 `assets/` 폴더에 넣어 주세요.
이미지가 없는 자리에는 파일 경로가 적힌 회색 박스가 보이니, 빠진 이미지를 바로 찾을 수 있습니다.

| 파일 | 피그마 위치 (프레임 › 레이어) |
|---|---|
| `assets/logo.png` | main › Little Spark 로고 (`image 2633`, 상단 가운데) |
| `assets/profile.jpg` | main › `IMG_0084 1` (프로필 사진) |
| `assets/titles/compass.png` | main › Works › Compass 필기체 (`image 133`) |
| `assets/titles/10x10.png` | main › Works › 10x10 Icon Redesign 필기체 (`image 116`) |
| `assets/titles/new-app-service.png` | main › Works › New App Service 필기체 (`image 126`) |
| `assets/works/compass.png` | main › COMPASS 카드 썸네일 (Frame 4 › Rectangle 4) |
| `assets/works/10x10.png` | main › 10x10 카드 썸네일 (Frame 2 › Rectangle 4) |
| `assets/works/nolyuk.png` | main › NO력 카드 썸네일 (Frame 3 › Rectangle 4) |
| `assets/works/airmate.png` | web › 무인 에어택시 카드 썸네일 |
| `assets/works/espoir.png` | web › 에스쁘아 카드 썸네일 |
| `assets/works/typography.png` | web › 타이포그래피 에세이 카드 썸네일 |
| `assets/works/abba.png` | web › ABBA 카드 썸네일 |
| `assets/works/dior.png` | editorial › 디올 리플렛 카드 썸네일 |
| `assets/works/compass-leaflet.png` | editorial › COMPASS 리플렛 카드 썸네일 |
| `assets/works/bookcover.png` | editorial › 북커버 카드 썸네일 |
| `assets/works/icon.png` | editorial › 아이콘 디자인 카드 썸네일 |
| `assets/works/mamonde.png` | video › 마몽드 카드 썸네일 |
| `assets/works/ourbakery.png` | video › 아우어베이커리 카드 썸네일 |
| `assets/details/dior.png` | 디올_상세 › 리플렛 목업 4컷을 한 장으로 합친 이미지 |
| `assets/details/bookcover.png` | 북커버_상세 › 북커버 목업 4컷을 한 장으로 합친 이미지 |
| `assets/details/compass-leaflet.png` | 컴패스리플렛_상세 › `컴패스리플렛목업2 1` |

> 상세 화면은 `detail.images`가 비어 있으면 카드 썸네일을 크게 보여 줍니다. 상세용 이미지를 따로 쓰려면 `js/projects.js`에서 그 작업의 `images`에 경로를 넣어 주세요.
> 이미지가 무거우면 [squoosh.app](https://squoosh.app)에서 WebP나 압축 PNG로 줄이고, 확장자를 바꿨다면 `projects.js` 경로도 함께 바꿔 주세요.

## 2. 내용 수정

데스크톱 화면은 피그마 1920px 프레임 좌표를 그대로 써서, 글 길이·줄바꿈·행간·위치가 피그마와 같게 유지됩니다. 화면이 좁아지면 전체가 같은 비율로 줄어듭니다. 900px 이하(모바일)에서는 한 줄 흐름으로 다시 배치됩니다.

- **작업 설명, 기간, 역할, View Work 링크**: `js/projects.js`
  - 설명(`desc`)의 `\n`은 피그마 줄바꿈 위치입니다. 피그마에서 문구를 고치면 줄이 바뀌는 곳에 `\n`을 다시 맞춰 주세요.
  - 위치값(`media`, `button`, `meta`의 마지막 숫자 등)은 피그마 상세 프레임의 X·Y 좌표입니다.
  - **View Work** 버튼은 EDITORIAL을 뺀 작업에 보입니다. `link`에 주소를 넣으면 새 탭으로 열립니다.
  - `noDetail: true`인 작업은 카드만 보이고 클릭되지 않습니다 (예: 아이콘 디자인).
- **프로필, 학력, 경력, 툴, Instagram/LinkedIn 주소**: `index.html` (`style="--x:..;--y:.."`가 피그마 좌표)
- 표지: `assets/cover.jpg`(사진), `assets/hero-logo.png`(손글씨 로고). 로고가 써지는 속도는 `js/logo-write.js`의 `SPEED`로 조절합니다.
- 상세 화면 오른쪽 위 Little Spark 로고를 누르면 첫 화면 맨 위로 돌아갑니다.

> CSS나 JS를 고친 뒤에는 `index.html`에서 `style.css?v=…`, `main.js?v=…` 뒤 숫자를 바꿔 주세요. 브라우저가 예전 파일(캐시)을 쓰지 않고 새 파일을 받아옵니다.

## 3. GitHub Pages로 배포

1. GitHub에서 새 저장소를 만듭니다. 이름을 `아이디.github.io`로 하면 주소가 `https://아이디.github.io`가 됩니다.
2. 이 폴더 안의 파일을 **그대로** 업로드합니다 (`index.html`이 저장소 최상단에 있어야 함).
   웹에서 한다면 **Add file › Upload files**에 폴더 내용을 끌어다 놓으면 됩니다.
3. **Settings › Pages › Build and deployment**에서 Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)`로 두고 Save합니다.
4. 1~2분 뒤 표시되는 주소로 접속합니다.

> 파일 이름은 영문 소문자로 맞춰 주세요. GitHub Pages는 대소문자를 구분해서 `Logo.png`와 `logo.png`를 다른 파일로 봅니다.

## 작업 상세 주소

각 작업은 `#/work/아이디` 주소를 가집니다 (예: `https://아이디.github.io/#/work/compass`). 특정 작업만 링크로 공유할 수 있습니다.
