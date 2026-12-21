import type { KitGroup } from '../types';
import { Demo as SettingsTemplateDemo } from './SettingsTemplate';

// WSDS 0.1.8 설정 템플릿(design-system docs/04-patterns/settings-template.md). 칸지결 설정 화면 구성.
export default {
  platform: 'windows',
  group: '설정 템플릿',
  order: 20,
  items: [
    {
      id: 'settings-template',
      name: '설정: 언어 · 테마 · 글꼴',
      english: 'Settings template',
      description: '거의 모든 앱이 가진 화면 설정 세 가지. 표시 언어 → 화면 테마 → 글꼴 순서로, 바꾸면 즉시 적용한다.',
      behavior: [
        '언어는 지원 언어 3개 이하면 라디오, 4개 이상이면 드롭다운. 맨 앞은 기기 언어 따르기.',
        '테마는 시스템 설정 따라가기·라이트·다크 라디오와 옵션 더보기(e-ink·고대비, 색상 팔레트 12가지).',
        '글꼴은 시스템 서체·Pretendard. 일본어면 Pretendard JP, 한자는 Pretendard JP로 이어 그린다.',
        '어느 글꼴이든 없는 글자(부수·확장 한자)는 대체 글꼴로 그린다(항상 적용).',
      ],
      specs: [
        { value: '4+', label: '드롭다운 기준 언어 수' },
        { value: '12', label: '라이트 색상' },
        { value: '2', label: '글꼴 선택지' },
      ],
      a11y: ['라디오 묶음마다 제목으로 이름(radiogroup).', '언어 이름은 그 언어로 쓰고 lang 속성.', '옵션 대화상자는 Esc로 닫히고 초점이 버튼으로 돌아온다.'],
      prompt:
        '설정 화면: 표시 언어(기기 언어 따르기·한국어·日本語·English 라디오), 화면 테마(시스템·라이트·다크 + 옵션 더보기), 글꼴(시스템 서체·Pretendard + 미리보기).',
      board: '설정 화면',
      source: 'windows/SettingsTemplate.tsx',
      Demo: SettingsTemplateDemo,
      height: 720,
    },
  ],
} satisfies KitGroup;
