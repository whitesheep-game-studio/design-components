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
      frame: 'browser',
      height: 320,
      name: '헤더 · 메인 메뉴',
      english: 'Header',
      description: '사이트의 주요 섹션을 전환한다.',
      behavior: ['선택한 항목 하나만 강조한다.', '선택을 바꾸면 연결된 내용도 바뀐다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: ['선택 상태를 aria-pressed로 전달한다.', '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.'],
      prompt: '헤더 · 메인 메뉴 컴포넌트를 만들어 주세요. 사이트의 주요 섹션을 전환한다.',
      source: 'web/Header.tsx',
      Demo: Header,
    },
    {
      id: 'side-nav',
      name: '사이드 내비게이션',
      english: 'Side Nav',
      description: '문서 목록과 본문을 나란히 둔다.',
      behavior: ['선택한 항목 하나만 강조한다.', '선택을 바꾸면 연결된 내용도 바뀐다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: ['선택 상태를 aria-pressed로 전달한다.', '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.'],
      prompt: '사이드 내비게이션 컴포넌트를 만들어 주세요. 문서 목록과 본문을 나란히 둔다.',
      source: 'web/SideNav.tsx',
      Demo: SideNav,
    },
    {
      id: 'breadcrumb',
      name: '브레드크럼',
      english: 'Breadcrumb',
      description: '상위 페이지로 돌아간다.',
      behavior: ['현재 경로까지만 표시한다.', '처음 경로를 복원할 수 있다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: ['읽기 순서가 시각적 순서와 맞아야 한다.', '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.'],
      prompt: '브레드크럼 컴포넌트를 만들어 주세요. 상위 페이지로 돌아간다.',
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
      description: '관련 내용을 한 영역에서 전환한다.',
      behavior: ['선택한 항목 하나만 강조한다.', '선택을 바꾸면 연결된 내용도 바뀐다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: ['좌우 방향키로 탭을 바꾸고 aria-selected로 현재 탭을 표시한다.', '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.'],
      prompt: '탭 컴포넌트를 만들어 주세요. 관련 내용을 한 영역에서 전환한다.',
      source: 'web/Tabs.tsx',
      Demo: Tabs,
    },
    {
      id: 'footer',
      name: '푸터',
      english: 'Footer',
      description: '사이트 하단에 보조 링크를 모은다.',
      behavior: ['저장소 링크로 이동한다.', '약관 요약을 펼친다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: ['읽기 순서가 시각적 순서와 맞아야 한다.', '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.'],
      prompt: '푸터 컴포넌트를 만들어 주세요. 사이트 하단에 보조 링크를 모은다.',
      source: 'web/Footer.tsx',
      Demo: Footer,
    },
    {
      id: 'skip-link',
      name: '건너뛰기 링크',
      english: 'Skip Link',
      description: '메뉴를 건너뛰고 본문에 초점을 둔다.',
      behavior: ['키보드로 첫 버튼에 접근한다.', '이동 후 다음 본문 요소로 이어진다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: ['읽기 순서가 시각적 순서와 맞아야 한다.', '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.'],
      prompt: '건너뛰기 링크 컴포넌트를 만들어 주세요. 메뉴를 건너뛰고 본문에 초점을 둔다.',
      source: 'web/SkipLink.tsx',
      Demo: SkipLink,
    },
  ],
} satisfies KitGroup;
