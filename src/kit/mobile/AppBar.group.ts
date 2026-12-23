import type { KitGroup } from '../types';
import { Demo as AppBar } from './AppBar';
import { Demo as BottomTabs } from './BottomTabs';
import { Demo as FloatingButton } from './FloatingButton';
import { Demo as StickyAction } from './StickyAction';
export default {
  platform: 'mobile',
  group: '구조',
  order: 1,
  items: [
    {
      id: 'app-bar',
      name: '앱 바',
      english: 'App Bar',
      description: '화면 맨 위에서 지금 화면 이름과 뒤로 가기, 이 화면에서 할 일을 보인다.',
      behavior: ['오른쪽 아이콘은 두 개까지, 나머지는 더 보기에 넣는다.', '목록을 내리면 경계가 생긴다.', '항목을 고르면 고른 개수와 보관으로 바뀐다.'],
      specs: [{ value: '56', label: '높이' }, { value: '48', label: '아이콘 영역' }, { value: '2', label: '오른쪽 아이콘' }],
      a11y: ['아이콘 버튼마다 이름을 준다.', '고른 개수가 바뀌면 읽어 준다.'],
      variants: ['기본', '내린 상태', '고르는 중'],
      prompt: '앱 바: 뒤로·"기초 한자"·찾기·더 보기, 내리면 경계선, 고르면 "2개 골랐어요"로 바뀜.',
      source: 'mobile/AppBar.tsx',
      Demo: AppBar,
    },
    {
      id: 'bottom-tabs',
      name: '하단 탭 바',
      english: 'Bottom Tabs',
      description: '앱에서 가장 자주 가는 곳 3~5개를 엄지가 닿는 아래에 둔다.',
      behavior: ['아이콘과 이름을 늘 함께 보인다.', '새 소식 개수는 그 탭을 열면 사라진다.', '만들기 같은 할 일은 탭에 넣지 않는다.'],
      specs: [{ value: '56', label: '탭 높이' }, { value: '3~5', label: '탭 수' }, { value: '24', label: '아이콘' }],
      a11y: ['nav에 이름을 주고 지금 탭에 aria-current="page".', '배지 개수를 탭 이름과 함께 읽어 준다.'],
      prompt: '하단 탭: 학습·단어장(배지 3)·기록·설정, 선택은 알약 배경과 채운 아이콘.',
      source: 'mobile/BottomTabs.tsx',
      Demo: BottomTabs,
    },
    {
      id: 'floating-button',
      name: '플로팅 버튼',
      english: 'Floating Button',
      description: '목록 위에 떠 있는, 이 화면에서 새로 만드는 일 하나.',
      behavior: ['내려 읽는 동안에는 아이콘만 남기고 올리면 이름이 돌아온다.', '목록 끝에 버튼 높이만큼 자리를 비운다.', '한 화면에 하나만 둔다.'],
      specs: [{ value: '56', label: '높이' }, { value: '16', label: '모서리' }, { value: '112', label: '목록 아래 여백' }],
      a11y: ['이름이 접혀도 aria-label은 그대로다.', '늘어난 개수를 읽어 준다.'],
      prompt: '단어장 목록 위 플로팅 버튼 "단어장 만들기", 스크롤하면 아이콘만 남음.',
      source: 'mobile/FloatingButton.tsx',
      Demo: FloatingButton,
    },
    {
      id: 'sticky-action',
      name: '하단 고정 버튼',
      english: 'Sticky Action',
      description: '길게 읽는 화면에서도 다음 할 일이 늘 손에 닿게 아래에 붙여 둔다.',
      behavior: ['버튼은 하나, 많아도 둘이다.', '버튼 위에 걸리는 시간 같은 짧은 정보를 한 줄 둔다.', '목록은 버튼 위에서 끝나 가려지지 않는다.'],
      specs: [{ value: '48', label: '버튼 높이' }, { value: '16', label: '좌우 여백' }, { value: '1', label: '버튼 수' }],
      a11y: ['시작하고 끝난 것을 role="status"로 읽어 준다.', '화면 순서대로 목록 다음에 초점을 받는다.'],
      prompt: '오늘 배울 한자 목록 아래에 붙은 "학습 시작" 버튼, 위에 "약 6분 걸려요".',
      source: 'mobile/StickyAction.tsx',
      Demo: StickyAction,
    },
  ],
} satisfies KitGroup;
