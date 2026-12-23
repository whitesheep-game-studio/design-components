import type { KitGroup } from '../types';
import { Demo as Header } from './Header';
import { Demo as SideNav } from './SideNav';
import { Demo as Breadcrumb } from './Breadcrumb';
import { Demo as TableOfContentsDemo } from './TableOfContents';
import { Demo as Tabs } from './Tabs';
import { Demo as Footer } from './Footer';
import { Demo as SkipLink } from './SkipLink';
export default {
  platform: 'web',
  group: '페이지 구조',
  order: 1,
  items: [
    {
      id: 'header',
      frame: 'browser', height: 320,
      name: '헤더 · 메인 메뉴',
      english: 'Header',
      description: '로고, 메뉴 3~5개, 주 동작 하나를 담은 사이트 머리글. 좁으면 메뉴를 버튼 하나로 접는다.',
      behavior: ['지금 있는 메뉴를 굵기와 아래 선으로 보인다.', '폭이 520px 이하면 메뉴 버튼으로 접고, 고르면 닫힌다.', 'Esc로 닫으면 초점이 메뉴 버튼으로 돌아간다.'],
      specs: [{ value: '64', label: '높이' }, { value: '44', label: '메뉴 높이' }, { value: '520px', label: '접히는 폭' }],
      a11y: ['header와 nav를 쓰고 메뉴에 이름을 준다.', '지금 페이지는 aria-current="page", 메뉴 버튼은 aria-expanded.'],
      prompt: '사이트 헤더: 로고, 게임·소식·도움말, 오른쪽 "앱 받기" 버튼, 좁으면 메뉴 버튼으로 접힘.',
      source: 'web/Header.tsx',
      Demo: Header,
    },
    {
      id: 'side-nav',
      name: '사이드 내비게이션',
      english: 'Side Nav',
      description: '문서처럼 갈래가 있는 페이지를 왼쪽에 늘 보여 준다. 고르면 오른쪽 본문이 바뀐다.',
      behavior: ['갈래 이름은 작게, 페이지 이름은 한 줄로 쓴다.', '지금 페이지를 배경과 굵기로 함께 보인다.', '위아래 화살표로도 옮겨 다닌다.'],
      specs: [{ value: '208', label: '메뉴 너비' }, { value: '40', label: '줄 높이' }],
      a11y: ['nav에 이름을 주고 지금 페이지에 aria-current="page".', '갈래는 제목 요소로 나눈다.'],
      prompt: '문서 사이드 메뉴: 시작하기(설치·첫 화면)와 만들기(버튼·입력) 두 갈래, 고르면 본문 바뀜.',
      source: 'web/SideNav.tsx',
      Demo: SideNav,
    },
    {
      id: 'breadcrumb',
      name: '브레드크럼',
      english: 'Breadcrumb',
      description: '깊은 폴더에서 현재 위치와 상위 단계로 가는 길을 한 줄로 보인다. 길면 가운데를 … 로 접는다.',
      behavior: ['3단계 이상에서만 보인다.', '5단계가 넘으면 처음과 마지막 두 단계만 남기고 … 를 누르면 펼친다.', '현재 위치는 누를 수 없다.'],
      specs: [
        {
          value: '3+',
          label: '표시 단계',
        },
        {
          value: '…',
          label: '가운데 접기',
        },
      ],
      a11y: ['nav aria-label="현재 위치"와 순서 목록.', '현재 항목 aria-current="page", 구분 아이콘은 숨김.'],
      prompt: '드라이브 경로: 내 드라이브 › … › 화면 시안 › 설정 화면, … 누르면 전체 경로 펼침.',
      board: '브레드크럼',
      source: 'web/Breadcrumb.tsx',
      Demo: Breadcrumb,
    },
    {
      id: 'table-of-contents',
      name: '목차',
      english: 'Table of contents',
      description:
        '긴 화면 안 제목·카드로 바로 이동하고 지금 위치를 보인다. 모든 플랫폼이 같은 목차를 쓰고, 넓은 화면은 본문 옆 side, 좁은 화면은 오른쪽 아래 버튼으로 여는 sheet다.',
      behavior: [
        '누르면 그 제목으로 스크롤하고 초점을 제목으로 옮긴다.',
        '스크롤 위치의 제목을 현재 항목으로 강조하고, 목차 상자 안에서만 따라 스크롤한다.',
        '항목이 12개 이상이면 sheet에 검색 칸을 둔다.',
        '2단계 제목까지만 넣는다.',
      ],
      specs: [
        { value: '840', label: 'side ↔ sheet 경계' },
        { value: '40', label: '항목 높이' },
        { value: '56', label: '열기 버튼 높이' },
      ],
      a11y: [
        'nav "목차" + 현재 항목 aria-current="location".',
        'sheet는 모달: 열면 검색 칸에 초점, Esc로 닫고 열기 버튼으로 초점 복귀.',
        '현재 위치는 색과 왼쪽 막대·굵기로 함께 보인다.',
      ],
      prompt: '긴 안내 화면에 목차: 넓으면 본문 오른쪽 side(현재 제목 강조), 좁으면 오른쪽 아래 "목차" 버튼 → 검색 가능한 아래 시트, 누르면 그 제목으로 이동.',
      board: '목차',
      source: 'web/TableOfContents.tsx',
      Demo: TableOfContentsDemo,
    },
    {
      id: 'tabs',
      name: '탭',
      english: 'Tabs',
      description: '같은 대상의 관점 2~6개를 화면 이동 없이 전환한다.',
      behavior: ['선택한 탭은 아래 선으로 표시한다.', '좌우 화살표로 이동하며 바로 전환한다.', '탭 전환은 뒤로 가기 기록을 쌓지 않는다.'],
      specs: [
        {
          value: '40',
          label: '컨트롤 높이',
        },
        {
          value: '3',
          label: '선택 선',
        },
      ],
      a11y: ['role="tablist"/"tab"/"tabpanel", aria-selected.', '선택한 탭만 Tab 순서에 들어간다.'],
      variants: ['고정', '스크롤'],
      prompt: '상품 상세 탭: 정보·리뷰·문의·교환 4개, 선택은 밑줄, 화살표로 전환, tablist 패턴.',
      board: '탭',
      source: 'web/Tabs.tsx',
      Demo: Tabs,
    },
    {
      id: 'footer',
      name: '푸터',
      english: 'Footer',
      description: '페이지를 다 읽은 사람이 갈 곳과 꼭 있어야 하는 안내를 맨 아래에 모은다.',
      behavior: ['링크를 갈래 세 개로 나눈다. 좁으면 두 칸으로 준다.', '약관과 개인정보 처리방침은 맨 아래 줄에 따로 둔다.', '개인정보 처리방침은 굵게 보인다.'],
      specs: [{ value: '3', label: '링크 갈래' }, { value: '32', label: '링크 높이' }, { value: '420px', label: '두 칸으로 바뀌는 폭' }],
      a11y: ['footer 요소를 쓰고 갈래마다 제목을 둔다.', '링크 이름만 읽어도 갈 곳을 알 수 있게 쓴다.'],
      prompt: '푸터: 서비스·도움·회사 링크 세 갈래, 아래 줄에 저작권·이용약관·개인정보 처리방침(굵게).',
      source: 'web/Footer.tsx',
      Demo: Footer,
    },
    {
      id: 'skip-link',
      name: '건너뛰기 링크',
      english: 'Skip Link',
      description: '키보드로 들어온 사람이 되풀이되는 메뉴를 건너뛰고 본문으로 바로 간다.',
      behavior: ['평소에는 숨어 있다가 초점을 받으면 왼쪽 위에 나온다.', '누르면 본문에 초점이 가고, 다음 Tab은 본문 안에서 이어진다.', '페이지에서 가장 먼저 초점을 받는다.'],
      specs: [{ value: '첫 번째', label: '초점 순서' }, { value: '44', label: '높이' }],
      a11y: ['display:none으로 숨기지 않는다. 숨기면 초점을 받지 못한다.', '본문에 tabindex="-1"을 주어 초점을 받게 한다.'],
      prompt: '건너뛰기 링크: 첫 Tab에 왼쪽 위에 나타나고 Enter를 누르면 본문으로 초점 이동.',
      source: 'web/SkipLink.tsx',
      Demo: SkipLink,
    },
  ],
} satisfies KitGroup;
