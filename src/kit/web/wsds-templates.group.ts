import type { KitGroup } from '../types';
import { Demo as HomeDemo } from './HomeTemplate';
import { Demo as ListDemo } from './ListTemplate';
import { Demo as DetailDemo } from './DetailTemplate';
import { Demo as SearchDemo } from './SearchTemplate';
import { Demo as FormDemo } from './FormTemplate';
import { Demo as OnboardingDemo } from './OnboardingTemplate';
import { Demo as PurchaseDemo } from './PurchaseTemplate';
import { Demo as StatsDemo } from './StatsTemplate';

// WSDS 1.1.0 화면 템플릿(design-system docs/04-patterns/screen-templates.md).
export default {
  platform: 'web',
  group: '화면 템플릿',
  order: 1,
  items: [
    {
      id: 'template-home',
      name: '홈',
      english: 'Home template',
      description: '지금 할 일 하나를 크게 보이고 나머지는 목록으로 둔다.',
      behavior: [
        '가장 중요한 카드 하나와 주 버튼 하나만 둔다.',
        '나머지 할 일은 List item으로 낮춰 보인다.',
        '최상위 이동은 폰은 아래 막대, 넓은 화면은 왼쪽 레일.',
      ],
      specs: [
        { value: '1', label: '주 버튼 수' },
        { value: '3~5', label: '최상위 목적지' },
      ],
      a11y: ['진도는 막대와 글자로 함께 알린다.', '현재 화면은 aria-current로 알린다.'],
      prompt: '홈 화면: 이어서 학습 카드 하나(주 버튼 1개)와 다른 할 일 목록, 아래 내비게이션 막대. 로딩·빈 상태·오류 포함.',
      source: 'web/HomeTemplate.tsx',
      frame: 'browser',
      height: 620,
      Demo: HomeDemo,
    },
    {
      id: 'template-list',
      name: '목록과 필터',
      english: 'List and filter template',
      description: '조건을 칩으로 드러내고 결과 수와 초기화를 함께 보인다.',
      behavior: [
        '2~7개 조건은 Filter chips로 바로 켜고 끈다.',
        '결과가 0개면 저장한 것이 없는 상태와 조건에 맞는 것이 없는 상태를 구분한다.',
        '로딩 중에도 검색창과 칩은 그대로 둔다.',
      ],
      specs: [
        { value: '56', label: '줄 높이' },
        { value: '48', label: '칩 누름 영역' },
      ],
      a11y: ['칩은 aria-pressed로 켜짐을 알린다.', '결과 수는 바뀔 때 한 번 알린다.'],
      prompt: '단어 목록 화면: 검색창, 품사 필터 칩, 결과 수, 56 높이 목록. 조건에 맞는 결과가 없으면 조건 지우기.',
      source: 'web/ListTemplate.tsx',
      frame: 'browser',
      height: 620,
      Demo: ListDemo,
    },
    {
      id: 'template-detail',
      name: '상세 · 읽기',
      english: 'Detail template',
      description: '본문을 먼저 보이고 목차와 보조 내용은 곁에 둔다.',
      behavior: [
        '짧은 글은 탭으로 쪼개지 않고 이어서 읽게 한다.',
        '목차는 넓은 화면은 옆, 좁은 화면은 본문 위 접이식(inline).',
        '보조 내용만 Accordion으로 접는다.',
      ],
      specs: [
        { value: '640', label: '본문 최대 폭' },
        { value: '1.7', label: '행간' },
      ],
      a11y: ['목차로 이동하면 제목으로 초점을 옮긴다.', '북마크는 aria-pressed로 상태를 알린다.'],
      prompt: '단어 상세 화면: 뒤로·북마크 앱 바, 뜻·쓰임·예문 본문, 넓은 화면은 옆 목차, 비슷한 말은 접기.',
      source: 'web/DetailTemplate.tsx',
      frame: 'browser',
      height: 620,
      Demo: DetailDemo,
    },
    {
      id: 'template-search',
      name: '검색 결과',
      english: 'Search results template',
      description: '검색어를 남기고, 결과가 없을 때 다음 행동을 준다.',
      behavior: [
        '검색어는 결과 화면의 검색창에 남긴다.',
        '비어 있으면 최근 검색을 보인다.',
        '결과가 없으면 검색어를 보여 주고 고칠 방법을 준다.',
      ],
      specs: [
        { value: '48', label: '검색창 높이' },
        { value: '1', label: '다음 행동' },
      ],
      a11y: ['결과 수와 결과 없음을 상태로 알린다.', '검색창에 이름을 둔다.'],
      prompt: '검색 결과 화면: 앱 바 안 검색창, 결과 수, 품사 태그가 붙은 목록, 결과 없음 안내와 검색어 지우기.',
      source: 'web/SearchTemplate.tsx',
      frame: 'browser',
      height: 620,
      Demo: SearchDemo,
    },
    {
      id: 'template-form',
      name: '입력 폼',
      english: 'Form template',
      description: '레이블을 늘 보이고 오류는 그 칸 아래에 쓴다.',
      behavior: [
        '제출할 때 검사하고 첫 오류 칸으로 초점을 옮긴다.',
        '고치기 시작하면 그 칸의 오류를 지운다.',
        '저장 실패는 Banner로 유지하고 입력을 보존한다.',
      ],
      specs: [
        { value: '56', label: '입력 칸 높이(모바일)' },
        { value: '560', label: '폼 최대 폭' },
      ],
      a11y: ['오류는 aria-describedby로 칸과 잇는다.', 'placeholder를 레이블로 쓰지 않는다.'],
      prompt: '단어장 만들기 폼: 이름, 하루 목표 선택, 확인 체크, 만들기 버튼. 오류는 칸 아래, 저장 실패는 배너.',
      source: 'web/FormTemplate.tsx',
      frame: 'browser',
      height: 620,
      Demo: FormDemo,
    },
    {
      id: 'template-onboarding',
      name: '온보딩',
      english: 'Onboarding template',
      description: '꼭 필요한 선택만 두 단계로 묻고 언제든 건너뛴다.',
      behavior: [
        '기능 설명 대신 학습에 필요한 선택만 묻는다.',
        '기본값을 골라 두고 나중에 바꿀 수 있다고 알린다.',
        '기능 안내는 필요한 순간에 Coachmark로 한다.',
      ],
      specs: [
        { value: '≤ 3', label: '단계 수' },
        { value: '64', label: '선택 카드 높이' },
      ],
      a11y: ['단계는 점과 글자로 함께 알린다.', '선택지는 질문을 이름으로 둔 radiogroup.'],
      prompt: '온보딩 2단계: 배우고 싶은 것, 하루 학습 시간. 건너뛰기와 이전 단계, 마지막 버튼은 학습 시작.',
      source: 'web/OnboardingTemplate.tsx',
      frame: 'browser',
      height: 620,
      Demo: OnboardingDemo,
    },
    {
      id: 'template-purchase',
      name: '구매 · 후원',
      english: 'Purchase template',
      description: '총액과 자동 결제 조건을 고르기 전에 보인다.',
      behavior: [
        '버튼에 고른 상품과 총액을 쓴다.',
        '가장 비싼 상품을 기본으로 고르지 않는다.',
        '닫기와 구매 복원을 늘 보이고 결제 확인은 스토어 창에 맡긴다.',
      ],
      specs: [
        { value: '2', label: '상품 수' },
        { value: '1', label: '주 버튼 수' },
      ],
      a11y: ['상품 이름·조건·가격을 한 번에 읽는다.', '닫기 버튼에 이름을 둔다.'],
      prompt: '구매 화면: 혜택 2줄, 월간·연간 선택 카드(총액과 자동 결제 조건), 총액이 적힌 버튼, 해지 안내, 구매 복원. 결제는 모의.',
      source: 'web/PurchaseTemplate.tsx',
      frame: 'browser',
      height: 620,
      Demo: PurchaseDemo,
    },
    {
      id: 'template-stats',
      name: '결과 · 통계',
      english: 'Results template',
      description: '결론 한 줄, 값, 추세, 다음 할 일 순서로 보인다.',
      behavior: [
        '제목이 숫자의 뜻을 말한다.',
        '차트 막대마다 값과 단위를 보인다.',
        '마지막에 이어서 할 일 하나를 둔다.',
      ],
      specs: [
        { value: '28', label: '핵심 숫자 크기' },
        { value: '1', label: '다음 할 일' },
      ],
      a11y: ['차트 값은 글자 목록으로도 읽힌다.', '색만으로 차이를 알리지 않는다.'],
      prompt: '주간 기록 화면: 결론 한 줄, 학습한 단어와 정답률, 요일별 막대 차트(값 표시), 다음 할 일.',
      source: 'web/StatsTemplate.tsx',
      frame: 'browser',
      height: 620,
      Demo: StatsDemo,
    },
  ],
} satisfies KitGroup;
