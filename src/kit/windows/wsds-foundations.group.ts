import type { KitGroup } from '../types';
import { Demo as TokenKitDemo } from './TokenKit';
import { Demo as IconSetDemo } from './IconSet';

// WSDS 0.2.0 토큰 킷(docs/02-tokens/token-kit.md)과 아이콘 가이드(docs/04-patterns/iconography.md).
export default {
  platform: 'windows',
  group: '파운데이션 · 토큰과 아이콘',
  order: 0,
  items: [
    {
      id: 'token-kit',
      name: '토큰 킷',
      english: 'Token kit',
      description:
        '색 역할(표면·글자·링크·테두리·입력·상태)과 간격·글자 단계·모서리·그림자·컨트롤 높이를 한눈에 본다. 라이트/다크를 바꾸면 대비가 다시 계산된다.',
      behavior: ['색 칸마다 글자/배경 대비를 계산해 4.5:1 이상 초록, 3:1 이상 노랑으로 표시.', '모든 값은 --ws-* 변수에서 읽는다.'],
      specs: [
        { value: '18', label: '새 색 역할' },
        { value: '7단계', label: '글자 크기' },
        { value: '48', label: '터치 영역' },
      ],
      a11y: ['상태색은 연한 칸 위 같은 상태 글자 4.5:1.', '모드 전환은 aria-pressed 버튼.'],
      prompt: '새 화면 색은 --ws-* 역할 변수만: 본문 on, 링크 link(밑줄), 오류 칸 danger-container 위 on-danger-container, 간격 space-2/4, 제목 text-title.',
      board: '디자인 토큰',
      source: 'windows/TokenKit.tsx',
      Demo: TokenKitDemo,
    },
    {
      id: 'icon-set',
      name: '아이콘 세트',
      english: 'Icon set',
      description: '뜻별 9묶음 102개 Material Symbols. 크기 5단계(16·20·24·32·40)와 채움(선택 상태)을 바꿔 보고, 누르면 이름을 복사한다.',
      behavior: ['검색은 영어 이름 일부로 거른다.', '채움은 선택·켜진 상태에만 쓴다.'],
      specs: [
        { value: '102', label: '아이콘' },
        { value: '24', label: '기본 크기' },
        { value: '3:1', label: '최소 대비' },
      ],
      a11y: ['아이콘만 있는 버튼은 이름 필수, 글자가 옆에 있으면 아이콘 숨김.', '누름 영역은 아이콘 크기와 무관하게 48 이상.'],
      prompt: '하단 탐색 아이콘 24: home·search·bookmark·account_circle, 현재 탭만 채움, 각 탭에 글자 라벨.',
      board: '아이콘',
      source: 'windows/IconSet.tsx',
      Demo: IconSetDemo,
    },
  ],
} satisfies KitGroup;
