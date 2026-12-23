import type { KitGroup } from '../types';
import { Demo as SettingsCard } from './SettingsCard';
import { Demo as StatusBar } from './StatusBar';
export default {
  platform: 'windows',
  group: '설정 · 상태',
  order: 3,
  items: [
    {
      id: 'settings-card',
      name: '설정 카드',
      english: 'Settings Card',
      description: '설정 하나를 한 장에 담는다. 왼쪽 아이콘, 이름과 설명, 오른쪽에 조작.',
      behavior: ['바꾸면 바로 적용되고 저장 버튼이 없다.', '자동 저장을 끄면 저장 간격을 잠그고 까닭을 적는다.', '다른 화면으로 가는 카드는 카드 전체를 누른다.'],
      specs: [{ value: '68', label: '카드 최소 높이' }, { value: '22', label: '아이콘' }, { value: '16', label: '안쪽 간격' }],
      a11y: ['스위치는 role="switch"이고 이름과 설명을 잇는다.', '켜짐 여부를 설명 글로도 알린다.'],
      variants: ['스위치', '셀렉트', '이동'],
      prompt: 'Windows 설정 카드 3장: 자동 저장 스위치, 저장 간격 셀렉트, 저장 위치(화살표).',
      source: 'windows/SettingsCard.tsx',
      Demo: SettingsCard,
    },
    {
      id: 'status-bar',
      name: '상태 표시줄 · 정보 막대',
      english: 'Status Bar',
      description: '창 맨 아래 한 줄에 저장 여부, 줄·글자 수, 확대 비율을 보인다.',
      behavior: ['쓰면 "저장 안 됨"으로 바뀌고 지금 저장 버튼이 나온다.', '줄 수와 글자 수가 바로 따라온다.', '급한 일은 여기 두지 말고 배너로 알린다.'],
      specs: [{ value: '28', label: '높이' }, { value: '24', label: '버튼 높이' }, { value: '12', label: '글자 크기' }],
      a11y: ['저장 상태만 role="status"로 읽어 준다.', '확대 버튼 이름에 지금 비율을 넣는다.'],
      prompt: '편집기 상태 표시줄: 저장됨, 2줄, 6자, 100%(누르면 25%씩 확대).',
      source: 'windows/StatusBar.tsx',
      Demo: StatusBar,
    },
  ],
} satisfies KitGroup;
