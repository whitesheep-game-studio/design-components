import type { KitGroup } from '../types';
import { Demo as Alert } from './Alert';
import { Demo as Popover } from './Popover';
export default {
  platform: 'macos',
  group: '시트 · 알림',
  order: 3,
  items: [
    {
      id: 'alert',
      name: '알림 대화상자',
      english: 'Alert',
      description: '변경 사항을 저장할까요?',
      behavior: [
        '단어장 닫기 버튼으로 선택지를 연다.',
        '취소하면 이전 상태를 유지하고 선택하면 결과를 표시한다.',
      ],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '28px' },
      ],
      a11y: [
        'Esc로 닫고 호출한 요소로 초점을 돌린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '알림 대화상자 컴포넌트를 만들어 주세요. 변경 사항을 저장할까요?',
      source: 'macos/Alert.tsx',
      Demo: Alert,
    },
    {
      id: 'popover',
      name: '팝오버',
      english: 'Popover',
      description: '툴바 버튼 옆에 작은 설정을 화살표와 함께 띄운다(NSPopover). 한 번에 하나, 바깥·Esc로 닫으면 값을 저장한다.',
      behavior: ['한 번에 하나만. 다른 버튼을 누르면 지금 것을 닫고 새 것을 연다.', '바깥·Esc로 닫으면 저장하고 기준 버튼으로 포커스 복귀.', '경고는 팝오버로 띄우지 않는다(시트·경고).', '끌어서 떼어 내면 패널이 된다(선택).'],
      specs: [{ value: '300', label: '최대 폭' }, { value: '1', label: '동시에 열림' }],
      a11y: ['기준 버튼 aria-expanded·aria-controls.', '열면 첫 컨트롤로 포커스, 닫으면 복귀.'],
      prompt: 'macOS 읽기 화면 툴바의 "글꼴" 버튼 옆 팝오버: 글자 크기 3단 세그먼트, 후리가나 체크, 바깥 누르면 저장 후 닫힘.',
      board: '팝오버',
      source: 'macos/Popover.tsx',
      Demo: Popover,
    },
  ],
} satisfies KitGroup;
