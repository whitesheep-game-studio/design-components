import type { KitGroup } from '../types';
import { Demo as SlopeOpenDemo } from './SlopeOpen';
import { Demo as KidRideDemo } from './KidRide';
import { Demo as LiftStopDemo } from './LiftStop';
import { Demo as LiftStuckDemo } from './LiftStuck';
import { Demo as BindingSetDemo } from './BindingSet';
import { Demo as SledDownDemo } from './SledDown';
import { Demo as FrostNipDemo } from './FrostNip';
import { Demo as GroomClearDemo } from './GroomClear';

// 스키장: WSDS 1.85.0 명세 예제.
export default {
  platform: 'mobile',
  group: '스키장',
  order: 159,
  items: [
    {
      id: "slope-open",
      name: "슬로프 열기 전에 보기",
      english: "Slope open",
      description: "호스나 정설차가 남아 있는 슬로프에 손님을 들이는 일을 막는다.",
      behavior: ["볼 것을 하나씩 보고 괜찮은지 고칠 것이 있는지 고른다.", "안 본 것은 괜찮다고 하지 않고 안 봄으로 보인다.", "고칠 것이 하나라도 있으면 여는 단추를 두지 않고 줄로 막아 두게 한다.", "고쳤으면 그것을 다시 본다.", "모두 본 다음에 연다.", "연 뒤에도 안개나 바람이 세졌다는 단추를 둔다.", "누르면 들어가는 데를 막고 남은 손님을 내려보내며, 다시 열 때는 처음부터 본다.", "볼 것은 앱이 넘긴다."],
      specs: [{ value: "안 본 것이 있으면", label: "열지 않음" }, { value: "안개가 짙어지면", label: "막고 처음부터 다시 봄" }],
      a11y: ["본 것과 고칠 것, 안 본 것의 수를 이어 읽는다."],
      prompt: "슬로프 열기 전에 보기(Slope open): 슬로프, 덮인 눈, 그물과 매트, 제설기와 호스, 정설차, 막는 줄, 안개와 바람. 상태는 default, unseen, looking, fault-found, fixing, ready, open, weather-closed, offline. 고친 것은 다시 본다.",
      source: 'mobile/SlopeOpen.tsx',
      Demo: SlopeOpenDemo,
    },
    {
      id: "kid-ride",
      name: "아이 리프트 태우기",
      english: "Kid ride",
      description: "아이가 의자에서 미끄러져 떨어지는 일을 막는다.",
      behavior: ["키는 재기 전에 비워 두고, 재지 않았으면 태우는 길을 열지 않는다.", "정한 키보다 작으면 옆에 앉을 어른이 있는지 묻고, 없으면 태우지 않는다.", "앉은 다음에는 등을 붙였는지, 폴을 깔고 앉지 않았는지, 안전바를 내렸는지 본다.", "제대로 못 앉았다는 단추를 앉는 내내 둔다.", "누르면 바로 리프트를 세우고 내려 다시 앉힌다.", "밀어 올려 그대로 보내는 길은 두지 않는다.", "정한 키는 앱이 넘긴다."],
      specs: [{ value: "정한 키보다 작으면", label: "어른이 옆에 앉음" }, { value: "제대로 못 앉았으면", label: "바로 리프트를 세움" }],
      a11y: ["잰 키와 정한 키, 어른이 있는지, 본 것의 수를 이어 읽는다."],
      prompt: "아이 리프트 태우기(Kid ride): 아이, 키 재는 자, 정한 키, 옆에 앉는 어른, 의자, 등받이, 폴, 안전바. 상태는 default, unmeasured, needs-adult, no-adult, seating, seated, not-seated, lift-stopped, offline. 등받이에 등을 붙이게 한다.",
      source: 'mobile/KidRide.tsx',
      Demo: KidRideDemo,
    },
    {
      id: "lift-stop",
      name: "리프트에서 넘어졌을 때",
      english: "Lift stop",
      description: "넘어진 분 위로 의자가 지나가는 일을 막는다.",
      behavior: ["맨 먼저 세우는 단추만 크게 둔다.", "세운 다음에 넘어진 분이 어떤지 묻는다.", "비켜났으면 아래와 위 승강장에 모두 물어 답을 받은 다음에만 다시 움직인다.", "매달려 있으면 잡아당기지 않고 아래에 매트를 깔고 구조요원을 부른다.", "다쳤으면 움직이지 않고 구조요원을 부른다.", "구조요원이 옮긴 다음에야 위아래에 묻는다.", "움직인 뒤에도 다시 세우는 단추를 둔다.", "세우기 전에 까닭을 적게 하지 않는다."],
      specs: [{ value: "넘어지면", label: "먼저 리프트를 세움" }, { value: "다시 움직이기 전에", label: "위아래가 모두 답함" }],
      a11y: ["리프트가 섰는지, 넘어진 분이 어떤지, 답한 승강장을 이어 읽는다."],
      prompt: "리프트에서 넘어졌을 때(Lift stop): 세움 단추, 리프트 의자, 넘어진 분, 매달린 분, 아래 승차장, 위 하차장. 상태는 default, stopped, lying, hanging, hurt, cleared, asking-both, running, offline. 세운 다음에 달려간다.",
      source: 'mobile/LiftStop.tsx',
      Demo: LiftStopDemo,
    },
    {
      id: "lift-stuck",
      name: "멈춘 리프트",
      english: "Lift stuck",
      description: "추운 데에 오래 매달려 있다가 뛰어내리는 일을 막는다.",
      behavior: ["멈추면 까닭을 찾기 전에 손님께 알리는 말부터 보인다.", "앉아 있고 안전바를 내린 채 뛰어내리지 말라는 말이다.", "타고 있는 사람은 세기 전에 비워 두고 0으로 적지 않는다.", "지난 시간이 정한 시간이 되면 곧 고친다고 해도 줄로 내리기 시작하게 한다.", "내려온 수가 탄 수와 같을 때만 끝난다.", "뛰어내리려는 분이 있다는 단추를 늘 두고, 누르면 그분께 바로 말하고 그 의자부터 내린다.", "지난 시간은 앱이 시계로 세어 넘기고, 더하고 빼는 단추는 고칠 때만 쓴다.", "정한 시간은 앱이 넘긴다."],
      specs: [{ value: "정한 시간이 되면", label: "고치는 중이어도 줄로 내림" }, { value: "탄 수를 모르면", label: "끝났다고 하지 않음" }],
      a11y: ["지난 시간과 정한 시간, 탄 수와 내려온 수를 이어 읽는다."],
      prompt: "멈춘 리프트(Lift stuck): 멈춘 리프트, 타고 있는 손님의 수, 알리는 말, 지난 시간, 정한 시간, 내려온 손님. 상태는 default, not-told, waiting, uncounted, time-up, lowering, all-down, running-again, jumping, offline. 까닭을 몰라도 먼저 알린다.",
      source: 'mobile/LiftStuck.tsx',
      Demo: LiftStuckDemo,
    },
    {
      id: "binding-set",
      name: "바인딩 맞추기",
      english: "Binding set",
      description: "남의 값으로 맞춰 넘어져도 스키가 안 풀리는 일을 막는다.",
      behavior: ["몸무게와 부츠 길이를 재고 나이를 고르기 전에는 값을 보이지 않는다.", "하나가 바뀌면 값을 다시 찾고 맞춘 표시를 지운다.", "표에 없는 몸무게면 짐작하지 않고 그 표를 쓰지 않게 한다.", "값은 왼쪽과 오른쪽의 앞뒤 네 곳에 모두 맞춘 다음에만 스키를 드린다.", "손님이 더 세게 해 달라고 해도 올리는 단추를 두지 않는다.", "드린 다음에는 넘어졌는데 안 풀렸다는 단추와 저절로 풀렸다는 단추를 둔다.", "누르면 그 스키를 더 타지 않게 하고 처음부터 다시 잰다.", "표는 앱이 넘긴다."],
      specs: [{ value: "하나라도 안 쟀으면", label: "값을 보이지 않음" }, { value: "안 풀렸다고 하면", label: "그 스키를 더 타지 않음" }],
      a11y: ["몸무게와 부츠 길이, 나이, 찾은 값, 맞춘 곳의 수를 이어 읽는다."],
      prompt: "바인딩 맞추기(Binding set): 스키, 바인딩, 부츠 길이, 몸무게, 나이, 표의 값, 앞과 뒤, 손님이 되돌아온 스키. 상태는 default, unmeasured, off-chart, value-shown, setting, set, came-loose, did-not-release, offline. 부츠 길이를 직접 잰다.",
      source: 'mobile/BindingSet.tsx',
      Demo: BindingSetDemo,
    },
    {
      id: "sled-down",
      name: "다친 분 썰매로 옮기기",
      english: "Sled down",
      description: "다친 분 위로 다른 손님이 덮치거나 목이 꺾이는 일을 막는다.",
      behavior: ["먼저 다친 분 위쪽에 스키를 엇갈려 세워 막게 한다.", "목이나 등이 아픈지, 손발이 저린지 묻는다.", "그렇거나 모르겠으면 머리를 잡고 백보드에 묶게 한다.", "무전으로 곳과 상태를 알리고 띠를 모두 맨 다음에 내려간다.", "가파르면 두 사람이 잡게 한다.", "대답이 없다는 단추를 넘길 때까지 늘 둔다.", "누르면 숨을 쉬는지 묻고, 모르겠다는 답은 안 쉬는 것으로 본다.", "숨을 쉬면 목을 다친 것으로 보고 하던 차례로 돌아간다.", "가슴을 누르는 일은 다시 숨을 쉬거나 구급대에 맡길 때 끝난다."],
      specs: [{ value: "목이 아프거나 모르면", label: "머리를 잡고 백보드에 묶음" }, { value: "대답이 없으면", label: "숨부터 봄" }],
      a11y: ["지금 할 일과 목을 다쳤는지, 맨 띠의 수를 이어 읽는다."],
      prompt: "다친 분 썰매로 옮기기(Sled down): 다친 분, 위쪽에 세운 스키, 목과 허리, 백보드, 무전, 구조 썰매, 묶는 띠, 구급차. 상태는 default, guarded, asking, neck-hurt, radioed, strapped, going-down, handed-over, silent, pressing, offline. 모르면 목을 다친 것으로 본다.",
      source: 'mobile/SledDown.tsx',
      Demo: SledDownDemo,
    },
    {
      id: "frost-nip",
      name: "언 손발 녹이기",
      english: "Frost nip",
      description: "언 손을 눈으로 문지르거나 뜨거운 물에 데는 일을 막는다.",
      behavior: ["아직 밖이면 녹이지 않고 마른 것으로 감싸 안으로 가게 한다.", "하얗고 딱딱하거나 물집이 있으면 감싸서 병원으로 가게 한다.", "물의 온도는 재기 전에 비워 두고, 맞는 온도일 때만 담그기를 연다.", "물이 식었다고 하면 온도를 비우고 다시 잰다.", "정한 시간이 되면 빛깔과 느낌이 돌아왔는지 묻고, 안 돌아왔으면 병원으로 간다.", "말이 어눌하거나 졸린다는 단추를 모든 단계에 두고, 누르면 바로 119에 전화하고 젖은 옷을 갈아입혀 덮게 한다.", "문지르거나 난로에 대는 길은 두지 않는다.", "지난 시간은 앱이 시계로 세어 넘기고, 더하고 빼는 단추는 고칠 때만 쓴다."],
      specs: [{ value: "아직 밖이면", label: "녹이지 않고 안으로 감" }, { value: "말이 어눌하면", label: "바로 119" }],
      a11y: ["물의 온도와 맞는 온도, 담근 시간을 이어 읽는다."],
      prompt: "언 손발 녹이기(Frost nip): 언 손, 하얀 살, 물 온도, 맞는 온도, 담근 시간, 마른 천, 병원, 구급차. 상태는 default, still-outside, unmeasured, too-hot, too-cool, soaking, asking-again, recovered, clinic, slurred-speech, offline. 따뜻한 물의 온도를 잰다.",
      source: 'mobile/FrostNip.tsx',
      Demo: FrostNipDemo,
    },
    {
      id: "groom-clear",
      name: "정설차 나가기 전에",
      english: "Groom clear",
      description: "어두운 데서 정설차의 당김줄에 사람이 걸리는 일을 막는다.",
      behavior: ["구역을 위에서부터 하나씩 훑어 내려오며 아무도 없는지 적는다.", "안 훑은 구역은 비었다고 하지 않는다.", "사람이 있으면 함께 내려가고 그 구역을 다시 훑는다.", "모두 훑은 다음 위와 아래를 줄로 막고 당김줄을 쓴다는 표지를 세워야 정설차가 나간다.", "나간 뒤에는 사람이 보인다는 단추를 늘 크게 둔다.", "누르면 정설차와 당김줄을 바로 세운다.", "그 사람이 나간 다음에는 이어서 하지 않고 모든 구역을 처음부터 다시 훑는다.", "구역은 앱이 넘긴다."],
      specs: [{ value: "안 훑은 구역이 있으면", label: "나가지 않음" }, { value: "사람이 보이면", label: "세우고 처음부터 다시 훑음" }],
      a11y: ["훑은 구역과 안 훑은 구역의 수, 막은 곳을 이어 읽는다."],
      prompt: "정설차 나가기 전에(Groom clear): 슬로프 구역, 훑어본 구역, 위아래 막는 줄, 정설차, 당김줄, 남은 사람. 상태는 default, unswept, sweeping, person-found, closing, closed, grooming, person-on-slope, offline. 사람이 보이면 먼저 세운다.",
      source: 'mobile/GroomClear.tsx',
      Demo: GroomClearDemo,
    },
  ],
} satisfies KitGroup;
