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
      description: '급수별로 한자를 좁힌다.',
      behavior: ['여러 급수를 함께 고른다.', '모두 해제하면 전체를 표시한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '선택 상태를 aria-pressed로 전달한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '필터 칩 컴포넌트를 만들어 주세요. 급수별로 한자를 좁힌다.',
      source: 'mobile/FilterChips.tsx',
      Demo: FilterChips,
    },
    {
      id: 'segmented-control',
      name: '세그먼트 컨트롤',
      english: 'Segmented Control',
      description: '같은 한자의 정보를 나누어 본다.',
      behavior: ['선택한 항목 하나만 강조한다.', '선택을 바꾸면 연결된 내용도 바뀐다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '선택 상태를 aria-pressed로 전달한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '세그먼트 컨트롤 컴포넌트를 만들어 주세요. 같은 한자의 정보를 나누어 본다.',
      source: 'mobile/SegmentedControl.tsx',
      Demo: SegmentedControl,
    },
    {
      id: 'toggle-switch',
      name: '토글 스위치',
      english: 'Toggle Switch',
      description: '학습 알림을 켜고 끈다.',
      behavior: ['현재 상태를 즉시 반영한다.', '다시 누르면 복구한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '토글 스위치 컴포넌트를 만들어 주세요. 학습 알림을 켜고 끈다.',
      source: 'mobile/ToggleSwitch.tsx',
      Demo: ToggleSwitch,
    },
    {
      id: 'stepper',
      name: '수량 스테퍼',
      english: 'Stepper',
      description: '하루 학습량을 조정한다.',
      behavior: ['한 번에 한 자씩 바꾼다.', '1자와 20자에서 해당 방향을 막는다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '수량 스테퍼 컴포넌트를 만들어 주세요. 하루 학습량을 조정한다.',
      source: 'mobile/Stepper.tsx',
      Demo: Stepper,
    },
    {
      id: 'text-field',
      name: '텍스트 필드',
      english: 'Text Field',
      description: '단어장 이름을 입력한다.',
      behavior: ['20자까지만 받는다.', '남은 길이를 보여 준다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '입력 목적을 레이블로 알린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '텍스트 필드 컴포넌트를 만들어 주세요. 단어장 이름을 입력한다.',
      source: 'mobile/TextField.tsx',
      Demo: TextField,
    },
    {
      id: 'otp',
      name: '인증번호 칸',
      english: 'Otp',
      description: '여섯 자리 인증번호를 입력한다.',
      behavior: ['숫자만 남긴다.', '붙여넣기와 자동 완성을 허용한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '입력 목적을 레이블로 알린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '인증번호 칸 컴포넌트를 만들어 주세요. 여섯 자리 인증번호를 입력한다.',
      source: 'mobile/Otp.tsx',
      Demo: Otp,
    },
    {
      id: 'recent-search',
      name: '검색창 · 최근 검색어',
      english: 'Recent Search',
      description: '기존 검색어를 재사용한다.',
      behavior: ['Enter로 최근 목록에 추가한다.', '중복을 제거하고 다섯 개까지 남긴다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '입력 목적을 레이블로 알린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '검색창 · 최근 검색어 컴포넌트를 만들어 주세요. 기존 검색어를 재사용한다.',
      source: 'mobile/RecentSearch.tsx',
      Demo: RecentSearch,
    },
  ],
} satisfies KitGroup;
