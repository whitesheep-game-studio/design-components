import type { KitGroup } from '../types';
import { Demo as TopTabsDemo } from './TopTabs';
import { Demo as WizardDemo } from './Wizard';

// WSDS 0.1.3 컴포넌트 명세와 컴포넌트 선택 가이드(design-system docs/04-patterns/component-selection.md)에 맞춘 묶음.
export default {
  platform: 'mobile',
  group: '이동 · 동작',
  order: 12,
  items: [
    {
      id: 'top-tabs',
      name: '상단 탭',
      english: 'Tabs',
      description: '같은 대상의 관점 2~6개를 화면 이동 없이 전환한다.',
      behavior: ['선택한 탭은 아래 선으로 표시한다.', '좌우 화살표로 이동하며 바로 전환한다.', '탭 전환은 뒤로 가기 기록을 쌓지 않는다.'],
      specs: [
        {
          value: '48',
          label: '최소 터치 높이',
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
      source: 'mobile/TopTabs.tsx',
      Demo: TopTabsDemo,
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
          value: '48',
          label: '최소 터치 높이',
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
      source: 'mobile/Wizard.tsx',
      Demo: WizardDemo,
    },
  ],
} satisfies KitGroup;
