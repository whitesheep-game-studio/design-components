# 카탈로그 확장 — 진행 상황과 남은 일

브랜치 `expand-catalog`. 2026-12-09 에 중단한 시점의 기록이다.

목표: 사이트 콘텐츠를 채운다. 지금은 Mobile 에 앱 셸 화면 7개만 있고 Web · Windows · macOS 는 「준비 중」 자리표시다. 추가할 컴포넌트는 [design-board](https://github.com/whitesheep-game-studio/design-board) 의 킷(`assets/kit*.js`)과 사전을 기준으로 고른다.

## 지금 상태

- **사이트 화면은 아직 그대로다.** 아래 기반 코드는 `src/App.tsx` 에 연결되지 않았다. 빌드 결과물도 main 과 같다.
- `npx tsc --noEmit` 과 `npm run build` 는 통과한다. Playwright 테스트는 이 브랜치에서 돌리지 않았다(앱 코드가 그대로라 영향 없음).
- main 에는 병합하지 않았다. main 에 올리면 Pages 워크플로가 돌지만 바뀌는 화면이 없다.

## 끝난 것 — 킷 기반 (`src/kit/`)

| 파일 | 내용 |
|---|---|
| `tokens.css` | `--ws-*` 토큰(색 · 모서리 · 간격 · 움직임 · 안전 영역), 라이트/다크(`data-theme="dark"`), `.ws` 범위 바탕 정리. `src/mobile/tokens.json` 의 Figma 값에서 넓혔다 |
| `Icon.tsx` · `icons.generated.ts` | Material Symbols 아이콘. `scripts/build-icons.mjs` 가 킷 소스에 문자열로 나온 이름만 골라 만든다 |
| `a11y.ts` | `useOverlay`(초점 가두기 · Esc · 초점 복귀), `rovingKeyDown`(화살표 키 이동) |
| `types.ts` · `registry.ts` · `index.ts` | 컴포넌트 등록 형식(`KitItem` · `KitGroup`), `*/*.group.ts` 자동 수집, CSS 순서 고정 |
| `frames.tsx` · `frames.css` | 미리보기 틀: 폰 · 브라우저 · 여백 판 · Windows 창 · macOS 창 · 바탕 화면. `position:fixed` 가 틀 안에 갇힌다 |
| `sources.ts` | 컴포넌트 하나를 실행하는 데 필요한 파일 묶음(import 를 따라가고, 아이콘은 쓴 것만) |
| `mobile/base.css` · `web/base.css` · `windows/base.css` · `macos/base.css` | 플랫폼별 버튼 · 입력 칸 · 메뉴 · 목록 줄 등 바탕 모양 |
| 본보기 4종 | `mobile/BottomSheet`, `web/Accordion`, `windows/ContentDialog`, `macos/Sheet` 와 각 묶음 파일 |

그 밖에 `src/pages/ShellPage.tsx`(기존 모바일 셸 작업 화면을 `App.tsx` 에서 그대로 떼어 낸 것, 아직 쓰이지 않음), `src/pages/shared.tsx`.

본보기 4종은 화면에서 확인하지 못했다. 타입 검사만 통과한 상태다.

## 정해 둔 구조

- 주소: `#/` 홈, `#/<platform>/overview` 플랫폼 개요(갤러리), `#/<platform>/<id>` 컴포넌트. 기존 `#/mobile/<screen>`(home · menu · search …)은 그대로 둔다.
- 컴포넌트 하나 = `src/kit/<platform>/<Name>.tsx` + `<Name>.css`. tsx 는 재사용 컴포넌트와 `Demo({ thumb })` 를 내보낸다. `thumb` 은 갤러리 축소 미리보기로, 겹쳐 뜨는 것은 열린 모습으로 그린다.
- 설명 · 동작 · 규격 · 접근성 · 지시 예는 `<platform>/<묶음>.group.ts` 에 `KitGroup` 으로 적는다. 디자인 보드의 `desc` · `prompt`, `kit-vars.js`(변형), `a11y.js`(접근성)를 옮겨 다듬는다.
- 클래스 접두어: 모바일 `wm-`, 웹 `ww-`, Windows `wn-`, macOS `wx-`. 색 · 모서리 · 간격은 토큰만 쓴다.
- 겹쳐 뜨는 것은 `position:fixed` + `useOverlay`. 키 처리는 `document` 가 아니라 자기 요소에 붙인다(갤러리에 여러 개가 함께 떠도 서로 간섭하지 않게).
- 웹의 폭 대응은 `@container ws (max-width: …)` 로 쓴다(미리보기 틀 폭에 반응해야 해서).
- 컴포넌트 파일은 `../types` 를 import 하지 않는다(복사 묶음에서 빠진다).
- 아이콘 이름은 문자열 그대로 쓰고 `node scripts/build-icons.mjs` 를 다시 돌린다. Material Symbols 에 없는 이름이 있다(예: `expand_more` → `keyboard_arrow_down`).
- 데모 문구는 한 맥락으로: 모바일은 칸지결(한자 학습), 데스크톱은 「칸지결 Studio」(단어장 편집기), 웹은 스튜디오 사이트.
- 플랫폼 관례: Windows 는 주 버튼 왼쪽 · Ctrl · Alt 접근 키, macOS 는 주 버튼 오른쪽 · ⌘ · 설정 즉시 적용.

## 남은 일

1. **페이지 연결** — `App.tsx` 를 위 주소 구조로 다시 짜고 `main.tsx` 에서 `./kit` 을 불러온다. `ShellPage` 연결, 홈, 플랫폼 개요(묶음별 갤러리 + 축소 미리보기), 컴포넌트 상세(미리보기 · 사용 안내 · 코드 · AI 구현 명세 · ZIP), 사이드바(묶음 소제목 · 찾기). 모바일은 2단, 웹 · 데스크톱은 미리보기를 위에 두는 배치.
2. **명세** — `src/spec.ts` 에 킷용 명세 생성과 대상 기술 목록(React 외에는 「React 소스는 기준 구현」이라고 밝힌다).
3. **본보기 4종 화면 확인** — 바탕 모양을 먼저 확정한 뒤 나머지를 만든다.
4. **컴포넌트 채우기** — 아래 목록.
5. **토큰 페이지** — 색 · 모서리 · 간격을 눈으로 보는 쪽(선택).
6. **테스트** — `tests/catalog.spec.ts` 의 「other platforms have honest placeholders」를 새 내용 기준으로 바꾸고, 새 페이지 검사를 더한다. 로컬은 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` 에 Chrome 경로를 준다.
7. **문서** — README(스튜디오 README 규칙: `studio-management/docs/readme-standards.md`), `public/THIRD_PARTY_NOTICES.txt` 에 Material Symbols(Apache-2.0) 추가, 버전 0.2.0.
8. **게시** — main 병합. 워크플로가 빌드 · 테스트 후 루트에 반영한다.

## 추가할 컴포넌트

**모바일** (디자인 보드 `kit.js`)

- 구조: 앱 바, 하단 탭 바, 플로팅 버튼, 하단 고정 버튼
- 겹쳐 뜨는 것: 바텀시트(완료), 액션 시트, 컨펌, 토스트, 스낵바, 배너
- 고르기 · 입력: 필터 칩, 세그먼트 컨트롤, 토글 스위치, 수량 스테퍼, 텍스트 필드, 인증번호 칸, 검색창 · 최근 검색어
- 보여주기: 카드 2열 그리드, 캐러셀 · 페이지 인디케이터, 스켈레톤, 빈 상태, 스와이프 액션, 배지 · 닷, 단계 표시 · 타임라인, 별점 · 평가 태그

**웹** (`kit-web.js` · `kit-dads.js` · `kit-more.js`. 공식 배너 · 운영기관 식별자 같은 공공 전용은 뺀다)

- 페이지 구조: 헤더 · 메인 메뉴, 사이드 내비게이션, 브레드크럼, 콘텐츠 내 탐색, 탭, 푸터, 건너뛰기 링크
- 콘텐츠: 아코디언(완료), 디스클로저, 표, 구조화 목록, 태그 · 배지, 페이지네이션, 코드 블록 · 복사 버튼
- 입력: 버튼, 텍스트 입력 · 텍스트 영역, 셀렉트, 체크박스 · 라디오, 날짜 입력 · 달력, 파일 업로드, 콤보박스
- 도움 · 피드백: 툴팁, 모달, 스피너 · 진행 표시, 알림 배너, 코치마크, 도움 패널

**Windows** (디자인 보드 사전의 데스크톱 항목 + Windows 관례. 보드에 Windows 가이드는 없다)

- 제목 표시줄 · 창 컨트롤, 메뉴 막대, 명령 모음(넘침 메뉴), 탐색 창, 컨텍스트 메뉴, 대화상자(완료), 설정 카드, 트리, 상태 표시줄 · 정보 막대, 크기 조절 패널

**macOS** (디자인 보드 `platforms.md` 의 HIG 항목)

- 창 툴바, 사이드바, 메뉴 막대, 설정 창, 시트(완료), 알림 대화상자, 팝오버, 팝업 버튼, 세그먼트 컨트롤, 검사기 패널

## 주의

- 모양을 기능과 따로 본다. 기본 Material 처럼 보이면 안 되고 기존 셸의 색 · 여백을 따른다.
- 사이트 문구에 「준비 중」 같은 진행 상태 표현을 남기지 않는다.
- 스크롤바는 숨기고 Figma 링크는 두지 않는다(기존 테스트가 검사한다).
- `npm run dev` · `npm run build` 는 `public/implementation/` 을 다시 만든다. 시간대에 따라 ZIP 이 달라지므로 로컬에서 바뀐 것은 커밋하지 않는다(CI 가 만든다).
