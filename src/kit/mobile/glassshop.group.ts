import type { KitGroup } from '../types';
import { Demo as PaneKindDemo } from './PaneKind';
import { Demo as PaneCarryDemo } from './PaneCarry';
import { Demo as GlassRackDemo } from './GlassRack';
import { Demo as SuckerLiftDemo } from './SuckerLift';
import { Demo as SashHangDemo } from './SashHang';
import { Demo as ShardStuckDemo } from './ShardStuck';
import { Demo as ShardSweepDemo } from './ShardSweep';
import { Demo as FogPaneDemo } from './FogPane';

// 유리·창호 가게: WSDS 1.94.0 명세 예제.
export default {
  platform: 'mobile',
  group: '유리·창호 가게',
  order: 168,
  items: [
    {
      id: "pane-kind",
      name: "자를 수 있는 유리",
      english: "Pane kind",
      description: "강화유리를 자르다 한꺼번에 터지거나, 잘못 잰 유리를 주문하는 일을 막는다.",
      behavior: ["강화유리나 복층유리이거나 모르겠으면 자르지 않는다.", "표시가 없는 강화유리도 있으니 표시가 없다는 것만으로 자르게 하지 않는다.", "틀을 여러 곳에서 재고, 구멍과 손잡이, 두께와 종류, 사람이 부딪히는 자리인지를 다 적어야 주문했다는 단추를 누를 수 있다.", "자를 수 있는 유리는 보안경과 장갑부터 끼게 하고, 자른 다음 모서리를 간다.", "유리가 깨졌으면 맞은 분이 있는지 묻고, 조각을 치운 다음 다시 시작한다.", "베였다는 단추는 모든 차례에 둔다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "강화유리는", label: "안 자름" }, { value: "틀은", label: "여러 곳을 재서 가장 작은 수" }],
      a11y: ["잘라도 되는지, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "자를 수 있는 유리(Pane kind): 유리, 모서리 표시, 틀, 잰 수, 유리칼, 간 모서리, 깨진 조각, 다친 손, 전화. 상태는 default, do-not-cut, measuring, may-order, cutting, grinding-edge, broke, clear-first, bleeding, hospital, calling, pressing, closed, offline. 모르면 재서 새로 맞춘다.",
      source: 'mobile/PaneKind.tsx',
      Demo: PaneKindDemo,
    },
    {
      id: "pane-carry",
      name: "유리 나르기",
      english: "Pane carry",
      description: "바람에 유리를 놓치거나, 떨어지는 유리를 잡다가 크게 베이는 일을 막는다.",
      behavior: ["바람에 유리가 밀리거나 모르겠으면 잦아들 때까지 기다리고 다시 묻는다.", "두 분이 한 장만, 장갑과 팔 토시와 신발, 금과 이 빠진 데, 가는 길과 문을 다 봐야 든다.", "나르는 동안 바람이 세졌다는 단추를 둔다.", "누르면 맞서 들고 있지 않고 벽에 기대 세워 묶게 한다.", "떨어지거나 떨어졌다는 단추는 드는 차례부터 마친 다음까지 둔다.", "누르면 잡지 말고 물러나게 하고, 맞은 분이 있는지 묻는다.", "조각을 치운 다음 처음부터 본다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "유리 한 장은", label: "두 분이" }, { value: "떨어지면", label: "안 잡고 물러남" }],
      a11y: ["날라도 되는지, 챙긴 것과 남은 것의 수, 떨어졌을 때 할 일을 이어 읽는다."],
      prompt: "유리 나르기(Pane carry): 유리, 바람, 두 분, 장갑과 팔 토시, 가는 길, 벽, 묶는 끈, 깨진 조각, 전화. 상태는 default, waiting-for-wind, preparing, all-ready, carrying, wind-got-up, tying, fell, clear-first, bleeding, hospital, calling, pressing, closed, offline. 떨어지는 유리는 놓는다.",
      source: 'mobile/PaneCarry.tsx',
      Demo: PaneCarryDemo,
    },
    {
      id: "glass-rack",
      name: "유리 세워 두기",
      english: "Glass rack",
      description: "여러 장의 유리가 앞으로 넘어져 사람이 깔리는 일을 막는다.",
      behavior: ["기울기는 안 잼에서 시작하고, 재기 전에는 다음으로 갈 수 없다.", "정한 도보다 서 있거나 누웠으면 바로잡게 하고, 바로잡은 다음에는 다시 잰다.", "바닥과 바퀴, 묶은 끈, 양쪽 무게, 앞에 선 분을 다 봐야 뺀다.", "맨 앞 한 장만 양 끝에서 빼고, 뒤의 것을 꺼내려고 여러 장을 손으로 받치지 않게 한다.", "기울어지거나 넘어졌다는 단추를 모든 차례에 둔다.", "누르면 받치지 말고 비키게 하고, 깔린 분이 있는지 묻는다.", "있거나 모르겠으면 전화하고, 서 있는 유리를 묶은 다음 함께 들어내게 한다.", "한 분을 맡긴 다음에도 더 있는지 묻는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "도, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "기울기는", label: "재고 나서 뺌" }, { value: "넘어지면", label: "안 받치고 비킴" }],
      a11y: ["잰 기울기, 바로잡아야 하는지, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "유리 세워 두기(Glass rack): 받침대, 기댄 유리, 기울기, 묶은 끈, 바퀴, 빼는 분, 깔린 분, 전화. 상태는 default, too-upright, good-lean, leans-too-far, setting-right, checking, may-take-one, taking-one, tipping, someone-under, clear-first, bleeding, hospital, calling, pressing, closed, offline. 끝에 서서 맨 앞 한 장만 뺀다.",
      source: 'mobile/GlassRack.tsx',
      Demo: GlassRackDemo,
    },
    {
      id: "sucker-lift",
      name: "흡착기로 들기",
      english: "Sucker lift",
      description: "젖거나 갈라진 흡착기가 빠져 유리가 발 위로 떨어지는 일을 막는다.",
      behavior: ["고무나 유리가 젖었거나 먼지가 있거나 갈라졌거나 모르겠으면 닦고 말린 다음 다시 묻는다.", "갈라졌거나 굳은 고무는 쓰지 않는다.", "빨간 줄, 적힌 무게, 매끈한 면, 아래의 발과 손을 다 봐야 든다.", "드는 동안 한 분은 줄만 본다.", "줄이 보이면 바로 내려놓고 다시 누르게 하고, 든 채로 누르게 하지 않는다.", "줄이 또 보이거나 모르겠으면 그 흡착기를 쓰지 않는다.", "미끄러지거나 떨어졌으면 놓고 물러나게 하고 맞은 분이 있는지 묻는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "빨간 줄이 보이면", label: "바로 내려놓음" }, { value: "고무와 유리는", label: "닦고 말림" }],
      a11y: ["들어도 되는지, 빨간 줄이 보이는지, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "흡착기로 들기(Sucker lift): 흡착기, 고무, 손잡이, 빨간 줄, 적힌 무게, 유리, 깨진 조각, 전화. 상태는 default, wiping, not-used, checking, may-lift, lifting, red-line-shows, fell, clear-first, bleeding, hospital, calling, pressing, closed, offline. 줄이 보이면 바로 내려놓는다.",
      source: 'mobile/SuckerLift.tsx',
      Demo: SuckerLiftDemo,
    },
    {
      id: "sash-hang",
      name: "창짝 달기",
      english: "Sash hang",
      description: "일하는 분이 창밖으로 떨어지거나, 창짝이 아래 사람 위로 떨어지는 일을 막는다.",
      behavior: ["사람이나 창짝이 밖으로 떨어질 수 있거나 모르겠으면 안전대를 건 다음에 창가로 가게 한다.", "창틀과 난간에는 걸지 않는다.", "걸 데가 없으면 그날은 달지 않는다.", "아래에 지나갈 분이 있거나 모르겠으면 줄을 치고 한 분이 지킨다.", "창짝을 묶은 끈, 두 분, 바람, 창가의 의자를 다 봐야 든다.", "끼운 다음에는 두 손으로 들어 보고, 빠질 것 같으면 다시 끼운다.", "창짝이 떨어졌으면 아래에 맞은 분이 있는지 묻고, 한 분을 맡긴 다음에도 더 있는지 묻는다.", "사람이 떨어졌다는 단추를 두고, 누르면 움직이지 않게 하고 전화한다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "걸 데가 없으면", label: "안 닮" }, { value: "끼운 다음에는", label: "들어 봄" }],
      a11y: ["창가로 가도 되는지, 본 것과 남은 것의 수, 창짝이 빠지는지를 이어 읽는다."],
      prompt: "창짝 달기(Sash hang): 건물, 창틀, 창짝, 안전대와 걸 데, 아래를 막은 줄, 지키는 분, 빠짐 막이, 떨어진 창짝, 전화. 상태는 default, hooking-on, nothing-to-hook, asking-below, roping-off, checking, may-hang, hanging, can-it-come-out, sash-fell, looked-at-first, bleeding, hospital, calling, pressing, closed, offline. 걸 데가 없으면 그날은 달지 않는다.",
      source: 'mobile/SashHang.tsx',
      Demo: SashHangDemo,
    },
    {
      id: "shard-stuck",
      name: "유리가 박혔을 때",
      english: "Shard stuck",
      description: "박힌 유리를 뽑아 피가 쏟아지거나, 유리를 눌러 더 깊이 들어가는 일을 막는다.",
      behavior: ["눈, 목, 가슴, 배에 박혔거나 모르겠으면 빼지 않고 바로 전화한다.", "아니면 유리 위가 아니라 양옆을 누르게 한다.", "피가 안 멈추거나 모르겠으면 전화한다.", "피가 멈추면 만 천을 양옆에 대고, 붕대를 둘레에 감고, 반지와 시계를 빼고, 다른 분이 운전해야 병원으로 간다.", "얕아 보여도 병원에 가게 한다.", "유리가 벌써 빠졌다는 단추를 두고, 누르면 피 나는 데를 누르게 한다.", "병원에 다녀온 다음에는 아직 찌르거나 붓거나 저린지 묻는다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "박힌 유리는", label: "안 뺌" }, { value: "누르는 데는", label: "유리의 양옆" }],
      a11y: ["어디를 눌러야 하는지, 지금 전화해야 하는지, 한 것과 남은 것의 수를 이어 읽는다."],
      prompt: "유리가 박혔을 때(Shard stuck): 다친 분, 박힌 유리, 양옆을 누르는 손, 만 천, 붕대, 병원, 전화. 상태는 default, pressing-beside, padding, may-go, emergency-room, asking-at-home, glass-came-out, hospital, calling, pressing, closed, offline. 유리를 그대로 두고 양옆을 누른다.",
      source: 'mobile/ShardStuck.tsx',
      Demo: ShardStuckDemo,
    },
    {
      id: "shard-sweep",
      name: "깨진 유리 치우기",
      english: "Shard sweep",
      description: "맨발로 조각을 밟거나, 틀에 남은 유리가 숙인 머리 위로 떨어지는 일을 막는다.",
      behavior: ["아이, 동물, 맨발인 분이 가까이 있거나 모르겠으면 비키게 한다.", "틀에 남은 유리가 있거나 모르겠으면 옆에 서서 위에서부터 떼게 한다.", "장갑과 신발, 보안경, 단단한 상자, 선풍기를 다 봐야 치운다.", "큰 조각부터 줍고 쓴 다음, 바닥에 불빛을 비스듬히 비춰 반짝이는지 묻는다.", "반짝이거나 모르겠으면 다시 쓴다.", "상자에는 깨진 유리라고 적고, 버리는 데는 구청에 물어보게 한다.", "눈에 들어갔으면 빼거나 비비지 않고 안과에 간다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "틀에 남은 조각은", label: "위에서부터" }, { value: "마지막에는", label: "불빛으로 확인" }],
      a11y: ["지금 치워도 되는지, 본 것과 남은 것의 수, 조각이 남았는지를 이어 읽는다."],
      prompt: "깨진 유리 치우기(Shard sweep): 깨진 유리, 가까이 있는 분, 틀에 남은 조각, 장갑, 빗자루, 불빛, 단단한 상자, 적은 글, 전화. 상태는 default, leaving, asking-above, taking-down, checking, may-clear, sweeping, looking-with-light, boxing, something-in-eye, bleeding, hospital, calling, pressing, closed, offline. 단단한 상자에 담고 적어 둔다.",
      source: 'mobile/ShardSweep.tsx',
      Demo: ShardSweepDemo,
    },
    {
      id: "fog-pane",
      name: "유리 사이 김",
      english: "Fog pane",
      description: "닦아서 안 없어지는 김을 계속 닦거나, 창 전체를 괜히 바꾸는 일을 막는다.",
      behavior: ["양쪽을 닦아도 그대로이거나 모르겠으면 유리 사이의 김으로 보고, 유리만 바꿀 수 있는지 보게 한다.", "크기, 유리 두 장과 사이 두께, 강화유리 표시, 단 날과 보증을 다 봐야 주문한다.", "방 안쪽이면 날마다 바람을 통하게 하고 날을 센다.", "정한 날이 지나도 됐다고 하지 않고 말랐는지 묻는다.", "아직 젖거나 곰팡이가 있거나 모르겠으면 물이 들어오는 데를 보고 다시 센다.", "밖에만 맺혔으면 바꿀 것이 없다고 말한다.", "금이 갔다는 단추를 두고, 누르면 안쪽에 테이프를 붙이고 비키게 한 다음 새 유리를 잰다.", "잘못 눌렀으면 누른 차례로 돌아간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "날수, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "유리 사이의 김은", label: "닦아서 안 없어짐" }, { value: "방 안쪽은", label: "바람을 통하고 다시 봄" }],
      a11y: ["김이 어디에 있는지, 무엇을 바꿔야 하는지, 지난 날을 이어 읽는다."],
      prompt: "유리 사이 김(Fog pane): 두 장의 유리, 사이의 물방울, 잰 수, 바람, 지난 날, 창틀의 물, 금 간 유리, 전화. 상태는 default, between-panes, measuring, may-order, asking-side, outside-only, airing, dry-yet, water-comes-in, cracked, bleeding, hospital, calling, pressing, closed, offline. 유리만 바꾸는 값도 함께 말한다.",
      source: 'mobile/FogPane.tsx',
      Demo: FogPaneDemo,
    },
  ],
} satisfies KitGroup;
