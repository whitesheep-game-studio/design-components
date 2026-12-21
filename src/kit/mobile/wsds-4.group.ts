import type { KitGroup } from '../types';
import { Demo as IslandCompactDemo } from './IslandCompact';
import { Demo as IslandMinimalDemo } from './IslandMinimal';
import { Demo as IslandExpandedDemo } from './IslandExpanded';
import { Demo as LockLiveActivityDemo } from './LockLiveActivity';

// 다이내믹 아일랜드 · 라이브 액티비티(iOS 16.1+). 실제 구현은 ActivityKit + SwiftUI 위젯 확장이며 Flutter 화면 안에서 그리지 않는다.
// Android에는 같은 영역이 없다: 진행 중 알림(Live Updates)·상태 표시줄 칩으로 대신한다.
export default {
  platform: 'mobile',
  group: '다이내믹 아일랜드',
  order: 14,
  items: [
    {
      id: 'island-compact',
      name: '아일랜드 컴팩트',
      english: 'Dynamic Island · Compact',
      description:
        '라이브 액티비티가 하나일 때 섬 양옆에 앞(무엇인지)과 뒤(지금 값)를 하나씩 둔다. 타이머·다운로드·진행 개수처럼 계속 바뀌는 한 가지 값에 쓴다.',
      behavior: [
        '앞에는 아이콘, 뒤에는 시간·퍼센트·개수 중 하나만.',
        '가운데(카메라 자리)는 비운다.',
        '누르면 앱을 열고, 길게 누르면 확장 모양으로 바뀐다(데모는 누르기로 확장).',
        '값이 바뀔 때만 갱신하고 깜박이는 애니메이션은 쓰지 않는다.',
      ],
      specs: [
        { value: '126×37', label: '섬 크기(pt)' },
        { value: '1+1', label: '앞·뒤 요소' },
        { value: '항상 검정', label: '섬 배경' },
      ],
      a11y: [
        '섬 전체에 "집중 학습 타이머, 24분 13초 남음"처럼 한 문장 라벨.',
        '색만으로 상태를 알리지 않는다.',
        '움직임 줄이기 설정이면 크기 변화 애니메이션을 끈다.',
      ],
      variants: ['학습 타이머', '다운로드', '오늘 복습'],
      prompt: '다이내믹 아일랜드 컴팩트: 앞에 타이머 아이콘, 뒤에 남은 시간 mm:ss(강조색), 가운데 비움, 누르면 확장.',
      board: '라이브 액티비티',
      source: 'mobile/IslandCompact.tsx',
      Demo: IslandCompactDemo,
      island: true,
    },
    {
      id: 'island-minimal',
      name: '아일랜드 최소',
      english: 'Dynamic Island · Minimal',
      description: '라이브 액티비티가 둘 이상이면 하나는 섬에 붙고 하나는 떨어진 원으로 나뉜다. 둘 다 아이콘이나 진행 고리 하나만 보인다.',
      behavior: [
        '글자 없이 아이콘·진행 고리 하나로 알아보게 한다.',
        '어느 활동이 섬에 붙을지는 시스템이 정한다.',
        '한쪽이 끝나면 남은 활동이 컴팩트로 돌아간다.',
      ],
      specs: [
        { value: '37', label: '떨어진 원(pt)' },
        { value: '1', label: '요소 수' },
      ],
      a11y: ['두 활동이 각각 상태 라벨을 가진다.', '진행 고리는 퍼센트를 라벨로 읽힌다.'],
      variants: ['붙은 최소', '떨어진 최소'],
      prompt: '아일랜드 최소: 섬에 타이머 아이콘, 오른쪽 떨어진 원에 다운로드 진행 고리 64%.',
      board: '라이브 액티비티',
      source: 'mobile/IslandMinimal.tsx',
      Demo: IslandMinimalDemo,
      island: true,
    },
    {
      id: 'island-expanded',
      name: '아일랜드 확장',
      english: 'Dynamic Island · Expanded',
      description: '길게 누르면 펼쳐지는 모양. 앞(아이콘)·가운데(제목·보조)·뒤(큰 값)와 아래 줄(진행 막대·버튼 2개까지)로 이루어진다.',
      behavior: [
        '버튼은 2개까지, 앱을 열지 않고 바로 동작한다(App Intents).',
        '바깥을 누르면 컴팩트로 돌아간다.',
        '아래 줄에는 진행 막대나 버튼만, 긴 글은 넣지 않는다.',
        '높이는 160pt를 넘지 않는다.',
      ],
      specs: [
        { value: '화면−20', label: '폭(pt)' },
        { value: '44', label: '모서리·버튼 높이' },
        { value: '≤2', label: '버튼' },
      ],
      a11y: ['확장은 그룹으로 읽히고 Esc·바깥 누르기로 닫힌다.', '버튼은 44pt 이상, 아이콘과 글자를 함께.'],
      variants: ['타이머', '진행 막대'],
      prompt: '아일랜드 확장: 왼쪽 원형 아이콘, 제목 "집중 학습"·보조 "3세트 중 2세트", 오른쪽 큰 남은 시간, 아래 진행 막대와 일시정지(강조)·종료 알약 버튼.',
      board: '라이브 액티비티',
      source: 'mobile/IslandExpanded.tsx',
      Demo: IslandExpandedDemo,
      island: true,
    },
    {
      id: 'live-activity',
      name: '잠금 화면 라이브 액티비티',
      english: 'Live Activity · Lock Screen',
      description: '잠금 화면과 알림 센터 위에 놓이는 카드. 다이내믹 아일랜드가 없는 기기에서는 이 카드가 배너로도 보인다.',
      behavior: [
        '제목·큰 값·진행·버튼 1~2개로 한눈에 읽힌다.',
        '최대 8시간 동안 갱신, 끝나면 최종 상태로 4시간까지 남는다.',
        '버튼은 앱을 열지 않고 바로 동작한다.',
        '카드 색은 앱 테마를 따르되 배경 위 대비를 지킨다.',
      ],
      specs: [
        { value: '≤160', label: '높이(pt)' },
        { value: '22', label: '모서리' },
        { value: '1~2', label: '버튼' },
      ],
      a11y: ['값이 바뀌면 조용히 읽힌다(aria-live polite).', '아이콘만 있는 버튼은 라벨을 준다.'],
      variants: ['진행 막대', '버튼 2개'],
      prompt: '잠금 화면 라이브 액티비티: 흰 반투명 카드, 불꽃 아이콘+"오늘 복습"+큰 18/30, 진행 막대, "한 장 외웠어요" 알약 버튼과 책 아이콘 버튼.',
      board: '라이브 액티비티',
      source: 'mobile/LockLiveActivity.tsx',
      Demo: LockLiveActivityDemo,
      island: true,
    },
  ],
} satisfies KitGroup;
