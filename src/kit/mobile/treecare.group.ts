import type { KitGroup } from '../types';
import { Demo as SawKickDemo } from './SawKick';
import { Demo as TreeFallDemo } from './TreeFall';
import { Demo as HungTreeDemo } from './HungTree';
import { Demo as ChipPullDemo } from './ChipPull';
import { Demo as LineBranchDemo } from './LineBranch';
import { Demo as HornetNestDemo } from './HornetNest';
import { Demo as MowStoneDemo } from './MowStone';
import { Demo as TreeHangDemo } from './TreeHang';

// 조경·나무 손질: WSDS 1.97.0 명세 예제.
export default {
  platform: 'mobile',
  group: '조경·나무 손질',
  order: 171,
  items: [
    {
      id: "saw-kick",
      name: "톱이 튐",
      english: "Saw kick",
      description: "톱 끝 위쪽이 나무에 닿아 톱이 얼굴이나 목으로 튀는 일을 막는다.",
      behavior: ["체인 브레이크, 체인, 보호구, 둘레를 다 봐야 켠다.", "톱이 끼면 끄고 쐐기로 벌리며 잡아당기게 하지 않는다.", "톱이 튀었다는 단추를 켜기 전과 일하는 중, 마친 다음에 두고, 누르면 끄고 얼굴과 목, 다리를 보게 한다.", "다친 데가 없어도 톱을 본 다음에만 처음으로 돌아간다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "톱 끝 위쪽은", label: "나무에 안 닿게" }, { value: "톱이 끼었으면", label: "끄고 쐐기" }],
      a11y: ["켜도 되는지, 본 것과 남은 것의 수, 톱이 튀었을 때 할 일을 이어 읽는다."],
      prompt: "톱이 튐(Saw kick): 기계톱, 체인 브레이크, 톱 끝, 나무, 쐐기, 튄 톱, 다친 손, 전화. 상태는 default, checking, may-start, cutting, saw-stuck, saw-jumped, not-used, bleeding, hospital, calling, pressing, closed, offline. 튀었으면 안 아파도 몸을 본다.",
      source: 'mobile/SawKick.tsx',
      Demo: SawKickDemo,
    },
    {
      id: "tree-fall",
      name: "나무 베기",
      english: "Tree fall",
      description: "넘어가는 나무나 부러진 가지에 맞고, 다른 데로 기운 나무를 피하지 못하는 일을 막는다.",
      behavior: ["나무 키의 두 배 안에 사람이 있거나 모르겠으면 내보내고 다시 묻는다.", "비켜설 길, 썩은 데와 기운 쪽, 전깃줄과 바람, 신호를 다 봐야 벤다.", "사람이 들어오면 톱을 멈춘다.", "갈라지거나 다른 데로 기운다는 단추를 나무가 서 있는 모든 차례에 두고, 누르면 톱을 두고 비켜서게 한다.", "아직 서 있거나 모르겠으면 아무도 가까이 가지 않는다.", "깔렸다는 단추는 전화로 이어지고, 맡긴 다음에도 그 나무에 가까이 가지 않는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "둘레는", label: "나무 키의 두 배" }, { value: "갈라지면", label: "톱을 두고 비킴" }],
      a11y: ["베어도 되는지, 본 것과 남은 것의 수, 비켜설 때를 이어 읽는다."],
      prompt: "나무 베기(Tree fall): 나무, 둘레의 사람, 비켜설 길, 죽은 가지, 경첩, 갈라진 나무, 걸린 나무, 전화. 상태는 default, sending-out, checking, may-cut, cutting, someone-came, cracking, hung-up, kept-away, bleeding, hospital, calling, pressing, down, offline. 비켜설 길부터 치운다.",
      source: 'mobile/TreeFall.tsx',
      Demo: TreeFallDemo,
    },
    {
      id: "hung-tree",
      name: "걸린 나무",
      english: "Hung tree",
      description: "걸린 나무 밑에서 일하거나 받친 나무를 베다가 깔리는 일을 막는다.",
      behavior: ["둘레를 막고, 톱을 끄고, 미끄러질 쪽을 보고, 다른 나무로 치지 않기로 해야 다음으로 간다.", "당길 기계와 쓸 줄 아는 분이 없거나 모르겠으면 막아 두고 기계를 부르게 한다.", "올라가거나 받친 나무를 베게 하지 않는다.", "아래로 들어간 분이 있으면 불러내고 따라 들어가지 않는다.", "깔렸다는 단추를 모든 차례에 둔다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "걸린 나무는", label: "아래로 안 감" }, { value: "기계가 없으면", label: "막고 기다림" }],
      a11y: ["둘레를 막았는지, 본 것과 남은 것의 수, 사람이 아래에 있는지를 이어 읽는다."],
      prompt: "걸린 나무(Hung tree): 걸린 나무, 받친 나무, 막은 둘레, 윈치와 줄, 알림판, 아래로 들어간 분, 전화. 상태는 default, closing-off, closed-off, asking-for-machine, pulling, waiting-for-machine, someone-under, bleeding, hospital, calling, pressing, down, offline. 기계가 없으면 기다린다.",
      source: 'mobile/HungTree.tsx',
      Demo: HungTreeDemo,
    },
    {
      id: "chip-pull",
      name: "파쇄기",
      english: "Chip pull",
      description: "가지에 옷이나 장갑이 걸려 파쇄기로 끌려 들어가는 일을 막는다.",
      behavior: ["멈춤 막대를 눌러 봤는지, 늘어진 옷과 장갑, 함께 있는 분, 발밑을 다 봐야 켠다.", "굵은 쪽부터 넣고 놓은 다음 비켜서게 하며, 짧은 것을 손발로 밀게 하지 않는다.", "막히면 끄고 열쇠를 빼고, 날이 다 멈췄다고 누른 다음에만 꺼내는 차례가 나온다.", "꺼낸 다음에는 처음부터 다시 본다.", "끌려 들어간다는 단추를 모든 차례에 두고, 누르면 막대를 치고 전화하게 한다.", "몸을 당기게 하지 않는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "가지는", label: "굵은 쪽부터" }, { value: "막혔으면", label: "열쇠를 빼고 기다림" }],
      a11y: ["켜도 되는지, 본 것과 남은 것의 수, 끌려갔을 때 할 일을 이어 읽는다."],
      prompt: "파쇄기(Chip pull): 파쇄기 입구, 가지, 멈춤 막대, 열쇠, 날, 옆에 선 분, 끌려간 분, 전화. 상태는 default, checking, may-start, feeding, jammed, clearing, pulled-in, bleeding, hospital, calling, pressing, closed, offline. 놓고 비켜선다.",
      source: 'mobile/ChipPull.tsx',
      Demo: ChipPullDemo,
    },
    {
      id: "line-branch",
      name: "전깃줄 옆 가지",
      english: "Line branch",
      description: "줄에 닿은 나무나 감전된 분을 만졌다가 함께 감전되는 일을 막는다.",
      behavior: ["가지가 줄에 닿았거나 정한 거리 안이거나 모르겠으면 모두 떨어져 전력 회사에 전화하게 한다.", "전력 회사가 치웠다고 누르기 전에는 자르는 차례가 나오지 않는다.", "집이 정전됐다고 줄이 끊긴 것으로 보지 않는다.", "감전된 분이 있으면 그분도 나무도 만지지 않고 전화하며, 전기를 끊었다고 누른 다음에만 다가가는 차례가 나온다.", "불꽃이 튀면 물을 뿌리지 않고 멀리서 전화한다.", "전화했다고 누른 때만 알렸다고 앱에 전한다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "거리, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "줄에 닿은 나무는", label: "나무 전체에 전기" }, { value: "감전된 분은", label: "끊은 다음에" }],
      a11y: ["줄에서 떨어져야 하는지, 전기를 끊었는지, 감전된 분에게 가도 되는지를 이어 읽는다."],
      prompt: "전깃줄 옆 가지(Line branch): 전깃줄, 나무, 닿은 가지, 불꽃, 떨어져 선 분, 감전된 분, 가지를 내리는 줄, 전화. 상태는 default, moving-away, waiting-for-power-company, calling-about-fire, waiting-for-fire-crew, got-a-shock, waiting-for-power-off, checking, may-cut, cutting, calling, pressing, closed, offline. 끊었다는 말을 듣고 움직인다.",
      source: 'mobile/LineBranch.tsx',
      Demo: LineBranchDemo,
    },
    {
      id: "hornet-nest",
      name: "말벌집",
      english: "Hornet nest",
      description: "가지를 치다 벌집을 건드려 여러 번 쏘이고, 혼자 있다 쓰러지는 일을 막는다.",
      behavior: ["벌이 한곳으로 드나들거나 모르겠으면 천천히 물러나 신고하게 한다.", "불이나 약으로 없애게 하지 않는다.", "치웠다고 누르기 전에는 일하는 차례가 나오지 않는다.", "벌이 덤빈다는 단추를 벌집을 보는 모든 차례에 두고, 누르면 머리를 감싸고 정한 거리 넘게 뛰게 한다.", "멀리 간 다음에는 쏘인 분이 있는지 묻는다.", "정한 시간이 지나도 끝났다고 하지 않고 어떤지 묻는다.", "숨이 차거나 여러 번 쏘였으면 바로 전화한다.", "신고했다고 누른 때만 앱에 전한다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "거리, 시간과 번호는 앱이 넘긴다."],
      specs: [{ value: "벌집은", label: "직접 안 치움" }, { value: "쏘인 분은", label: "혼자 안 둠" }],
      a11y: ["물러나야 하는지, 뛸 거리, 쏘인 분을 지켜본 시간을 이어 읽는다."],
      prompt: "말벌집(Hornet nest): 둥근 벌집, 드나드는 벌, 물러나는 분, 막은 길, 달아나는 분들, 쏘인 분, 지난 시간, 전화. 상태는 default, backing-off, waiting-for-removal, running-away, asking-about-stings, watching, time-passed, calling, pressing, no-nest, offline. 신고하고 기다린다.",
      source: 'mobile/HornetNest.tsx',
      Demo: HornetNestDemo,
    },
    {
      id: "mow-stone",
      name: "예초기",
      english: "Mow stone",
      description: "날에 맞은 돌이 눈이나 지나가는 사람에게 튀는 일을 막는다.",
      behavior: ["돌과 병, 덮개와 날, 보호구, 다른 분이 있는 데를 다 봐야 켠다.", "정한 거리 안에 사람이 오면 날을 멈추고 기다린다.", "풀이 감기면 엔진부터 끄고 날이 선 다음에 뺀다.", "눈에 튀었다는 단추를 모든 차례에 두고, 누르면 비비지 않고 안 눌리게 가린 다음 지금 안과나 응급실에 가게 한다.", "박힌 것은 빼지 않는다.", "얼마나 다쳤는지는 말하지 않는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "거리, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "돌과 병은", label: "먼저 주움" }, { value: "눈에 튀었으면", label: "안 비비고 가림" }],
      a11y: ["켜도 되는지, 비워 둘 거리, 눈에 튀었을 때 할 일을 이어 읽는다."],
      prompt: "예초기(Mow stone): 예초기 날, 덮개, 돌, 둘레의 사람, 감긴 풀, 다친 눈, 가리개, 전화. 상태는 default, checking, may-start, mowing, someone-came, grass-wrapped, eye-hit, eye-doctor, not-used, bleeding, hospital, calling, pressing, closed, offline. 덜 아파져도 안과에 간다.",
      source: 'mobile/MowStone.tsx',
      Demo: MowStoneDemo,
    },
    {
      id: "tree-hang",
      name: "나무 위에서 일하기",
      english: "Tree hang",
      description: "혼자 올라갔다가 줄에 매달린 채 정신을 잃는 일을 막는다.",
      behavior: ["산 가지에 건 줄, 줄과 안전대의 상한 데, 아래에서 올라와 구할 분과 장비, 막은 둘레를 다 봐야 올라간다.", "자르기 전에 줄을 두 개 걸게 한다.", "매달려 못 내려온다는 단추를 두고, 누르면 말하고 움직일 수 있는지 묻는다.", "안 되거나 모르겠으면 바로 전화한다.", "되면 다리를 들게 하고 배운 분이 내린다.", "내린 다음에는 눕히고 병원에 가게 한다.", "떨어졌다는 단추는 바로 전화로 이어진다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "올라가기 전에", label: "구할 분이 아래에" }, { value: "대답이 없으면", label: "바로 전화" }],
      a11y: ["올라가도 되는지, 매달린 분에게 할 일, 병원에 가야 하는지를 이어 읽는다."],
      prompt: "나무 위에서 일하기(Tree hang): 나무, 줄 두 개, 안전대, 톱, 아래에 있는 분, 구하는 장비, 매달린 분, 전화. 상태는 default, checking, may-climb, up, asking-if-they-answer, bringing-down, hospital, not-climbing, calling, pressing, all-down, offline. 구할 분이 아래에 있어야 올라간다.",
      source: 'mobile/TreeHang.tsx',
      Demo: TreeHangDemo,
    },
  ],
} satisfies KitGroup;
