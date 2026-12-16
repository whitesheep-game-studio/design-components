import type { KitGroup } from '../types';
import { Demo as Tooltip } from './Tooltip';
import { Demo as Modal } from './Modal';
import { Demo as Progress } from './Progress';
import { Demo as Notice } from './Notice';
import { Demo as Coachmark } from './Coachmark';
import { Demo as HelpPanel } from './HelpPanel';
export default {
  platform: 'web',
  group: '도움 · 피드백',
  order: 4,
  items: [
    {
      id: 'tooltip',
      name: '툴팁',
      english: 'Tooltip',
      description: '낯선 용어에 설명을 붙인다.',
      behavior: ['마우스 또는 키보드 초점으로 연다.', 'Esc로 닫는다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '툴팁 컴포넌트를 만들어 주세요. 낯선 용어에 설명을 붙인다.',
      source: 'web/Tooltip.tsx',
      Demo: Tooltip,
    },
    {
      id: 'modal',
      name: '모달',
      english: 'Modal',
      description: '스튜디오 소식을 받아 볼까요?',
      behavior: [
        '구독 신청 버튼으로 선택지를 연다.',
        '취소하면 이전 상태를 유지하고 선택하면 결과를 표시한다.',
      ],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        'Esc로 닫고 호출한 요소로 초점을 돌린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '모달 컴포넌트를 만들어 주세요. 스튜디오 소식을 받아 볼까요?',
      source: 'web/Modal.tsx',
      Demo: Modal,
    },
    {
      id: 'progress',
      name: '스피너 · 진행 표시',
      english: 'Progress',
      description: '작업의 진행 정도를 알린다.',
      behavior: ['진행률을 모를 때는 불확정 상태를 쓴다.', '완료 후 초기화한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '스피너 · 진행 표시 컴포넌트를 만들어 주세요. 작업의 진행 정도를 알린다.',
      source: 'web/Progress.tsx',
      Demo: Progress,
    },
    {
      id: 'notice',
      name: '알림 배너',
      english: 'Notice',
      description: '스튜디오 소식이 업데이트되었습니다.',
      behavior: ['닫으면 알림을 접는다.', '다시 보기로 내용을 복구한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '알림 배너 컴포넌트를 만들어 주세요. 스튜디오 소식이 업데이트되었습니다.',
      source: 'web/Notice.tsx',
      Demo: Notice,
    },
    {
      id: 'coachmark',
      name: '코치마크',
      english: 'Coachmark',
      description: '첫 방문에 조작 순서를 안내한다.',
      behavior: ['다음으로 설명을 넘긴다.', '끝내면 다시 시작할 수 있다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '코치마크 컴포넌트를 만들어 주세요. 첫 방문에 조작 순서를 안내한다.',
      source: 'web/Coachmark.tsx',
      Demo: Coachmark,
    },
    {
      id: 'help-panel',
      name: '도움 패널',
      english: 'Help Panel',
      description: '본문 옆에 도움말을 연다.',
      behavior: ['본문 입력을 보존한다.', '같은 버튼으로 닫는다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '입력 목적을 레이블로 알린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '도움 패널 컴포넌트를 만들어 주세요. 본문 옆에 도움말을 연다.',
      source: 'web/HelpPanel.tsx',
      Demo: HelpPanel,
    },
  ],
} satisfies KitGroup;
