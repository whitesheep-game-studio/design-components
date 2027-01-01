# WhiteSheep Design Components

플랫폼별 동작 예제, 코드, AI 구현 명세를 제공하는 컴포넌트 카탈로그.

- 공개 주소: https://whitesheep-game-studio.github.io/design-components/
- 현재 Web 1142개, Mobile 1139개, Windows 1084개, macOS 1081개의 React 예제를 제공합니다. 목차는 네 플랫폼이 같은 컴포넌트(common/Toc.tsx, WSDS 0.3.4 Table of contents)를 씁니다. 플랫폼마다 맨 앞 「파운데이션」 묶음에 WSDS 0.2.0 토큰 킷과 아이콘 세트(Material Symbols 102개)가 있습니다. 이 중 98개는 WSDS 0.1.3~0.1.9 명세(Toast, Switch, Slider, Date picker, Snackbar, Filter chips, Data table, Text field, Breadcrumb, Pagination, Badge, Skeleton, 설정 템플릿, Context menu, File upload, Rating, OTP, Tree view 등)를 따릅니다. 모바일에는 다이내믹 아일랜드 4종과 폴더블(아이폰 듀오·갤럭시 폴드) 2종이, 웹에는 번외 터미널 스타일 4종이 있습니다.
- Web과 Mobile의 「화면 템플릿」 묶음에는 화면 8종(홈·목록·상세·검색·폼·온보딩·구매·통계)이 있습니다. 화면마다 상태(로딩·빈 상태·오류)를 바꾸고 나쁜 예와 비교할 수 있습니다.
- 네 플랫폼의 「일정 · 학습 · 소통」 묶음(14종)과 Web·Mobile의 「게임 화면」 묶음(10종)은 WSDS 1.2.0 명세를 따릅니다.
- 네 플랫폼의 「업무 · 상거래」 묶음(10종)과 Web·Mobile의 「학습 문제 · 게임 성장」 묶음(10종)은 WSDS 1.3.0 명세를 따릅니다.
- 「소통 · 업무 화면」, 「대시보드」, 「생활 · 미디어」, 「게임 전투 · 상점」 묶음은 WSDS 1.4.0, 네 플랫폼의 「업무 시스템」 묶음(16종)은 WSDS 1.5.0 명세를 따릅니다.
- 네 플랫폼의 「AI 기능」 묶음(16종)은 WSDS 1.6.0 명세를 따릅니다. 답과 자료는 미리 써 둔 예시이고 실제 모델을 부르지 않습니다.
- Web·Mobile의 「유동 동작 · 초점 구성」 묶음(4종)은 WSDS 1.7.0 패턴을 따릅니다. 끌기·스프링·관성 계산은 `src/kit/common/physics.ts` 한 곳에 있고 모바일 바텀시트도 같은 것을 씁니다.
- 네 플랫폼의 「장소 · 예약 · 배송」 묶음(8종)과 「결제 · 구독 · 계정」 묶음(8종)은 WSDS 1.9.0 명세를 따릅니다. 장소·카드·금액·사람은 예시이고 실제로 결제하거나 위치를 읽지 않습니다.
- 네 플랫폼의 예제는 모두 선택 테마 [modern 테마(WSDS)](docs/themes/modern.md)로도 볼 수 있습니다. 예제 화면의 「테마」에서 고르면 복사·ZIP 묶음에도 테마 CSS가 들어갑니다.
- 네 플랫폼의 「스마트홈·에너지」, 「자동차·충전·주차」, 「스포츠·경기」, 「민원·공공 서비스」 묶음(각 8종)은 보여 줄 자료를 props로 바꿔 넣을 수 있습니다. 기기·차·점수·민원은 모두 예시이고 실제로 움직이거나 신청하거나 결제하지 않습니다. WSDS 1.15.0 명세를 따르고, Flutter·Godot 위젯 갤러리에도 같은 묶음이 있습니다.
- 모바일 앱 셸 7개 화면에서는 React와 Flutter 구현을 모두 실행할 수 있습니다.
- [카탈로그 구조와 내보내기](docs/catalog-expansion.md)

## 실행

Node.js 24 이상 권장.

```sh
npm ci
npm run dev
npm run build
npm test
npm run storybook
npm run build-storybook
```

