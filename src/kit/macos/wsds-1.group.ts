import type { KitGroup } from '../types';
import { Demo as SwitchDemo } from './Switch';
import { Demo as CheckRadioDemo } from './CheckRadio';
import { Demo as SliderDemo } from './Slider';
import { Demo as DatePickerDemo } from './DatePicker';

// WSDS 0.1.3 컴포넌트 명세와 컴포넌트 선택 가이드(design-system docs/04-patterns/component-selection.md)에 맞춘 묶음.
export default {
  platform: 'macos',
  group: '선택 · 입력',
  order: 11,
  items: [
    {
      id: 'switch',
      name: '스위치',
      english: 'Switch',
      description: '설정 하나를 저장 버튼 없이 즉시 켜고 끈다.',
      behavior: ['누르면 바로 적용된다.', '적용에 시간이 걸리면 썸이 깜빡이고 입력을 잠근다.', '관리자가 고정한 설정은 비활성과 이유를 함께 보인다.'],
      specs: [
        {
          value: '28',
          label: '컨트롤 높이',
        },
        {
          value: '52×32',
          label: '트랙',
        },
      ],
      a11y: ['role="switch"와 aria-checked.', '레이블은 상태가 아닌 설정 이름이다.', 'Space로 전환한다.'],
      variants: ['기본', '설명 포함', '비활성'],
      prompt: '알림 설정을 스위치로: 설정 이름+설명 왼쪽, 스위치 오른쪽, 즉시 적용, role=switch.',
      board: '스위치',
      source: 'macos/Switch.tsx',
      Demo: SwitchDemo,
    },
    {
      id: 'checkbox-radio',
      name: '체크박스 · 라디오',
      english: 'Checkbox · Radio',
      description: '고른 뒤 제출할 때 반영하는 여러 개 선택(체크박스)과 하나 선택(라디오).',
      behavior: ['2~7개는 모두 펼쳐 보인다.', '모두 선택은 일부만 골랐을 때 중간 상태를 보인다.', '필수 동의를 빠뜨리면 제출 시 오류 문구를 보인다.'],
      specs: [
        {
          value: '28',
          label: '컨트롤 높이',
        },
        {
          value: '18',
          label: '상자',
        },
      ],
      a11y: ['fieldset과 legend로 묶는다.', '라디오 묶음은 화살표로 이동한다.', '오류는 aria-invalid와 aria-describedby로 잇는다.'],
      variants: ['체크박스', '중간 상태', '라디오', '오류'],
      prompt: '배송 옵션 폼: 추가 재료 체크박스(모두 선택 포함), 배송 방법 라디오, 필수 동의 체크박스, fieldset/legend.',
      board: '체크박스 · 라디오',
      source: 'macos/CheckRadio.tsx',
      Demo: CheckRadioDemo,
    },
    {
      id: 'slider',
      name: '슬라이더',
      english: 'Slider',
      description: '범위 안의 값을 끌어서 대략적으로 고른다. 정확한 값은 옆 숫자 입력으로 맞춘다.',
      behavior: ['끄는 동안 현재 값을 바로 보인다.', '범위 슬라이더는 최솟값이 최댓값을 넘지 않는다.', '숫자 입력과 값을 서로 맞춘다.'],
      specs: [
        {
          value: '28',
          label: '컨트롤 높이',
        },
        {
          value: '120',
          label: '최소 폭',
        },
      ],
      a11y: ['네이티브 range 입력과 aria-valuetext(단위 포함).', '화살표·PageUp/Down·Home/End로 조정한다.'],
      variants: ['연속', '범위'],
      prompt: '음량 슬라이더(0~100, 현재 값 표시)와 가격 범위 슬라이더(두 썸+숫자 입력 2개).',
      board: '슬라이더',
      source: 'macos/Slider.tsx',
      Demo: SliderDemo,
    },
    {
      id: 'date-picker',
      name: '날짜 선택',
      english: 'Date Picker',
      description: '직접 입력과 달력 선택을 함께 제공한다. 고를 수 없는 날짜는 비활성화한다.',
      behavior: [
        '입력 형식이 틀리거나 범위 밖이면 이유를 보인다.',
        '달력은 화살표(일·주), PageUp/Down(달), Home/End(주 처음·끝)로 이동한다.',
        '고르면 닫히고 입력 칸에 값을 넣는다.',
      ],
      specs: [
        {
          value: '28',
          label: '컨트롤 높이',
        },
        {
          value: '7×6',
          label: '달력 칸',
        },
      ],
      a11y: ['달력은 role="dialog" 안의 grid.', '날짜 버튼은 연·월·일 전체와 오늘 여부를 읽어 준다.'],
      variants: ['팝오버', '바텀 시트'],
      prompt: '예약일 선택: YYYY-MM-DD 입력+달력 버튼, 오늘~3개월 뒤만 선택, 화살표 이동, 고르면 닫힘.',
      board: '날짜 선택',
      source: 'macos/DatePicker.tsx',
      Demo: DatePickerDemo,
    },
  ],
} satisfies KitGroup;
