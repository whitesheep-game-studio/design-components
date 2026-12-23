import type { KitGroup } from '../types';
import { Demo as BottomSheetDemo } from './BottomSheet';

export default {
  platform: 'mobile',
  group: '겹쳐 뜨는 것',
  order: 2,
  items: [
    {
      id: 'bottom-sheet',
      name: '바텀시트',
      english: 'Bottom Sheet',
      description: '아래에서 올라오는 판. 지금 화면의 맥락을 유지한 채 고르거나 입력하게 한다.',
      behavior: [
        '딤을 누르거나 Esc 를 누르면 닫힌다. 손잡이·제목을 끌다 놓으면 관성으로 도착할 자리가 절반 아래일 때 닫힌다.',
        '올라오는 중에도 잡아서 되돌릴 수 있고, 위로 더 끌면 저항한 뒤 돌아온다.',
        '열리면 판 안 첫 요소로 초점이 가고, 닫히면 부른 버튼으로 돌아온다.',
        '내용이 길면 판 안에서만 스크롤하고 주 버튼은 바닥에 붙어 있다.',
        '높이는 화면의 85%를 넘지 않고, 홈 인디케이터만큼 아래를 비운다.',
      ],
      specs: [
        { value: '28', label: '윗모서리' },
        { value: '36×4', label: '손잡이' },
        { value: '85%', label: '최대 높이' },
        { value: '350ms', label: '스프링 응답' },
      ],
      a11y: [
        'role="dialog" 와 aria-modal, 제목을 aria-labelledby 로 잇는다.',
        'Tab 초점은 판 안에서만 돈다.',
        '손잡이는 「닫기」 이름을 가진 버튼이라 끌 수 없는 환경에서도 닫을 수 있다.',
      ],
      variants: ['모달형', '비모달형', '높이 단계', '끌기 손잡이', '내용 맞춤', '쓸어 닫기'],
      prompt: '「학습 범위」 바텀시트: 하프 높이, 위 손잡이(그래버), 딤 배경, 아래로 끌거나 딤을 누르면 닫힘. 열림은 넘침 없는 스프링(응답 350ms), 움직이는 중에도 잡을 수 있게. 바닥에 「적용」 주 버튼 고정.',
      board: '바텀시트',
      source: 'mobile/BottomSheet.tsx',
      Demo: BottomSheetDemo,
    },
  ],
} satisfies KitGroup;
