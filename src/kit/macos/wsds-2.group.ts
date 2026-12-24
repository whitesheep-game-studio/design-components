import type { KitGroup } from '../types';
import { Demo as SearchFieldDemo } from './SearchField';
import { Demo as MenuDemo } from './Menu';
import { Demo as TabViewDemo } from './TabView';
import { Demo as WizardDemo } from './Wizard';

// WSDS 0.1.3 컴포넌트 명세와 컴포넌트 선택 가이드(design-system docs/04-patterns/component-selection.md)에 맞춘 묶음.
export default {
  platform: 'macos',
  group: '이동 · 동작',
  order: 12,
  items: [
    {
      id: 'search-field',
      name: '검색 필드',
      english: 'Search Field',
      description: '키워드로 찾는 진입점. 제안 목록, 지우기, 결과 개수와 결과 없음 안내를 포함한다.',
      behavior: [
        '입력하면 제안을 보이고 화살표로 고른다.',
        '값이 있으면 지우기 버튼이 보인다.',
        'Esc는 제안을 닫고, 한 번 더 누르면 값을 지운다.',
        '결과가 없으면 다른 검색 방법을 안내한다.',
      ],
      specs: [
        {
          value: '28',
          label: '컨트롤 높이',
        },
        {
          value: '300ms',
          label: '제안 갱신',
        },
      ],
      a11y: ['form role="search", 입력은 combobox 패턴.', '결과 개수를 role="status"로 알린다.'],
      variants: ['기본', '제안 목록', '결과 없음'],
      prompt: '주문 검색 필드: 돋보기+입력+지우기, 입력 시 제안 listbox, 결과 개수 status, 결과 없음 안내.',
      board: '검색 필드',
      source: 'macos/SearchField.tsx',
      Demo: SearchFieldDemo,
    },
    {
      id: 'pull-down-menu',
      name: '풀다운 메뉴',
      english: 'Menu',
      description: '자주 쓰지 않는 동작 3개 이상을 버튼 뒤에 접어 둔다.',
      behavior: [
        '열면 첫 항목에 초점이 간다.',
        '위·아래 화살표로 이동하고 Enter로 실행하면 닫힌다.',
        'Esc로 닫고 버튼으로 초점이 돌아온다.',
        '삭제 같은 위험한 동작은 맨 아래에 구분선과 함께 둔다.',
      ],
      specs: [
        {
          value: '28',
          label: '컨트롤 높이',
        },
        {
          value: '260',
          label: '최대 폭',
        },
      ],
      a11y: ['버튼에 aria-haspopup="menu"·aria-expanded.', 'role="menu"/"menuitem", 비활성 항목은 disabled.'],
      variants: ['더보기', '단축키 표시', '위험 항목'],
      prompt: '파일 더보기 메뉴: ⋯ 버튼, 이름 바꾸기·복제·공유·삭제(빨강, 구분선), 화살표 이동, Esc 닫기.',
      board: '메뉴',
      source: 'macos/Menu.tsx',
      Demo: MenuDemo,
    },
    {
      id: 'tab-view',
      name: '탭 보기',
      english: 'Tabs',
      description: '같은 대상의 관점 2~6개를 화면 이동 없이 전환한다.',
      behavior: ['선택한 탭은 칸을 채워 표시한다.', '좌우 화살표로 이동하며 바로 전환한다.', '탭 전환은 뒤로 가기 기록을 쌓지 않는다.'],
      specs: [
        {
          value: '22',
          label: '탭 높이',
        },
        {
          value: '5',
          label: '선택 칸 모서리',
        },
      ],
      a11y: ['role="tablist"/"tab"/"tabpanel", aria-selected.', '선택한 탭만 Tab 순서에 들어간다.'],
      variants: ['고정', '스크롤'],
      prompt: '상품 상세 탭: 정보·리뷰·문의·교환 4개, 선택은 칸 채우기, 화살표로 전환, tablist 패턴.',
      board: '탭',
      source: 'macos/TabView.tsx',
      Demo: TabViewDemo,
    },
    {
      id: 'wizard',
      name: '단계 진행',
      english: 'Stepper · Wizard',
      description: '여러 단계로 나뉜 흐름에서 현재 위치와 남은 단계를 보인다. 수량 증감 스테퍼와 다르다.',
      behavior: [
        '다음으로 갈 때 현재 단계를 검증한다.',
        '완료한 단계는 눌러서 돌아가고 입력값을 유지한다.',
        '마지막 단계는 요약을 보이고 확정한다.',
        '단계가 바뀌면 새 제목으로 초점을 옮긴다.',
      ],
      specs: [
        {
          value: '28',
          label: '컨트롤 높이',
        },
        {
          value: '3~6',
          label: '단계 수',
        },
      ],
      a11y: ['단계 목록은 ol, 현재 단계 aria-current="step".', '각 단계 버튼이 번호·이름·상태를 읽어 준다.'],
      variants: ['가로', '간단 표기'],
      prompt: '가입 마법사: 계정→프로필→알림→확인 4단계, 상단 단계 표시, 이전·다음, 단계 검증, 마지막 요약.',
      board: '단계 진행',
      source: 'macos/Wizard.tsx',
      Demo: WizardDemo,
    },
  ],
} satisfies KitGroup;
