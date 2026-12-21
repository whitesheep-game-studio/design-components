import type { KitGroup } from '../types';
import { Demo as TableOfContentsDemo } from './TableOfContents';
import { Demo as TextBoxDemo } from './TextBox';
import { Demo as BreadcrumbBarDemo } from './BreadcrumbBar';
import { Demo as PaginationDemo } from './Pagination';
import { Demo as ExpanderDemo } from './Expander';
import { Demo as InfoBadgeDemo } from './InfoBadge';
import { Demo as SkeletonDemo } from './Skeleton';
import { Demo as TokenizingTextBoxDemo } from './TokenizingTextBox';
import { Demo as FlipViewDemo } from './FlipView';

// WSDS 0.1.7 명세(입력·탐색·표시)와 컴포넌트 선택 가이드에 맞춘 묶음.
export default {
  platform: 'windows',
  group: '입력 · 탐색 · 표시',
  order: 19,
  items: [
    {
      id: 'text-box',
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
      source: 'windows/TextBox.tsx',
      Demo: TextBoxDemo,
    },
    {
      id: 'breadcrumb-bar',
      name: '브레드크럼',
      english: 'Breadcrumb',
      description: '깊은 폴더에서 현재 위치와 상위 단계로 가는 길을 한 줄로 보인다. 길면 가운데를 … 로 접는다.',
      behavior: ['3단계 이상에서만 보인다.', '5단계가 넘으면 처음과 마지막 두 단계만 남기고 … 를 누르면 펼친다.', '현재 위치는 누를 수 없다.'],
      specs: [
        {
          value: '3+',
          label: '표시 단계',
        },
        {
          value: '…',
          label: '가운데 접기',
        },
      ],
      a11y: ['nav aria-label="현재 위치"와 순서 목록.', '현재 항목 aria-current="page", 구분 아이콘은 숨김.'],
      prompt: '드라이브 경로: 내 드라이브 › … › 화면 시안 › 설정 화면, … 누르면 전체 경로 펼침.',
      board: '브레드크럼',
      source: 'windows/BreadcrumbBar.tsx',
      Demo: BreadcrumbBarDemo,
    },
    {
      id: 'pagination',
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
      source: 'windows/Pagination.tsx',
      Demo: PaginationDemo,
    },
    {
      id: 'expander',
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
      source: 'windows/Expander.tsx',
      Demo: ExpanderDemo,
    },
    {
      id: 'info-badge',
      name: '아이콘 버튼 · 배지',
      english: 'Icon button / Badge',
      description: '좁은 툴바의 아이콘 버튼과 새 소식 개수 배지. 즐겨찾기는 켬·끔 아이콘 버튼.',
      behavior: [
        '배지는 0이면 숨기고 99를 넘으면 99+.',
        '해당 화면을 열면(누르면) 배지가 사라진다.',
        '토글 아이콘은 채움과 색 두 가지로 상태를 보인다.',
        '데스크톱은 툴팁으로 이름을 보인다.',
      ],
      specs: [
        {
          value: '99+',
          label: '최대 표시',
        },
        {
          value: '44~48',
          label: '누를 영역',
        },
      ],
      a11y: ['아이콘 버튼마다 aria-label, 토글은 aria-pressed.', '배지 개수는 버튼 이름에 합쳐 읽힌다.'],
      prompt: '받은 편지함 툴바: 메일(5)·알림(99+)·업데이트 점 배지, 즐겨찾기 토글, 새 메일 쓰기 강조 아이콘 버튼.',
      board: '배지',
      source: 'windows/InfoBadge.tsx',
      Demo: InfoBadgeDemo,
    },
    {
      id: 'skeleton',
      name: '스켈레톤 로딩',
      english: 'Skeleton',
      description: '불러오는 동안 최종 목록과 같은 크기의 회색 자리를 먼저 보이고, 실패하면 다시 시도로 바꾼다.',
      behavior: ['최종 내용과 같은 크기로 그려 교체 때 흔들리지 않는다.', '오래 걸리면 오류와 다시 시도로 바꾼다.', '움직임 줄이기 설정에서 흐름 효과를 끈다.'],
      specs: [
        {
          value: '300ms',
          label: '이하면 생략',
        },
        {
          value: '10초',
          label: '오류 전환',
        },
      ],
      a11y: ['영역에 aria-busy, "불러오는 중"을 한 번 알림.', '회색 모양은 읽히지 않게 숨김.'],
      prompt: '팀원 목록 3줄 스켈레톤(아바타 원+두 줄 막대) → 이름·팀 표시, 느린 응답이면 다시 시도.',
      board: '스켈레톤',
      source: 'windows/Skeleton.tsx',
      Demo: SkeletonDemo,
    },
    {
      id: 'tokenizing-text-box',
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
      source: 'windows/TokenizingTextBox.tsx',
      Demo: TokenizingTextBoxDemo,
    },
    {
      id: 'flip-view',
      name: '가로 넘김 목록',
      english: 'Carousel',
      description: '같은 종류 카드를 옆으로 넘겨 본다. 다음 카드 일부가 보여 넘길 수 있음을 알린다.',
      behavior: ['자동 넘김 없음.', '이전·다음 버튼과 스와이프, 스크롤 스냅.', '처음·끝에서는 해당 버튼을 끈다.'],
      specs: [
        {
          value: '1.2~3',
          label: '한 화면 카드 수',
        },
        {
          value: '없음',
          label: '자동 넘김',
        },
      ],
      a11y: ['region aria-roledescription="carousel", 각 카드 "2 / 5".', '움직임 줄이기 시 즉시 이동.'],
      prompt: '추천 학습 가로 카드 5개: 아이콘·제목·설명, 오른쪽 위 이전·다음 버튼.',
      board: '캐러셀',
      source: 'windows/FlipView.tsx',
      Demo: FlipViewDemo,
    },
    {
      id: 'table-of-contents',
      name: '목차',
      english: 'Table of contents',
      description:
        '긴 화면 안 제목·카드로 바로 이동하고 지금 위치를 보인다. 모든 플랫폼이 같은 목차를 쓰고, 넓은 화면은 본문 옆 side, 좁은 화면은 오른쪽 아래 버튼으로 여는 sheet다.',
      behavior: [
        '누르면 그 제목으로 스크롤하고 초점을 제목으로 옮긴다.',
        '스크롤 위치의 제목을 현재 항목으로 강조하고, 목차 상자 안에서만 따라 스크롤한다.',
        '항목이 12개 이상이면 sheet에 검색 칸을 둔다.',
        '2단계 제목까지만 넣는다.',
      ],
      specs: [
        { value: '840', label: 'side ↔ sheet 경계' },
        { value: '40', label: '항목 높이' },
        { value: '56', label: '열기 버튼 높이' },
      ],
      a11y: [
        'nav "목차" + 현재 항목 aria-current="location".',
        'sheet는 모달: 열면 검색 칸에 초점, Esc로 닫고 열기 버튼으로 초점 복귀.',
        '현재 위치는 색과 왼쪽 막대·굵기로 함께 보인다.',
      ],
      prompt: '긴 안내 화면에 목차: 넓으면 본문 오른쪽 side(현재 제목 강조), 좁으면 오른쪽 아래 "목차" 버튼 → 검색 가능한 아래 시트, 누르면 그 제목으로 이동.',
      board: '목차',
      source: 'windows/TableOfContents.tsx',
      Demo: TableOfContentsDemo,
    },
  ],
} satisfies KitGroup;
