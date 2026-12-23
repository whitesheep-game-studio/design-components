import type { KitGroup } from '../types';
import { Demo as FilterChips } from './FilterChips';
import { Demo as SegmentedControl } from './SegmentedControl';
import { Demo as ToggleSwitch } from './ToggleSwitch';
import { Demo as Stepper } from './Stepper';
import { Demo as TextField } from './TextField';
import { Demo as Otp } from './Otp';
import { Demo as RecentSearch } from './RecentSearch';
export default {
  platform: 'mobile',
  group: '고르기 · 입력',
  order: 3,
  items: [
    {
      id: 'filter-chips',
      name: '필터 칩',
      english: 'Filter Chips',
      description: '결과 목록을 여러 조건으로 좁힌다. 누르면 바로 반영되고 선택한 조건은 체크와 배경으로 보인다.',
      behavior: [
        '여러 개를 동시에 켤 수 있다.',
        '결과 개수 변화를 알린다.',
        '하나라도 켜져 있으면 모두 지우기를 보인다.',
        '결과가 없으면 조건을 줄이라고 안내한다.',
      ],
      specs: [
        { value: '32~40', label: '칩 높이' },
        { value: '2~7', label: '칩 수' },
      ],
      a11y: ['각 칩은 aria-pressed 토글 버튼.', '색만으로 선택을 구분하지 않는다(체크 표시).'],
      prompt: '상품 목록 위 필터 칩: 무료 배송·오늘 도착·할인 중, 다중 선택, 결과 개수와 모두 지우기.',
      board: '필터 칩',
      source: 'mobile/FilterChips.tsx',
      Demo: FilterChips,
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
      source: 'mobile/SegmentedControl.tsx',
      Demo: SegmentedControl,
    },
    {
      id: 'toggle-switch',
      name: '토글 스위치',
      english: 'Toggle Switch',
      description: '설정 하나를 저장 버튼 없이 즉시 켜고 끈다.',
      behavior: ['누르면 바로 적용된다.', '적용에 시간이 걸리면 썸이 깜빡이고 입력을 잠근다.', '관리자가 고정한 설정은 비활성과 이유를 함께 보인다.'],
      specs: [
        {
          value: '48',
          label: '기본 높이',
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
      source: 'mobile/ToggleSwitch.tsx',
      Demo: ToggleSwitch,
    },
    {
      id: 'stepper',
      name: '수량 스테퍼',
      english: 'Stepper',
      description: '− 값 + 와 직접 입력. 범위를 벗어나면 떠날 때 알리고, 끝값에서 버튼을 끈다.',
      behavior: ['버튼은 5분, 화살표 키 1분, Page Up·Down 10분.', '범위 밖 값은 조용히 바꾸지 않고 오류로 알린다.', '단위는 칸 밖에.'],
      specs: [
        {
          value: '5~60',
          label: '범위',
        },
        {
          value: '5',
          label: '버튼 단계',
        },
      ],
      a11y: ['inputmode numeric과 라벨.', '버튼 이름 "집중 시간 줄이기".'],
      prompt: '집중 시간 숫자 입력: − 25 분 +, 5~60분, 범위 오류 문장.',
      board: '숫자 입력',
      source: 'mobile/Stepper.tsx',
      Demo: Stepper,
    },
    {
      id: 'text-field',
      name: '텍스트 필드',
      english: 'Text Field',
      description: '짧은 글 한 줄을 받는 칸. 쓰는 중·오류·읽기 전용·끔 상태를 함께 보인다.',
      behavior: ['이름표는 글을 써도 사라지지 않는다.', '"기초 한자"를 쓰면 이미 있는 이름이라는 오류가 나온다.', '20자를 넘으면 자르지 않고 줄일 글자 수를 알린다.'],
      specs: [{ value: '56', label: '칸 높이' }, { value: '20', label: '글자 한도' }, { value: '48', label: '지우기 영역' }],
      a11y: ['오류는 aria-invalid와 aria-describedby로 잇는다.', '읽기 전용 칸은 초점을 받아 복사할 수 있다.'],
      variants: ['기본', '오류', '읽기 전용', '끔'],
      prompt: '단어장 이름 칸: 지우기 버튼, 글자 수 6/20, 같은 이름 오류 문장, 읽기 전용 번호 칸.',
      source: 'mobile/TextField.tsx',
      Demo: TextField,
    },
    {
      id: 'otp',
      name: '인증번호 칸',
      english: 'Otp',
      description: '실제 입력은 한 칸이고 6칸 모양으로 나눠 그린다. 다 채우면 자동 확인, 틀리면 비우고 다시.',
      behavior: ['붙여넣기·문자 자동 채우기가 된다.', '마지막 자리에서 자동 확인.', '다시 보내기는 30초 뒤 활성.'],
      specs: [
        {
          value: '6',
          label: '자리',
        },
        {
          value: '30초',
          label: '재전송 대기',
        },
      ],
      a11y: ['input 하나, autocomplete=one-time-code.', '칸 모양은 보조기술에서 숨김.'],
      prompt: '휴대폰 인증 6자리: 보낸 번호 일부와 바꾸기, 칸 모양 입력, 틀리면 오류 문장, 30초 후 다시 보내기.',
      board: '인증번호',
      source: 'mobile/Otp.tsx',
      Demo: Otp,
    },
    {
      id: 'recent-search',
      name: '검색창 · 최근 검색어',
      english: 'Recent Search',
      description: '찾기 칸을 열었을 때 전에 찾은 말을 먼저 보여 다시 쓰지 않게 한다.',
      behavior: ['새로 찾은 말이 맨 위로 오고 다섯 개까지 남긴다.', '같은 말은 한 번만 남는다.', '하나씩 지우거나 모두 지울 수 있다.'],
      specs: [{ value: '5', label: '남기는 수' }, { value: '56', label: '줄 높이' }, { value: '48', label: '지우기 영역' }],
      a11y: ['form에 role="search"를 준다.', '지우기 버튼 이름에 지울 말을 넣고, 지운 뒤 초점을 찾기 칸으로 옮긴다.'],
      prompt: '검색 화면: 찾기 칸, 최근에 찾은 말 3개와 개별 지우기, 모두 지우기.',
      source: 'mobile/RecentSearch.tsx',
      Demo: RecentSearch,
    },
  ],
} satisfies KitGroup;
