import type { KitGroup } from '../types';
import { Demo as IphoneDuoDemo } from './IphoneDuo';
import { Demo as GalaxyFoldDemo } from './GalaxyFold';

// 폴더블 · 듀얼 화면. 기기별 화면을 따로 만들지 않고 폭 등급(compact/regular, compact/medium/expanded)에 맞춰 같은 화면이 늘어난다.
// 근거: Apple HIG "Designing for iPhone Duo"(2026-09-09), Samsung One UI 대화면·폴더블 가이드.
export default {
  platform: 'mobile',
  group: '폴더블 · 듀얼 화면',
  order: 15,
  items: [
    {
      id: 'iphone-duo',
      name: '아이폰 듀오',
      english: 'iPhone Duo',
      description: '바깥·안쪽 두 화면과 가운데 힌지. 닫으면 compact 폭 한 단계, 펴면 regular 폭 두 단계(목록+상세). 접고 펴도 선택·상태가 그대로 이어진다.',
      behavior: [
        '바깥 화면과 안쪽 가로에서는 다이내믹 아일랜드·상태·도구 막대·탭 막대가 세로 레일에 위에서부터 모인다. 레일은 카메라를 따라가서 닫힘 가로(카메라 왼쪽)에서는 왼쪽에 선다. 안쪽 세로만 가로 막대.',
        '레일 맨 위는 뒤로·닫기, 그다음 주 동작. 넘치는 도구는 아래부터 시스템 넘침 메뉴로 접히고, 도구 항목에는 줄임표 아이콘을 쓰지 않는다.',
        '반쯤 접으면 가운데 접힘 영역을 비우고 두 칸을 같은 폭으로. 알림·메뉴는 접힘선을 피해 뒤쪽 절반에 뜬다.',
        '특정 칸에만 해당하는 컨트롤(목록 검색)은 그 칸 위에 둔다.',
        '자세마다 화면을 새로 설계하지 않는다. 컨트롤의 상대 위치를 유지하고 작은 조정만 한다.',
      ],
      specs: [
        { value: '466×678', label: '바깥(pt)' },
        { value: '890×626', label: '안쪽(pt)' },
        { value: '짝수', label: '격자 열 수' },
      ],
      a11y: [
        '세로 레일의 도구는 제목과 기호를 함께 준다(넘침 메뉴에 제목이 쓰인다).',
        '오른쪽에서 왼쪽 언어에서도 레일은 하드웨어(카메라) 쪽에 남는다.',
        '접고 펼 때 포커스와 선택을 잃지 않는다.',
      ],
      variants: ['닫힘', '닫힘 가로', '펼침', '반쯤 접힘', '펼침 세로'],
      prompt:
        '아이폰 듀오 대응: 닫힘은 목록 한 칸+뒤쪽 세로 레일(아일랜드·상태·도구·탭), 펼침은 목록 38%+상세, 반쯤 접힘은 접힘선 기준 50:50, 세로는 위 내비·아래 탭 막대.',
      board: '폴더블',
      source: 'mobile/IphoneDuo.tsx',
      Demo: IphoneDuoDemo,
      frame: 'canvas',
      thumbWidth: 940,
    },
    {
      id: 'galaxy-fold',
      name: '갤럭시 폴드',
      english: 'Galaxy Z Fold',
      description:
        '커버 화면은 compact 한 칸, 메인 화면은 내비게이션 레일+목록·상세 두 칸. 반쯤 접어 세우는 Flex 모드에서는 위는 보기, 아래는 조작으로 나눈다.',
      behavior: [
        '폭 600dp 미만은 한 칸·아래 내비게이션 바, 840dp 이상은 레일+두 칸.',
        '폴더블에서는 두 칸을 50:50으로 나눠 칸 경계를 접힘선에 맞춘다.',
        'Flex 모드에서는 접힘선 위에 콘텐츠, 아래에 버튼. 접힘선 위에 버튼을 두지 않는다.',
        '커버에서 펴면 보던 카드와 선택을 그대로 이어서 보인다(상태는 ViewModel에).',
      ],
      specs: [
        { value: '412×660', label: '커버(dp, 근사)' },
        { value: '880×660', label: '메인(dp, 근사)' },
        { value: '50:50', label: '두 칸 비율' },
      ],
      a11y: ['레일·내비게이션 바 항목은 현재 위치를 aria-current로.', 'Flex 모드 조작 버튼은 72dp 이상으로 크게.', '화면 바뀜에도 포커스 위치를 유지한다.'],
      variants: ['커버 화면', '메인 화면', 'Flex 모드'],
      prompt:
        '갤럭시 폴드 대응: 커버는 앱 바+목록+아래 내비 바, 메인은 왼쪽 내비 레일(추가 버튼 포함)+목록 360dp+상세(접힘선 50:50), Flex 모드는 위 절반 큰 카드·아래 절반 이전/발음/다음·외웠어요.',
      board: '폴더블',
      source: 'mobile/GalaxyFold.tsx',
      Demo: GalaxyFoldDemo,
      frame: 'canvas',
      thumbWidth: 940,
    },
  ],
} satisfies KitGroup;
