import type { KitGroup } from '../types';
import { Demo as Preferences } from './Preferences';
import { Demo as PopupButton } from './PopupButton';
import { Demo as SegmentedControl } from './SegmentedControl';
import { Demo as Inspector } from './Inspector';
export default {
  platform: 'macos',
  group: '설정 · 편집',
  order: 2,
  items: [
    {
      id: 'preferences',
      name: '설정 창',
      english: 'Preferences',
      description: 'macOS 설정 창. 위 갈래를 고르면 그 설정만 보이고, 바꾸는 즉시 적용된다.',
      behavior: ['확인·적용 버튼을 두지 않는다.', '이름은 오른쪽, 조작은 왼쪽으로 붙여 가운데에서 만난다.', '글자 크기를 바꾸면 보기가 바로 따라온다.'],
      specs: [{ value: '18~56pt', label: '글자 크기' }, { value: '24', label: '갈래 아이콘' }, { value: '12', label: '줄 간격' }],
      a11y: ['슬라이더 값을 "32포인트"로 읽는다.', '고른 갈래는 aria-pressed로 알린다.'],
      prompt: '설정 창: 일반·소리 갈래, 글자 크기 슬라이더와 굵게, 아래에 바로 바뀌는 보기.',
      source: 'macos/Preferences.tsx',
      Demo: Preferences,
    },
    {
      id: 'popup-button',
      name: '팝업 버튼',
      english: 'Popup Button',
      description: '고른 값이 버튼에 그대로 보이는 macOS 선택 버튼. 고르면 목록이 바로 바뀐다.',
      behavior: ['항목은 서로 겹치지 않는 값만 둔다.', '적용 버튼 없이 바로 바뀐다.', '할 일을 고르는 메뉴에는 풀다운 버튼을 쓴다.'],
      specs: [{ value: '28', label: '높이' }, { value: '3', label: '항목 수' }],
      a11y: ['레이블 "정렬"과 이어져 있다.', '목록 이름에 지금 정렬이 들어간다.'],
      prompt: '단어 목록 위 정렬 팝업 버튼: 가나다순·거꾸로·넣은 순서, 고르면 목록 순서가 바로 바뀜.',
      source: 'macos/PopupButton.tsx',
      Demo: PopupButton,
    },
    {
      id: 'segmented-control',
      name: '세그먼트 컨트롤',
      english: 'Segmented Control',
      description: '2~5개 보기나 기간 중 하나를 즉시 전환한다. 제출 폼은 Radio, 큰 내용 전환은 Tabs.',
      behavior: ['항상 하나가 선택된다.', '누르면 바로 바뀌고 제출 버튼이 없다.', '화살표로 이동하며 선택한다.'],
      specs: [
        { value: '2~5', label: '선택지' },
        { value: '같은 폭', label: '세그먼트' },
      ],
      a11y: ['radiogroup/radio, 선택만 Tab 순서에.', '아이콘만 쓰면 이름을 준다.'],
      prompt: '공부 시간 요약: 일/주/월 세그먼트, 선택에 따라 합계 카드가 바로 바뀜.',
      board: '세그먼트 컨트롤',
      source: 'macos/SegmentedControl.tsx',
      Demo: SegmentedControl,
    },
    {
      id: 'inspector',
      name: '검사기 패널',
      english: 'Inspector',
      description: '고른 것의 속성을 오른쪽 칸에서 바로 고친다.',
      behavior: ['고른 것이 바뀌면 내용도 따라 바뀐다.', '고치면 바로 반영되고 저장 버튼이 없다.', '도구 막대 버튼으로 여닫는다.'],
      specs: [{ value: '200', label: '패널 너비' }, { value: '28', label: '칸 높이' }],
      a11y: ['aside 이름에 고른 것을 넣는다.', '여닫는 버튼은 aria-pressed로 알린다.'],
      prompt: '검사기: 왼쪽 한자 3개 가운데 고르면 오른쪽에서 뜻과 소리를 고치고 획수를 봄.',
      source: 'macos/Inspector.tsx',
      Demo: Inspector,
    },
  ],
} satisfies KitGroup;
