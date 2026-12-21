import type { KitGroup } from '../types';
import { Demo as ListItemDemo } from './ListItem';
import { Demo as AvatarDemo } from './Avatar';

// WSDS 0.1.3 컴포넌트 명세와 컴포넌트 선택 가이드(design-system docs/04-patterns/component-selection.md)에 맞춘 묶음.
export default {
  platform: 'mobile',
  group: '목록 · 표시',
  order: 13,
  items: [
    {
      id: 'list-item',
      name: '목록 행',
      english: 'List Item',
      description: '같은 구조의 반복 항목을 한 줄로 보인다. 앞 요소·제목·보조 문구·메타·뒤 요소로 이루어진다.',
      behavior: ['행 전체가 하나의 누르기 대상이다.', '행 안의 스위치는 별도 대상이라 행 선택과 겹치지 않는다.', '긴 제목은 말줄임한다.'],
      specs: [
        {
          value: '48',
          label: '최소 터치 높이',
        },
        {
          value: '2줄',
          label: '제목 최대',
        },
      ],
      a11y: ['선택형 목록은 listbox/option과 aria-selected.', '이동 행은 링크, 안 읽은 표시는 텍스트로도 알린다.'],
      variants: ['두 줄', '스위치', '이동'],
      prompt: '받은 메일 목록 행: 아바타+제목(안 읽음 점)+보낸 사람·미리보기+시간, 선택 강조, 설정 행은 스위치.',
      board: '목록 행',
      source: 'mobile/ListItem.tsx',
      Demo: ListItemDemo,
    },
    {
      id: 'avatar',
      name: '아바타',
      english: 'Avatar',
      description: '사람·계정을 이미지나 이니셜로 보인다. 이미지가 없으면 이니셜, 이름도 없으면 기본 아이콘.',
      behavior: ['이미지를 못 불러오면 이니셜로 바꾼다.', '이니셜 배경색은 이름으로 정해 항상 같다.', '묶음은 4명까지 보이고 나머지는 +N.'],
      specs: [
        {
          value: '48',
          label: '최소 터치 높이',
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
      source: 'mobile/Avatar.tsx',
      Demo: AvatarDemo,
    },
  ],
} satisfies KitGroup;
