import type { KitGroup } from '../types';
import { Demo as TruckBackDemo } from './TruckBack';
import { Demo as StepRideDemo } from './StepRide';
import { Demo as PackPullDemo } from './PackPull';
import { Demo as BinHookDemo } from './BinHook';
import { Demo as LoadFireDemo } from './LoadFire';
import { Demo as BagLeakDemo } from './BagLeak';
import { Demo as RoadSweepDemo } from './RoadSweep';
import { Demo as TipFloorDemo } from './TipFloor';

// 쓰레기 수거·환경미화: WSDS 1.98.0 명세 예제.
export default {
  platform: 'mobile',
  group: '쓰레기 수거·환경미화',
  order: 172,
  items: [
    {
      id: "truck-back",
      name: "수거차 후진",
      english: "Truck back",
      description: "뒤로 가는 수거차에 함께 일하는 분이나 아이가 치이는 일을 막는다.",
      behavior: ["차 뒤에 사람이 있거나 모르겠으면 움직이지 않고 내보낸 다음 다시 묻는다.", "뒤에 탄 분이 없고, 손짓하는 분이 거울에 보이고, 신호를 정하고, 비상등과 창문을 본 다음에만 뒤로 간다.", "안 보이거나 사람이 왔다는 단추를 누르면 멈추게 한다.", "치였다는 단추는 모든 차례에 두고, 전화한 다음에는 경찰이나 책임자가 움직여도 된다고 할 때까지 차를 그대로 두게 한다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "손짓하는 분이", label: "안 보이면 멈춤" }, { value: "치였으면", label: "차를 그대로 둠" }],
      a11y: ["뒤로 가도 되는지, 본 것과 남은 것의 수, 멈춰야 할 때를 이어 읽는다."],
      prompt: "수거차 후진(Truck back): 수거차, 차 뒤의 사람, 손짓하는 분, 거울, 비상등, 멈춤 표시, 전화. 상태는 default, sending-away, checking, may-back-up, backing-up, out-of-sight, left-in-place, calling, pressing, parked, offline. 안 보이면 멈추고 내려서 본다.",
      source: 'mobile/TruckBack.tsx',
      Demo: TruckBackDemo,
    },
    {
      id: "step-ride",
      name: "차 뒤에 타기",
      english: "Step ride",
      description: "달리는 수거차 뒤에서 떨어지거나 뒤차에 치이는 일을 막는다.",
      behavior: ["발판, 짐칸, 문에 매달린 분이 있거나 모르겠으면 차를 세우고 내리게 한다.", "가까운 데라도 매달려 가는 차례는 없다.", "자리가 모자라면 걷거나 다른 차를 기다리게 한다.", "모두 자리에 앉고 띠를 매고 문과 뒤를 닫은 다음에만 출발한다.", "뒤에 매달린 분이 있다는 단추를 가는 중에도 둔다.", "떨어졌다는 단추는 모든 차례에서 전화로 이어진다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "차 뒤 발판에는", label: "안 탐" }, { value: "자리가 모자라면", label: "다른 차를 기다림" }],
      a11y: ["출발해도 되는지, 본 것과 남은 것의 수, 내려야 할 때를 이어 읽는다."],
      prompt: "차 뒤에 타기(Step ride): 수거차, 뒤 발판, 매달린 분, 앞자리, 안전띠, 기다리는 분, 시계, 전화. 상태는 default, getting-down, not-enough-seats, checking, may-drive, driving, kept-parked, calling, pressing, arrived, offline. 자리가 없으면 다른 차를 기다린다.",
      source: 'mobile/StepRide.tsx',
      Demo: StepRideDemo,
    },
    {
      id: "pack-pull",
      name: "압축판",
      english: "Pack pull",
      description: "압축판에 손이나 몸이 끼이고, 눌린 봉투가 터져 얼굴에 튀는 일을 막는다.",
      behavior: ["멈춤 단추를 눌러 봤는지, 가스통과 배터리와 약품 통을 뺐는지, 늘어진 것과 앞에 선 분이 없는지를 다 봐야 누른다.", "움직이는 동안 더 넣지 않고 옆에 서게 한다.", "걸리면 끄고 열쇠를 뺐다고 누른 다음에만 긴 갈고리로 빼는 차례가 나온다.", "뺀 다음에는 처음부터 다시 본다.", "끼었다는 단추를 일하는 모든 차례에 두고, 누르면 멈춤 단추를 치고 전화하게 한다.", "몸을 당기거나 판을 마음대로 되돌리게 하지 않는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "판이 움직이면", label: "안 넣음" }, { value: "걸렸으면", label: "열쇠를 빼고 꺼냄" }],
      a11y: ["눌러도 되는지, 본 것과 남은 것의 수, 끼었을 때 할 일을 이어 읽는다."],
      prompt: "압축판(Pack pull): 수거차 뒤 입구, 압축판, 봉투, 멈춤 단추, 열쇠, 긴 갈고리, 끼인 분, 전화. 상태는 default, checking, may-press, pressing-load, stuck, pulling-out, caught, bleeding, hospital, calling, pressing, done, offline. 옆에 서서 판이 멈추기를 기다린다.",
      source: 'mobile/PackPull.tsx',
      Demo: PackPullDemo,
    },
    {
      id: "bin-hook",
      name: "큰 통 올리기",
      english: "Bin hook",
      description: "통 안에서 자던 사람이 차에 쏟아지거나 떨어지는 통에 맞는 일을 막는다.",
      behavior: ["통 안에 사람이나 동물이 있거나 모르겠으면 두드리고 부르게 한다.", "통을 뒤지거나 사람을 붙잡게 하지 않는다.", "대답이 없으면 바로 전화한다.", "나왔다고 누르면 다시 들여다보게 한다.", "깨지거나 넘치지 않고, 두 고리에 걸리고, 아래와 옆에 아무도 없어야 올린다.", "걸리면 멈추고 책임자를 부르며 흔들어 떨어뜨리지 않는다.", "차 안에 사람이 있다는 단추를 누르면 멈춤 단추를 치고 전화하게 하고, 따라 들어가게 하지 않는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "올리기 전에", label: "안을 들여다봄" }, { value: "걸린 통", label: "아래로 안 감" }],
      a11y: ["올려도 되는지, 안에 사람이 있는지, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "큰 통 올리기(Bin hook): 큰 통, 안에 보이는 둥근 것, 고리, 올라간 통, 옆에 선 분, 멈춤 단추, 전화. 상태는 default, calling-out, checking, may-lift, lifting, hanging, someone-inside, bleeding, hospital, calling, pressing, put-back, offline. 추운 날과 이른 아침에는 꼭 들여다본다.",
      source: 'mobile/BinHook.tsx',
      Demo: BinHookDemo,
    },
    {
      id: "load-fire",
      name: "수거차 안 불",
      english: "Load fire",
      description: "불붙은 짐을 열거나 아무 데나 쏟다가 데고 불이 번지는 일을 막는다.",
      behavior: ["연기나 탄내가 나거나 모르겠으면 집, 마른풀, 전깃줄이 없는 빈 데에 세우게 하고, 멀면 바로 세우게 한다.", "모두 떨어진 다음에 전화하고 뒤를 열어 보게 하지 않는다.", "전화했다고 누른 때만 알렸다고 앱에 전한다.", "소방대가 왔다고 누르기 전에는 쏟는 차례가 나오지 않는다.", "쏟은 다음에도 떨어져 있게 하고, 차는 살펴본 다음에만 다시 쓴다.", "데었다는 단추를 모든 차례에 두고, 맡긴 다음에는 불이 있는 차례로 돌아간다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "번호는 앱이 넘긴다."],
      specs: [{ value: "짐을 쏟는 곳은", label: "소방대가 말한 곳" }, { value: "짐을 실은 채", label: "밤을 안 넘김" }],
      a11y: ["멀리 가야 하는지, 전화했는지, 쏟아도 되는지를 이어 읽는다."],
      prompt: "수거차 안 불(Load fire): 수거차, 연기, 불, 떨어져 선 분들, 소방대, 쏟은 짐, 전화. 상태는 default, stopping, calling-fire, waiting-for-fire-crew, tipping-where-told, not-used, calling, pressing, no-smoke, offline. 무엇을 실었는지 소방대에 말한다.",
      source: 'mobile/LoadFire.tsx',
      Demo: LoadFireDemo,
    },
    {
      id: "bag-leak",
      name: "새는 봉투",
      english: "Bag leak",
      description: "버린 약품이 든 봉투를 누르다 얼굴에 튀거나 독한 김을 마시는 일을 막는다.",
      behavior: ["새거나 냄새가 나거나 모르겠으면 그대로 두고 바람이 불어오는 쪽으로 물러나게 한다.", "누르거나 열거나 차에 넣는 차례는 나오지 않는다.", "전화로 물어보고 치우러 온다고 할 때까지 막아 두며, 전화했다고 누른 때만 앱에 전한다.", "몸에 튀었다는 단추를 모든 차례에 두고, 누르면 젖은 옷을 벗고 흐르는 물로 정한 시간을 채워 씻게 한다.", "시간이 차도 끝났다고 하지 않고 병원에 가게 한다.", "눈에 들어갔거나 숨이 차면 바로 전화하고 씻기를 이어 간다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "시간, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "새는 봉투는", label: "안 누르고 둠" }, { value: "몸에 튀었으면", label: "정한 시간 씻음" }],
      a11y: ["물러나야 하는지, 씻은 시간과 남은 시간, 병원에 가야 하는지를 이어 읽는다."],
      prompt: "새는 봉투(Bag leak): 봉투, 새는 것, 냄새, 물러난 분, 막은 둘레, 흐르는 물, 지난 시간, 전화. 상태는 default, stepping-back, asking, waiting-for-answer, closed-off, checking, may-lift, loading, rinsing, rinsed-enough, hospital, calling, pressing, done, offline. 색과 냄새를 멀리서 말한다.",
      source: 'mobile/BagLeak.tsx',
      Demo: BagLeakDemo,
    },
    {
      id: "road-sweep",
      name: "찻길 옆 쓸기",
      english: "Road sweep",
      description: "길을 쓸거나 찻길의 쓰레기를 줍다가 차에 치이는 일을 막는다.",
      behavior: ["빛나는 조끼, 마주 볼 쪽, 피할 데, 멀리서 보이는지를 다 봐야 시작한다.", "정한 거리를 찻길에서 떨어지게 한다.", "찻길에 치울 것이 있으면 막았고 차만 보는 분이 있는지 묻고, 없거나 모르겠으면 두고 알리게 한다.", "비, 안개, 얼음으로 안 보인다는 단추를 누르면 멈추고 인도로 올라가게 하며, 다시 보일 때는 처음부터 본다.", "치였다는 단추를 모든 차례에 두고, 전화한 다음에는 일을 멈춘다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "거리, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "찻길에는", label: "막은 다음에만" }, { value: "안 보이면", label: "멈추고 인도로" }],
      a11y: ["찻길에서 떨어질 거리, 찻길을 막았는지, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "찻길 옆 쓸기(Road sweep): 인도와 찻길, 오는 차, 쓰는 분, 작업 차, 콘, 차를 보는 분, 안개, 전화. 상태는 default, checking, may-start, sweeping, asking-if-closed, in-the-lane, left-and-reported, hard-to-see, stopped, bleeding, hospital, calling, pressing, done, offline. 못 막으면 두고 알린다.",
      source: 'mobile/RoadSweep.tsx',
      Demo: RoadSweepDemo,
    },
    {
      id: "tip-floor",
      name: "짐 쏟기",
      english: "Tip floor",
      description: "짐칸을 올리다 차가 넘어가거나 쏟아진 짐에 깔리고 전깃줄에 닿는 일을 막는다.",
      behavior: ["차 둘레에 사람이 있거나 모르겠으면 내보낸다.", "땅이 평평하고 단단한지, 위에 전깃줄이 없는지, 뒷문 고리를 풀었는지, 브레이크를 채웠는지를 다 봐야 올린다.", "사람이 오면 멈춘다.", "짐이 안 쏟아지면 내리게 하고, 앞뒤로 움직여 털게 하지 않는다.", "기울면 뛰어내리지 않고 운전대를 잡게 한다.", "전깃줄에 닿으면 운전석에 있게 하고 둘레 분이 떨어져 전화하며, 전기를 끊었다고 누른 다음에만 내리는 차례로 간다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "거리, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "차가 기울면", label: "안 뛰어내림" }, { value: "줄에 닿았으면", label: "운전석에 있음" }],
      a11y: ["올려도 되는지, 본 것과 남은 것의 수, 운전석에 있어야 하는지를 이어 읽는다."],
      prompt: "짐 쏟기(Tip floor): 올린 짐칸, 쏟아진 짐, 둘레의 사람, 운전석의 분, 기울어진 차, 전깃줄, 전화. 상태는 default, sending-away, checking, may-lift, lifting, someone-came, load-stuck, leaning, touching-a-line, waiting-for-power-off, not-used, calling, pressing, empty, offline. 움직이기 전에 짐칸이 내려왔는지 본다.",
      source: 'mobile/TipFloor.tsx',
      Demo: TipFloorDemo,
    },
  ],
} satisfies KitGroup;