Playwright는 기본 `/usr/bin/chromium`을 사용합니다. 다른 Chromium 경로는 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`로 지정하세요. 테스트는 빌드된 카탈로그를 검사하므로 `npm run build`를 먼저 실행합니다.

## 구현과 복사 자료

`src/mobile/MobileShell.tsx`는 카탈로그에서 분리된 재사용 가능한 React 셸입니다. `appTitle`, `content`, `screen/onNavigate`, `searchProvider`, `supportProvider`, `storageKey`를 받습니다. 화면별 링크는 해시 경로를 사용해 GitHub Pages에서 직접 열기·새로고침이 가능합니다.

`scripts/export.mjs`가 현재 소스와 원본 SVG, 의존성, 실행 안내를 묶어 `public/implementation/`의 JSON과 ZIP을 생성합니다. 코드 복사와 AI 명세는 같은 소스를 사용합니다. 코드 변경 후 `npm run build`를 실행하면 복사 자료도 갱신됩니다. 생성된 JSON/ZIP과 Flutter Web 실행 파일도 저장소에 포함합니다.

Flutter는 `examples/flutter/`의 재사용 위젯 패키지입니다. 기존 칸지결·flutter-shared의 ChangeNotifier·Navigator·컨트롤러를 주입하며, 별도 광고·결제 SDK를 도입하지 않습니다. 코드·실행 예제·테스트·실제 앱 연결 안내가 ZIP에 포함됩니다. 정확한 검증 범위는 `examples/flutter/VERIFICATION.md`를 확인하세요.

미리보기 기술에서 Flutter를 선택하면 패키지의 실제 Flutter Web 빌드가 실행됩니다. Flutter 소스를 바꾸면 `FLUTTER_BIN=/path/to/flutter scripts/build-flutter.sh`로 검증·빌드를 갱신한 뒤 `npm run build`를 실행합니다. SDK는 `.fvmrc`의 3.47.8을 사용하고 lockfile을 유지합니다.

## 디자인 기준과 확장 범위

시안의 390×844, 헤더 56px, 아이콘 24px, 터치 영역 48px, 드로어 288px를 따릅니다. 원본 Material SVG 18개는 Figma 연결 도구로 기존 컴포넌트를 직접 내보냈으며 `public/assets/icons/manifest.json`에 노드와 크기를 기록했습니다. Noto Sans KR은 React 데모에 자체 호스팅됩니다.

- `src/kit/tokens.css`의 WSDS 색 블록은 design-system의 `scripts/export_platform.py`가 쓴다.
- 라이트 화면은 제공된 Figma 기준. 다크 테마와 검색 결과·오류·대화상자는 동작을 위한 확장 구현입니다.
- 카탈로그의 24px 상하 안전 영역·제스처 인디케이터는 시안 비교용. 실제 앱은 시스템 SafeArea를 사용합니다.
- 검색은 愛·山·人 샘플이며, 결제·광고·복원은 모의 서비스입니다. 실서비스는 provider로 교체합니다.
- 언어·테마만 브라우저에 저장합니다. 저장소가 손상되거나 비활성화되어도 기본값으로 실행합니다.
- 앱 정보의 출처·라이선스·개인정보 화면은 이 데모의 내용을 설명합니다. 실제 제품 정책을 대신하지 않습니다.
- `src/mobile/tokens.json`은 디자인 값의 교환용 명세입니다. React는 의미별 CSS 변수를, Flutter는 ThemeData를 사용합니다.

## 모바일 앱 셸 화면 추가

1. `src/catalog.ts`에 이름, Figma 노드, 설명, 동작 규칙을 등록합니다.
2. 재사용 코드와 `*.stories.tsx`에 상태별 예제를 추가합니다.
3. `src/spec.ts`에 상호작용·상태·완료 조건을 기록합니다.
4. 필요하면 export 스크립트의 제공 파일을 확장합니다.
5. 관련 동작을 검증하고 빌드 후 main에 반영합니다.

## 검사

의존성과 Playwright 브라우저를 준비한 뒤 `npm run typecheck`로 타입을 검사하고 `npm test`로 브라우저 테스트를 실행한다. [테스트 목록](tests/)과 [실행 설정](playwright.config.ts)은 함께 확인한다.

## GitHub Pages

flutter-shared의 공유 위젯 갤러리(`packages/whitesheep_mobile_components/example`)는 `/flutter-gallery/`에 Flutter Web으로 공개합니다. flutter-shared를 옆에 체크아웃하고 `FLUTTER_BIN=/path/to/flutter scripts/build-flutter-gallery.sh`로 분석·테스트·빌드한 뒤 `npm run build`를 실행합니다.

godot-shared의 위젯 갤러리(`tools/gallery.gd`)는 `/godot-gallery/`에 스레드 없는 Godot Web 빌드로 공개합니다. Godot 4.7.2와 웹 내보내기 템플릿을 준비하고 `GODOT_BIN=/path/to/godot python3 scripts/build-godot-gallery.py`로 내보낸 뒤 `npm run build`를 실행합니다.

현재 Pages 설정은 **main / (root)**입니다. `src/index.html`이 Vite 원본이고 루트의 `index.html`, `assets/`, `implementation/`, `flutter-demo/`는 배포용 생성물입니다. `npm run build` 후 `node scripts/publish-root.mjs`로 갱신합니다. 원본 SVG는 `public/assets/icons/`에서 관리합니다.

`.github/workflows/pages.yml`은 main의 소스 변경 시 빌드·타입 검사·브라우저 테스트를 실행합니다. 브랜치 배포 모드에서는 생성물을 main 루트에 반영하고 Pages 빌드를 요청합니다. 나중에 설정을 GitHub Actions로 전환하면 같은 워크플로가 공식 Pages 아티팩트 배포를 사용합니다. 생성물만 바뀐 커밋은 자체 워크플로를 다시 실행하지 않습니다.

제삼자 라이선스 전문은 `public/THIRD_PARTY_NOTICES.txt`를 확인하세요.

카탈로그의 글꼴은 컴포넌트 미리보기를 제외하고 기존 대비 3px 확대했습니다. 스크롤바는 숨기되 스크롤 동작은 유지하며 외부 디자인 링크를 제공하지 않습니다.
