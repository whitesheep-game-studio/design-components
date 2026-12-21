import type { KitGroup } from '../types';
import { Demo as TerminalLandingDemo } from './TerminalLanding';
import { Demo as TerminalToolsDemo } from './TerminalTools';
import { Demo as TerminalChangelogDemo } from './TerminalChangelog';
import { Demo as TerminalTeamDemo } from './TerminalTeam';

// 번외 스타일: 터미널 (WSDS 0.1.5 terminal-dark). 기본 스타일과 섞지 않고 개발 도구·보안·게임 단말기 화면에만 쓴다.
const common = {
  a11y: ['모든 링크·버튼에 1px 강조색 포커스 외곽선.', '프롬프트 기호와 화면 효과는 보조기술에서 숨긴다.', '깜박임은 움직임 줄이기에서 멈춘다.'],
  board: '터미널 스타일',
};
export default {
  platform: 'web',
  group: '번외 · 터미널',
  order: 30,
  items: [
    {
      id: 'terminal-landing',
      name: '터미널 첫 화면',
      english: 'Terminal · Landing',
      description: '상태 줄, 머리(로고·내비·도움), ASCII 장식, 깜박이는 커서 제목, 명령형 버튼, 오늘의 알림, 끝 표시까지. 좁은 폭에서는 메뉴 버튼이 생긴다.',
      behavior: [
        '주 버튼은 테두리만, 올리면 강조색으로 채우고 빛을 낸다.',
        '보조 버튼은 글자색만 바뀐다.',
        '720px 이하에서 내비가 메뉴 버튼으로 접히고 Esc로 닫힌다.',
        '상태 줄의 덜 중요한 항목은 좁은 폭에서 숨긴다.',
      ],
      specs: [
        { value: '0', label: '모서리' },
        { value: '1px', label: '선 두께' },
        { value: '1.1s', label: '커서 깜박임' },
      ],
      ...common,
      variants: ['넓은 화면', '좁은 화면 메뉴'],
      prompt: '터미널 스타일 첫 화면: 초록빛 검정 배경, 고정폭 글꼴, 모서리 0, 상단 상태 줄, "› npm i" 테두리 버튼, 점선 알림 상자, 그림자 대신 초록 빛.',
      source: 'web/TerminalLanding.tsx',
      frame: 'browser',
      height: 640,
      Demo: TerminalLandingDemo,
      thumbWidth: 900,
    },
    {
      id: 'terminal-tools',
      name: '터미널 도구 격자',
      english: 'Terminal · Hairline grid',
      description: '1px 간격으로 컨테이너 배경이 선처럼 보이는 격자. 칸마다 번호·상태·이름·설명·배지.',
      behavior: ['칸은 불투명 배경이어야 선이 보인다.', '3열 → 2열 → 1열로 줄어든다.', '상태는 색이 아니라 글자(active/quiet)로 구분한다.'],
      specs: [
        { value: '1px', label: '격자 선' },
        { value: '3·2·1', label: '열' },
      ],
      ...common,
      variants: ['활성 배지', '주의 배지'],
      prompt: '도구 6칸 격자: 1px 머리카락 선, 칸 위 "// 01" 번호와 상태, "$ 이름" 제목, 테두리만 있는 사각 배지.',
      source: 'web/TerminalTools.tsx',
      Demo: TerminalToolsDemo,
      thumbWidth: 900,
    },
    {
      id: 'terminal-changelog',
      name: '터미널 변경 기록',
      english: 'Terminal · Changelog',
      description: '왼쪽 연도 레일과 날짜 | 제목·코드명·본문·파일 링크 항목. 기록이 없는 연도는 비었다고 말한다.',
      behavior: ['연도를 누르면 그 해 항목으로 바뀐다.', '넓은 화면에서 연도 레일은 따라 내려온다.', '좁은 화면에서 날짜가 제목 위로 간다.'],
      specs: [
        { value: '120', label: '날짜 열(px)' },
        { value: '10%', label: '구분선 투명도' },
      ],
      ...common,
      prompt: '변경 기록: 왼쪽 "› 2026 — current" 연도 레일, 항목은 날짜 120px 열 + 초록 제목과 회색 코드명, 아래 파일 링크.',
      source: 'web/TerminalChangelog.tsx',
      Demo: TerminalChangelogDemo,
      thumbWidth: 900,
    },
    {
      id: 'terminal-team',
      name: '터미널 사람 카드',
      english: 'Terminal · People',
      description: '정사각 이니셜, @이름, 역할, 소개, 서명 키. 올리면 테두리가 강조색이 되고 빛이 난다(위로 뜨지 않음).',
      behavior: ['4열 → 2열.', '서명 키는 줄바꿈을 허용한다.', '이니셜 색은 장식이며 의미를 담지 않는다.'],
      specs: [
        { value: '44', label: '이니셜(px)' },
        { value: '4·2', label: '열' },
      ],
      ...common,
      prompt: '팀 카드 4개: 44px 정사각 이니셜 블록, "@이름" 초록, 역할 회색, 서명 키 10px, 올리면 초록 테두리와 빛.',
      source: 'web/TerminalTeam.tsx',
      Demo: TerminalTeamDemo,
      thumbWidth: 900,
    },
  ],
} satisfies KitGroup;
