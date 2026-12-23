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
      description: '아이콘 버튼의 이름을 보여주는 툴팁과, 눌러서 여는 작은 안내 팝오버. 꼭 읽어야 할 정보는 넣지 않는다.',
      behavior: [
        '툴팁은 포인터 0.5초 뒤, 초점은 바로 보인다.',
        'Esc로 숨고 포인터가 떠나면 사라진다.',
        '팝오버는 눌러서 열고 닫으면 초점이 버튼으로 돌아간다.',
      ],
      specs: [
        { value: '500ms', label: '툴팁 지연' },
        { value: '260', label: '팝오버 폭' },
      ],
      a11y: ['role tooltip + aria-describedby.', '툴팁 안에 버튼·링크를 넣지 않는다.', '팝오버는 dialog, 닫기 후 초점 복귀.'],
      prompt: '편집 도구 막대: 실행 취소·다시 실행·인쇄 아이콘 버튼에 툴팁, 오른쪽 "새 기능" 버튼은 안내 팝오버.',
      board: '툴팁',
      source: 'web/Tooltip.tsx',
      Demo: Tooltip,
    },
    {
      id: 'modal',
      height: 320,
      name: '모달',
      english: 'Modal',
      description: '답을 받아야 다음으로 갈 수 있을 때 하던 화면을 멈추고 묻는다.',
      behavior: ['버튼 이름은 "확인"이 아니라 할 일로 쓴다.', 'Esc와 취소로 닫고, 초점은 연 버튼으로 돌아간다.', '바깥을 눌러도 닫히지 않는다.'],
      specs: [{ value: '400', label: '최대 너비' }, { value: '24', label: '안쪽 여백' }, { value: '2', label: '버튼 수' }],
      a11y: ['role="dialog"와 aria-modal, 제목과 설명을 잇는다.', 'Tab은 대화상자 안에서만 돈다.'],
      prompt: '모달: "새 소식을 메일로 받을까요?" 제목, 설명 한 줄, 취소와 메일로 받기 버튼.',
      source: 'web/Modal.tsx',
      Demo: Modal,
    },
    {
      id: 'progress',
      name: '스피너 · 진행 표시',
      english: 'Progress',
      description: '작업 진행과 남은 양을 알린다. 첫 화면 로딩은 콘텐츠 모양의 자리 표시를 쓴다.',
      behavior: [
        '1초 안에 끝나면 표시하지 않는다.',
        '양을 알면 퍼센트 막대, 모르면 반복 막대를 쓴다.',
        '오래 걸리는 작업은 취소 버튼을 함께 둔다.',
        '움직임 줄이기 설정에서는 반복 애니메이션을 멈춘다.',
      ],
      specs: [
        {
          value: '40',
          label: '컨트롤 높이',
        },
        {
          value: '4',
          label: '막대 두께',
        },
      ],
      a11y: ['role="progressbar"와 aria-valuenow/min/max.', '자리 표시 영역은 aria-busy, 모양 블록은 보조기술에서 숨긴다.'],
      variants: ['퍼센트 막대', '반복 막대', '자리 표시'],
      prompt: '업로드 진행을 막대로: 레이블+퍼센트, 취소 버튼, role=progressbar, 첫 로딩은 아바타+두 줄 Skeleton.',
      board: '진행 표시',
      source: 'web/Progress.tsx',
      Demo: Progress,
    },
    {
      id: 'notice',
      name: '알림 배너',
      english: 'Notice',
      description: '화면 전체에 영향을 주는 상태를 해결될 때까지 보여 준다. 콘텐츠를 밀어내며 자동으로 사라지지 않는다.',
      behavior: ['상태는 안내·성공·주의·오류 네 가지다.', '원인을 해결하는 동작 하나와 닫기를 둔다.', '닫아도 같은 원인이 다시 생기면 다시 보인다.'],
      specs: [
        {
          value: '40',
          label: '컨트롤 높이',
        },
        {
          value: '4',
          label: '왼쪽 띠',
        },
      ],
      a11y: ['오류는 role="alert", 나머지는 role="status".', '나타날 때 초점을 옮기지 않는다.', '색과 함께 아이콘·제목으로 상태를 구분한다.'],
      variants: ['안내', '성공', '주의', '오류'],
      prompt: '오프라인 상태를 배너로: 콘텐츠 상단, 아이콘+제목+설명+해결 버튼+닫기, 자동으로 사라지지 않음, role=status.',
      board: '배너',
      source: 'web/Notice.tsx',
      Demo: Notice,
    },
    {
      id: 'coachmark',
      name: '코치마크',
      english: 'Coachmark',
      description: '새로 옮겨진 기능을 처음 한 번만 가리켜 안내한다. 3단계 이하, 건너뛰기 항상.',
      behavior: ['그 기능에 처음 닿았을 때 한 번만 보인다.', '건너뛰기·Esc·대상 누르기로 끝나고 다시 보이지 않는다.', '한 화면에 하나만.'],
      specs: [
        {
          value: '3',
          label: '최대 단계',
        },
        {
          value: '1회',
          label: '표시 횟수',
        },
      ],
      a11y: ['비모달 dialog, 열리면 말풍선에 초점.', '강조는 테두리 두께로도 보인다.'],
      prompt: '필터 버튼을 가리키는 코치마크: "필터가 여기로 옮겨졌어요", 1/2 단계, 건너뛰기·다음.',
      board: '코치마크',
      source: 'web/Coachmark.tsx',
      Demo: Coachmark,
    },
    {
      id: 'help-panel',
      name: '도움 패널',
      english: 'Help Panel',
      description: '하던 일을 가리지 않고 옆에서 돕는 칸. 지금 쓰는 칸에 맞는 도움말이 나온다.',
      behavior: ['초점이 있는 칸에 따라 내용이 바뀐다.', '여닫아도 쓰던 글은 그대로다.', '좁으면 입력 아래에 놓인다.'],
      specs: [{ value: '240', label: '패널 너비' }, { value: '520px', label: '아래로 내려가는 폭' }],
      a11y: ['aside에 이름을 주고, 여는 버튼에 aria-expanded.', '닫으면 초점이 도움말 버튼으로 돌아간다.'],
      prompt: '문의 폼 옆 도움 패널: 앱 버전 칸에서는 버전 찾는 법, 내용 칸에서는 쓰는 법을 보임.',
      source: 'web/HelpPanel.tsx',
      Demo: HelpPanel,
    },
  ],
} satisfies KitGroup;
