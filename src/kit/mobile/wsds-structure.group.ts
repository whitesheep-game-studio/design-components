import type { KitGroup } from '../types';
import { Demo as FormFieldsDemo } from './FormFields';
import { Demo as ExpansionDemo } from './Expansion';
import { Demo as TagInputDemo } from './TagInput';
import { Demo as LoadPagerDemo } from './LoadPager';

// WSDS 0.1.7 명세(입력·탐색·표시)와 컴포넌트 선택 가이드에 맞춘 묶음.
export default {
  platform: 'mobile',
  group: '입력 · 탐색 · 표시',
  order: 19,
  items: [
    {
      id: 'form-fields',
      name: '폼 입력 · 여러 줄',
      english: 'Text field / Textarea',
      description: '라벨이 늘 위에 보이는 한 줄 입력과 글자 수가 있는 여러 줄 입력. 오류는 칸 바로 아래에 문장으로 보인다.',
      behavior: [
        '오류는 칸을 떠날 때·제출 때 검사하고 고치는 즉시 지운다.',
        '입력 종류에 맞는 키보드와 자동완성 속성을 준다.',
        '비밀번호는 보기 전환 아이콘 버튼을 둔다.',
        '글자 수 제한은 자르지 않고 넘친 만큼 알린다.',
      ],
      specs: [
        {
          value: '항상',
          label: '라벨 표시',
        },
        {
          value: 'blur',
          label: '검사 시점',
        },
        {
          value: '120',
          label: '예시 글자 한도',
        },
      ],
      a11y: ['label 연결, 오류·도움말은 aria-describedby, 오류 시 aria-invalid.', '오류는 색과 아이콘·문장을 함께 쓴다.'],
      prompt: '문의 폼: 이름·이메일(형식 오류 인라인)·비밀번호(보기 전환)·문의 내용(120자 카운터)과 보내기 버튼.',
      board: '텍스트 입력',
      source: 'mobile/FormFields.tsx',
      Demo: FormFieldsDemo,
    },
    {
      id: 'expansion',
      name: '펼침 목록',
      english: 'Accordion / Expander',
      description: '제목만 보이고 눌러서 내용을 펼친다. 접혀 있어도 현재 값을 머리에 보인다.',
      behavior: ['머리 전체가 누를 대상이다.', '한 번에 하나만 펼친다(single).', '펼침 아이콘이 돌아 상태를 보인다. 움직임 줄이기 시 즉시.'],
      specs: [
        {
          value: '1개',
          label: '동시 펼침',
        },
        {
          value: '요약 값',
          label: '접힘 상태 표시',
        },
      ],
      a11y: ['머리는 button + aria-expanded + aria-controls.', '접힌 내용은 보조기술에서도 숨김.'],
      prompt: '설정 고급 옵션: 동기화·백업 주기·고급 설정 3개 펼침 목록, 접혀도 현재 값 표시.',
      board: '아코디언',
      source: 'mobile/Expansion.tsx',
      Demo: ExpansionDemo,
    },
    {
      id: 'tag-input',
      name: '태그 입력',
      english: 'Tag / Token field',
      description: '입력한 값을 태그로 모으고 지우기 버튼·Backspace로 지운다. 아래 카드는 읽기 전용 분류 태그.',
      behavior: ['Enter·쉼표로 추가, 같은 태그는 한 번만.', '빈 입력에서 Backspace는 마지막 태그를 지운다.', '결과 거르기에는 필터 칩을 쓴다.'],
      specs: [
        {
          value: '28',
          label: '태그 높이',
        },
        {
          value: 'Enter / ,',
          label: '추가 키',
        },
      ],
      a11y: ['지우기 버튼에 "디자인 태그 지우기"처럼 이름.', '태그 묶음은 목록(ul)으로.'],
      prompt: '문서 태그 입력: 디자인·모바일·접근성 태그, Enter로 추가, × 지우기, 카드에 분류 태그와 "검토 중" 상태.',
      board: '태그',
      source: 'mobile/TagInput.tsx',
      Demo: TagInputDemo,
    },
    {
      id: 'pager',
      name: '페이지 넘김',
      english: 'Pagination',
      description: '긴 결과 목록을 쪽으로 나눠 위치를 알리고 이동한다. 전체 개수를 함께 보인다.',
      behavior: ['현재 쪽 앞뒤와 처음·끝만 보이고 나머지는 … 로 줄인다.', '쪽을 바꾸면 목록 제목으로 초점을 옮긴다.', '첫·끝 쪽에서는 이전·다음을 끈다.'],
      specs: [
        {
          value: '20',
          label: '쪽당 개수',
        },
        {
          value: '1–20 / 248',
          label: '전체 개수 표시',
        },
      ],
      a11y: ['nav aria-label="페이지", 현재 쪽 aria-current="page".', '이전·다음에 글자 이름.'],
      prompt: '검색 결과 248개를 20개씩: "41–60 / 248" 제목, 1 … 2 3 4 … 13 쪽 번호.',
      board: '페이지네이션',
      source: 'mobile/LoadPager.tsx',
      Demo: LoadPagerDemo,
    },
  ],
} satisfies KitGroup;
