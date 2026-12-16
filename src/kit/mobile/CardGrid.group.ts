import type { KitGroup } from '../types';
import { Demo as CardGrid } from './CardGrid';
import { Demo as Carousel } from './Carousel';
import { Demo as Skeleton } from './Skeleton';
import { Demo as EmptyState } from './EmptyState';
import { Demo as SwipeAction } from './SwipeAction';
import { Demo as Badge } from './Badge';
import { Demo as Timeline } from './Timeline';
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
      description: '한자를 두 열로 비교한다.',
      behavior: ['카드를 누르면 훈음을 본다.', '다시 누르면 한자로 돌아간다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '선택 상태를 aria-pressed로 전달한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '카드 2열 그리드 컴포넌트를 만들어 주세요. 한자를 두 열로 비교한다.',
      source: 'mobile/CardGrid.tsx',
      Demo: CardGrid,
    },
    {
      id: 'carousel',
      name: '캐러셀 · 페이지 표시',
      english: 'Carousel',
      description: '좌우로 밀거나 번호를 눌러 카드를 넘긴다.',
      behavior: ['선택한 항목 하나만 강조한다.', '선택을 바꾸면 연결된 내용도 바뀐다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '선택 상태를 aria-pressed로 전달한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '캐러셀 · 페이지 표시 컴포넌트를 만들어 주세요. 한 장씩 학습 카드를 넘긴다.',
      source: 'mobile/Carousel.tsx',
      Demo: Carousel,
    },
    {
      id: 'skeleton',
      name: '스켈레톤',
      english: 'Skeleton',
      description: '불러올 영역을 미리 확보한다.',
      behavior: ['대기 중에는 내용을 숨긴다.', '완료 후 같은 자리에 표시한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '스켈레톤 컴포넌트를 만들어 주세요. 불러올 영역을 미리 확보한다.',
      source: 'mobile/Skeleton.tsx',
      Demo: Skeleton,
    },
    {
      id: 'empty-state',
      name: '빈 상태',
      english: 'Empty State',
      description: '빈 단어장의 첫 동작을 제안한다.',
      behavior: ['추가 후 항목을 표시한다.', '삭제하면 안내가 돌아온다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '빈 상태 컴포넌트를 만들어 주세요. 빈 단어장의 첫 동작을 제안한다.',
      source: 'mobile/EmptyState.tsx',
      Demo: EmptyState,
    },
    {
      id: 'swipe-action',
      name: '스와이프 액션',
      english: 'Swipe Action',
      description: '왼쪽으로 밀어 삭제 동작을 연다.',
      behavior: ['48px 이상 밀거나 더보기를 누른다.', '삭제 후 되돌릴 수 있다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '스와이프 액션 컴포넌트를 만들어 주세요. 왼쪽으로 밀어 삭제 동작을 연다.',
      source: 'mobile/SwipeAction.tsx',
      Demo: SwipeAction,
    },
    {
      id: 'badge',
      name: '배지 · 닷',
      english: 'Badge',
      description: '읽지 않은 알림 수를 표시한다.',
      behavior: ['확인하면 수를 줄인다.', '0이면 배지를 숨긴다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '배지 · 닷 컴포넌트를 만들어 주세요. 읽지 않은 알림 수를 표시한다.',
      source: 'mobile/Badge.tsx',
      Demo: Badge,
    },
    {
      id: 'timeline',
      name: '단계 표시 · 타임라인',
      english: 'Timeline',
      description: '학습 순서를 표시한다.',
      behavior: ['완료한 단계에 체크한다.', '마지막에서 다시 시작한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '단계 표시 · 타임라인 컴포넌트를 만들어 주세요. 학습 순서를 표시한다.',
      source: 'mobile/Timeline.tsx',
      Demo: Timeline,
    },
    {
      id: 'rating',
      name: '별점 · 평가 태그',
      english: 'Rating',
      description: '학습 경험을 평가한다.',
      behavior: ['별 다섯 개 중 점수를 고른다.', '이유를 별도로 선택한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '입력 목적을 레이블로 알린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '별점 · 평가 태그 컴포넌트를 만들어 주세요. 학습 경험을 평가한다.',
      source: 'mobile/Rating.tsx',
      Demo: Rating,
    },
  ],
} satisfies KitGroup;
