import type { KitGroup } from '../types';
import { Demo as AvatarDemo } from './Avatar';
import { Demo as EmptyStateDemo } from './EmptyState';

// WSDS 0.1.3 컴포넌트 명세와 컴포넌트 선택 가이드(design-system docs/04-patterns/component-selection.md)에 맞춘 묶음.
export default {
  platform: 'web',
  group: '목록 · 표시',
  order: 13,
  items: [
    {
      id: 'avatar',
      name: '아바타',
      english: 'Avatar',
      description: '사람·계정을 이미지나 이니셜로 보인다. 이미지가 없으면 이니셜, 이름도 없으면 기본 아이콘.',
      behavior: ['이미지를 못 불러오면 이니셜로 바꾼다.', '이니셜 배경색은 이름으로 정해 항상 같다.', '묶음은 4명까지 보이고 나머지는 +N.'],
      specs: [
        {
          value: '40',
          label: '기본 높이',
        },
        {
          value: '28·40·56',
          label: '크기',
        },
      ],
      a11y: ['옆에 이름이 있으면 장식으로 숨긴다.', '혼자 쓰면 이름과 접속 상태를 대체 텍스트로 준다.'],
      variants: ['이미지', '이니셜', '기본', '묶음'],
      prompt: '참여자 아바타: 원형 40px, 이미지 실패 시 이니셜, 접속 상태 점, 4명 겹침+N.',
      board: '아바타',
      source: 'web/Avatar.tsx',
      Demo: AvatarDemo,
    },
    {
      id: 'empty-state',
      name: '빈 상태',
      english: 'Empty State',
      description: '보여줄 내용이 없을 때 이유와 다음 동작 하나를 안내한다.',
      behavior: ['처음 사용·결과 없음·모두 처리·오류마다 문구가 다르다.', '주 동작 버튼은 하나만 둔다.', '오류는 다시 시도를 준다.'],
      specs: [
        {
          value: '40',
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
      source: 'web/EmptyState.tsx',
      Demo: EmptyStateDemo,
    },
  ],
} satisfies KitGroup;
