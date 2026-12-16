import type { KitGroup } from '../types';
import { Demo as Header } from './Header';
import { Demo as SideNav } from './SideNav';
import { Demo as Breadcrumb } from './Breadcrumb';
import { Demo as Contents } from './Contents';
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
      a11y: [
        '선택 상태를 aria-pressed로 전달한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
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
      a11y: [
        '선택 상태를 aria-pressed로 전달한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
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
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '브레드크럼 컴포넌트를 만들어 주세요. 상위 페이지로 돌아간다.',
      source: 'web/Breadcrumb.tsx',
      Demo: Breadcrumb,
    },
    {
      id: 'contents',
      name: '콘텐츠 내 탐색',
      english: 'Contents',
      description: '목차로 본문 위치를 찾는다.',
      behavior: ['선택한 제목으로 스크롤한다.', '선택한 제목에 초점을 둔다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '콘텐츠 내 탐색 컴포넌트를 만들어 주세요. 목차로 본문 위치를 찾는다.',
      source: 'web/Contents.tsx',
      Demo: Contents,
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
      a11y: [
        '좌우 방향키로 탭을 바꾸고 aria-selected로 현재 탭을 표시한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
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
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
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
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '건너뛰기 링크 컴포넌트를 만들어 주세요. 메뉴를 건너뛰고 본문에 초점을 둔다.',
      source: 'web/SkipLink.tsx',
      Demo: SkipLink,
    },
  ],
} satisfies KitGroup;
