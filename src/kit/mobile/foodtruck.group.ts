import type { KitGroup } from '../types';
import { Demo as GasSwapDemo } from './GasSwap';
import { Demo as EnginePlaceDemo } from './EnginePlace';
import { Demo as PlugSumDemo } from './PlugSum';
import { Demo as TankPairDemo } from './TankPair';
import { Demo as OilRideDemo } from './OilRide';
import { Demo as TruckRoundDemo } from './TruckRound';
import { Demo as LineCutDemo } from './LineCut';
import { Demo as SpotOkDemo } from './SpotOk';

// 푸드트럭: WSDS 1.78.0 명세 예제.
export default {
  platform: 'mobile',
  group: '푸드트럭',
  order: 152,
  items: [
    {
      id: "gas-swap",
      name: "가스통 바꾸기",
      english: "Gas swap",
      description: "새는 가스에 불이 붙는 일을 막는다.",
      behavior: ["불을 끄고 빈 통의 밸브를 잠그고 새 통을 세워 묶은 다음 잇게 한다.", "이은 데에 비눗물을 바르고 불은 끈 채로 밸브를 열어 거품이 커지는지 묻는다.", "밸브를 잠근 채로는 새도 거품이 생기지 않는다.", "커지면 밸브를 잠그고 다시 조여 다시 바른다.", "정한 번만큼 또 새면 쓰지 않고 가스 가게를 부른다.", "냄새가 난다는 단추를 늘 두고 누르면 모두 내려서 멀리 가게 한다.", "전기 스위치를 만지거나 불로 비춰 보게 하지 않는다.", "볼 것과 번수는 앱이 넘긴다."],
      specs: [{ value: "거품이 커지면", label: "밸브를 잠그고 다시 조임" }, { value: "냄새가 나면", label: "모두 내려서 전화" }],
      a11y: ["이은 데의 상태와 할 일을 이어 읽는다.", "냄새가 난다고 누르면 내리라는 말을 바로 읽는다."],
      prompt: "가스통 바꾸기(Gas swap): 새 통, 밸브, 묶은 줄, 호스, 이은 데, 비눗물 거품, 불판, 가스 냄새, 내리기. 상태는 default, ready, soaped, leaking, still-leaking, no-leak, smell, offline. 바꿀 때마다 비눗물을 바른다.",
      source: 'mobile/GasSwap.tsx',
      Demo: GasSwapDemo,
    },
    {
      id: "engine-place",
      name: "발전기 자리",
      english: "Engine place",
      description: "냄새 없는 연기에 사람이 쓰러지거나 뜨거운 발전기에 불이 붙는 일을 막는다.",
      behavior: ["거리와 배기구 방향을 고르게 하고 정한 거리보다 가깝거나 연기가 사람 쪽이면 켜지 못하게 한다.", "트럭이나 천막 안에는 들여놓지 않게 한다.", "기름을 넣으려면 먼저 끄고 정한 시간만큼 식힌다.", "어지럽다는 단추를 켜 있는 동안 늘 두고 누르면 바깥 공기로 데리고 나가고 전화하게 한다.", "연기가 없으니 괜찮다고 말하지 않는다.", "거리와 시간은 앱이 넘긴다."],
      specs: [{ value: "가깝거나 사람 쪽이면", label: "켜지 못함" }, { value: "어지럽다고 하면", label: "바깥으로 나가서 전화" }],
      a11y: ["거리와 정한 거리, 연기가 가는 쪽을 이어 읽는다."],
      prompt: "발전기 자리(Engine place): 트럭, 발전기, 사이 거리, 정한 거리, 배기구 방향, 식힌 시간, 기름 넣기, 어지러운 사람, 바깥 공기. 상태는 default, too-near, toward-people, ready, running, cooling, cool, dizzy, offline. 멀리 두고 빈 쪽으로 돌린다.",
      source: 'mobile/EnginePlace.tsx',
      Demo: EnginePlaceDemo,
    },
    {
      id: "plug-sum",
      name: "전기 나눠 쓰기",
      english: "Plug sum",
      description: "전기가 끊겨 냉장고의 재료가 상하는 일을 막는다.",
      behavior: ["기계를 고를 때마다 더한 전기와 정한 전기를 막대로 보인다.", "넘으면 켜지 못하게 하고 가장 센 것을 먼저 말한다.", "냉장고를 뽑으면 냉장고부터 꽂게 한다.", "센 것부터 하나씩 켜게 한다.", "전기가 끊기면 모두 뽑고 냉장고부터 하나씩 다시 꽂는다.", "발전기가 내는 전기를 다 쓰게 하지 않는다.", "전기의 양은 앱이 넘긴다."],
      specs: [{ value: "정한 전기를 넘으면", label: "센 것을 먼저 끔" }, { value: "전기가 끊기면", label: "냉장고부터 다시 꽂음" }],
      a11y: ["켤 것과 더한 전기, 정한 전기를 이어 읽는다."],
      prompt: "전기 나눠 쓰기(Plug sum): 기계 다섯, 기계마다의 전기, 냉장고, 더한 전기, 정한 전기, 발전기가 내는 전기, 끊긴 전기, 하나씩 켜기. 상태는 default, fits, over, fridge-off, switching-on, tripped, offline. 남는 전기를 먼저 보인다.",
      source: 'mobile/PlugSum.tsx',
      Demo: PlugSumDemo,
    },
    {
      id: "tank-pair",
      name: "물통 둘 보기",
      english: "Tank pair",
      description: "손을 못 씻고 음식을 만들거나 버린 물이 넘치는 일을 막는다.",
      behavior: ["물을 쓰면 깨끗한 물이 줄고 버린 물이 그만큼 느는 것을 함께 보인다.", "깨끗한 물이 손 씻을 만큼만 남으면 음식을 멈추고 채우게 한다.", "버린 물이 정한 양까지 차면 물 쓰기를 멈추고 비우러 가게 한다.", "어디에 버릴지 묻고 빗물받이를 고르면 강으로 흘러간다고 말하고 오수 받는 곳을 찾게 한다.", "기름은 따로 모으게 한다.", "양은 앱이 넘긴다."],
      specs: [{ value: "손 씻을 물만 남으면", label: "음식을 멈추고 채움" }, { value: "버린 물이 차면", label: "오수 받는 곳에 비움" }],
      a11y: ["깨끗한 물과 버린 물의 양, 멈춰야 하는지를 이어 읽는다."],
      prompt: "물통 둘 보기(Tank pair): 깨끗한 물통, 버린 물통, 남길 물, 비우러 갈 양, 물 채우기, 오수 받는 곳, 빗물받이. 상태는 default, flowing, hand-water-low, waste-full, filling, asking-where, storm-drain, offline. 손 씻을 물을 남긴다.",
      source: 'mobile/TankPair.tsx',
      Demo: TankPairDemo,
    },
    {
      id: "oil-ride",
      name: "튀김 기름 식히고 가기",
      english: "Oil ride",
      description: "뜨거운 기름이 쏟아져 데거나 불이 나는 일을 막는다.",
      behavior: ["기름 온도를 막대로 보이고 정한 온도까지 내려가기 전에는 뚜껑을 덮고 떠나지 못하게 한다.", "지금 가야 한다고 하면 다음 자리에 늦는다고 먼저 말하게 한다.", "뚜껑을 잠그고 흔들어 본 다음 움직인다.", "불이 붙으면 물을 뿌리지 말라는 말을 가장 크게 보이고 가스를 잠그고 뚜껑을 덮게 한다.", "덮은 뚜껑은 열지 않는다.", "불이 커지면 모두 내리고 전화한다.", "온도는 앱이 넘긴다."],
      specs: [{ value: "식기 전에는", label: "움직이지 않음" }, { value: "불이 붙으면", label: "물 없이 뚜껑으로 덮음" }],
      a11y: ["기름 온도와 정한 온도, 뚜껑을 이어 읽는다.", "불이 붙었다고 누르면 물을 뿌리지 말라고 바로 읽는다."],
      prompt: "튀김 기름 식히고 가기(Oil ride): 기름 솥, 기름 온도, 정한 온도, 뚜껑, 잠금 고리, 김, 붙은 불, 덮은 뚜껑, 내리기. 상태는 default, hot, cool, in-a-hurry, lid-on, riding, burning, covered, spreading, offline. 식을 때까지 세워 둔다.",
      source: 'mobile/OilRide.tsx',
      Demo: OilRideDemo,
    },
    {
      id: "truck-round",
      name: "떠나기 전 한 바퀴",
      english: "Truck round",
      description: "덮개나 발판을 편 채로 떠나거나 낮은 길에 부딪히는 일을 막는다.",
      behavior: ["한 곳씩 가서 보고 답하게 한다.", "아직이라고 하면 할 일을 크게 보이고 하고 나서야 다음으로 간다.", "마지막에 트럭 뒤에 사람이 없는지 본다.", "다 보면 가는 길의 높이 제한을 넣게 하고 트럭보다 낮거나 같으면 나서지 못하게 한다.", "운전하면서 답하게 하지 않는다.", "볼 곳과 트럭 높이는 앱이 넘긴다."],
      specs: [{ value: "한 곳이라도 안 됐으면", label: "하고 나서 다음으로" }, { value: "길이 트럭보다 낮으면", label: "나서지 못함" }],
      a11y: ["몇 번째 곳인지와 물음을 읽고 높이에서는 트럭과 길의 높이를 이어 읽는다."],
      prompt: "떠나기 전 한 바퀴(Truck round): 가스 밸브, 창문 덮개, 발판, 바퀴 받침, 트럭 뒤의 사람, 트럭 높이, 길의 높이 제한. 상태는 default, looking, not-done, last-spot, too-low, high-enough, leaving, offline. 걸어가서 눈으로 본다.",
      source: 'mobile/TruckRound.tsx',
      Demo: TruckRoundDemo,
    },
    {
      id: "line-cut",
      name: "남은 만큼 줄 알리기",
      english: "Line cut",
      description: "오래 기다린 손님이 빈손으로 가는 일을 막는다.",
      behavior: ["남은 수와 한 사람에 드리는 수로 마지막으로 드리는 분을 세어 그 뒤에 금을 긋는다.", "모자라면 뒤에 선 분께 지금 말하게 한다.", "말한 다음 줄 끝에 팻말을 세운다.", "새로 서는 분께는 바로 말하고 다음에 오는 날과 자리를 알려 준다.", "다 팔리면 창문을 닫기 전에 나가서 말한다.", "더 기다리면 될지도 모른다고 말하지 않는다.", "수는 앱이 넘긴다."],
      specs: [{ value: "남은 것이 모자라면", label: "몇 번째 분까지인지 말함" }, { value: "새로 서는 분께는", label: "다음에 오는 날을 알림" }],
      a11y: ["줄 선 사람과 드릴 수 있는 사람의 수를 이어 읽는다."],
      prompt: "남은 만큼 줄 알리기(Line cut): 줄 선 사람, 남은 수, 한 사람에 드리는 수, 마지막으로 드리는 분, 끊는 금, 팻말, 다음에 오는 날. 상태는 default, enough, short, two-each, told, sign-up, sold-out, offline. 뒤에 선 분께 먼저 말한다.",
      source: 'mobile/LineCut.tsx',
      Demo: LineCutDemo,
    },
    {
      id: "spot-ok",
      name: "자리 허가 보기",
      english: "Spot OK",
      description: "허가 없이 섰다가 벌금을 내거나 소방차 길을 막는 일을 막는다.",
      behavior: ["자리를 누가 내줬는지 먼저 묻는다.", "행사를 여는 곳이나 구청과 공원이면 날짜, 자리 번호, 신고증을 맞춘다.", "아는 사람의 땅이면 땅 주인이 좋다고 해도 구청의 지정을 받게 한다.", "그냥 빈 길가면 팔지 않고 옮기게 한다.", "건물과 정한 거리를 띄워야 세울 수 있다.", "옮겨 달라고 하면 서류를 보이고 다투지 않는다.", "되는 곳인지는 앱이 그 지역의 조례로 넘긴다."],
      specs: [{ value: "아는 사람의 땅이면", label: "구청의 지정을 먼저 받음" }, { value: "건물에 가까우면", label: "정한 거리를 띄움" }],
      a11y: ["자리를 내준 곳과 맞은 서류의 수, 건물과의 거리를 이어 읽는다."],
      prompt: "자리 허가 보기(Spot OK): 자리 허가 서류, 날짜, 자리 번호, 영업 신고증, 아는 사람 땅, 빈 길가, 건물과의 거리, 창문. 상태는 default, asking, papers, needs-permit, not-allowed, too-near, placed, asked-to-move, offline. 서류의 자리 번호를 맞춘다.",
      source: 'mobile/SpotOk.tsx',
      Demo: SpotOkDemo,
    },
  ],
} satisfies KitGroup;
