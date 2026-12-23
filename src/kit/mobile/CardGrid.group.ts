import type { KitGroup } from '../types';
import { Demo as CardGrid } from './CardGrid';
import { Demo as Carousel } from './Carousel';
import { Demo as Skeleton } from './Skeleton';
import { Demo as EmptyState } from './EmptyState';
import { Demo as SwipeAction } from './SwipeAction';
import { Demo as Badge } from './Badge';
import { Demo as Rating } from './Rating';
export default {
  platform: 'mobile',
  group: '보여주기',
  order: 4,
  items: [
    {
      id: 'card-grid',
      name: '카드 2열 그리드',
      english: 'Card Grid',
      description: '그림이나 큰 글자를 두 칸으로 놓고 견준다. 누르면 그 자리에서 뜻이 나온다.',
      behavior: ['카드 크기는 뜻이 나와도 바뀌지 않는다.', '여러 장을 함께 펼쳐 둘 수 있다.', '글이 길면 그리드 대신 목록을 쓴다.'],
      specs: [{ value: '2', label: '칸 수' }, { value: '12', label: '간격' }, { value: '148', label: '카드 최소 높이' }],
      a11y: ['카드는 aria-pressed 버튼이고, 펼치면 뜻까지 이름에 들어간다.', 'ul로 묶어 몇 장인지 알 수 있게 한다.'],
      prompt: '8급 한자 카드 2열 그리드: 큰 글자, 누르면 "내 천"과 설명으로 바뀜.',
      source: 'mobile/CardGrid.tsx',
      Demo: CardGrid,
    },
    {
      id: 'carousel',
      name: '캐러셀 · 페이지 표시',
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
      source: 'mobile/Carousel.tsx',
      Demo: Carousel,
    },
    {
      id: 'skeleton',
      name: '스켈레톤',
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
      source: 'mobile/Skeleton.tsx',
      Demo: Skeleton,
    },
    {
      id: 'empty-state',
      name: '빈 상태',
      english: 'Empty State',
      description: '보여줄 내용이 없을 때 이유와 다음 동작 하나를 안내한다.',
      behavior: ['처음 사용·결과 없음·모두 처리·오류마다 문구가 다르다.', '주 동작 버튼은 하나만 둔다.', '오류는 다시 시도를 준다.'],
      specs: [
        {
          value: '48',
          label: '기본 높이',
        },
        {
          value: '1',
          label: '주 동작',
        },
      ],
      a11y: ['제목은 실제 제목 요소로 둔다.', '아이콘은 장식으로 숨긴다.'],
      variants: ['처음 사용', '결과 없음', '모두 처리', '오류'],
      prompt: '프로젝트 빈 상태: 아이콘, 제목 "아직 프로젝트가 없어요", 한 줄 설명, 주 버튼 1개.',
      board: '빈 상태',
      source: 'mobile/EmptyState.tsx',
      Demo: EmptyState,
    },
    {
      id: 'swipe-action',
      name: '스와이프 액션',
      english: 'Swipe Action',
      description: '목록 줄을 왼쪽으로 밀어 그 줄의 할 일을 연다. 같은 일을 하는 버튼을 늘 함께 둔다.',
      behavior: ['48px 넘게 밀면 열리고 반대로 밀면 닫힌다.', '한 번에 한 줄만 열린다.', '지우면 바로 되돌리기를 준다.'],
      specs: [{ value: '64', label: '줄 높이' }, { value: '80', label: '삭제 버튼 너비' }, { value: '48px', label: '여는 거리' }],
      a11y: ['밀지 못해도 더 보기 버튼으로 같은 일을 할 수 있다.', '지운 뒤 초점은 목록 제목으로 가고 결과를 읽어 준다.'],
      prompt: '저장한 한자 목록: 왼쪽으로 밀면 빨간 삭제, 지우면 아래에 되돌리기.',
      source: 'mobile/SwipeAction.tsx',
      Demo: SwipeAction,
    },
    {
      id: 'badge',
      name: '배지 · 닷',
      english: 'Badge',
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
      source: 'mobile/Badge.tsx',
      Demo: Badge,
    },
    {
      id: 'rating',
      name: '별점 · 평가 태그',
      english: 'Rating',
      description: '평균 평점(반 별·숫자·리뷰 수)과 별 5개 입력. 고르면 뜻을 글자로 보인다.',
      behavior: ['별 하나가 누를 대상(48).', '같은 별을 다시 눌러도 지우지 않는다(지우기 버튼 따로).', '표시형은 숫자와 개수를 함께.'],
      specs: [
        {
          value: '5',
          label: '별 개수',
        },
        {
          value: '48',
          label: '입력 별 크기',
        },
      ],
      a11y: ['입력형은 radio 그룹("별 4개").', '표시형은 "5점 만점에 4.5점, 리뷰 128개".'],
      prompt: '학습 평가: 평균 4.5(반 별)·리뷰 128, 아래 별 5개 입력과 "좋아요" 문구.',
      board: '별점',
      source: 'mobile/Rating.tsx',
      Demo: Rating,
    },
  ],
} satisfies KitGroup;
