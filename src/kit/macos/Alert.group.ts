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
      description: '하던 일을 멈추고 꼭 골라야 할 때 창 가운데에 띄우는 macOS 알림.',
      behavior: ['제목은 물음 하나, 설명은 고르지 않으면 생길 일.', '주 버튼이 맨 오른쪽이고 처음 초점을 받는다.', '알리기만 할 때는 쓰지 않는다.'],
      specs: [{ value: '360', label: '최대 너비' }, { value: '28', label: '버튼 높이' }, { value: '3', label: '버튼 수' }],
      a11y: ['role="alertdialog"로 제목과 설명을 바로 읽는다.', 'Esc는 취소와 같다.'],
      prompt: '문서를 닫을 때: "바뀐 내용을 저장할까요?" 취소·저장 안 함·저장(파란 주 버튼).',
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
