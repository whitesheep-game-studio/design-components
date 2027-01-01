import type { KitGroup } from '../types';
import { Demo as HomeEmptyDemo } from './HomeEmpty';
import { Demo as FlameOffDemo } from './FlameOff';
import { Demo as SplashWashDemo } from './SplashWash';
import { Demo as BaitCountDemo } from './BaitCount';
import { Demo as TrapTallyDemo } from './TrapTally';
import { Demo as GapCloseDemo } from './GapClose';
import { Demo as DryEnterDemo } from './DryEnter';
import { Demo as NestBackDemo } from './NestBack';

// 해충 방역: WSDS 1.80.0 명세 예제.
export default {
  platform: 'mobile',
  group: '해충 방역',
  order: 154,
  items: [
    {
      id: "home-empty",
      name: "집 비우고 뿌리기",
      english: "Home empty",
      description: "집에 남은 아기나 동물이 약을 마시는 일을 막는다.",
      behavior: ["모두 나갔는지부터 묻는다.", "못 나가는 분이 있으면 오늘은 뿌리지 않고 먹이약과 끈끈이로 바꾼다.", "모두 나갔으면 어항, 먹을 것과 그릇, 장난감과 이불을 보고 나서야 뿌리기를 연다.", "뿌리는 동안 누가 들어왔다는 단추를 늘 두고 누르면 멈추고 함께 나가게 한다.", "잠깐이면 된다고 집에 남게 하지 않는다.", "볼 것은 앱이 넘긴다."],
      specs: [{ value: "못 나가는 분이 있으면", label: "뿌리지 않음" }, { value: "누가 들어오면", label: "멈추고 함께 나감" }],
      a11y: ["집에 남은 사람이 있는지, 어항과 먹을 것을 덮었는지를 이어 읽는다."],
      prompt: "집 비우고 뿌리기(Home empty): 집 안, 남은 사람, 강아지, 어항, 그릇, 문, 볼 것 셋, 들어온 사람. 상태는 default, asking, staying, readying, ready, spraying, came-back, offline. 못 나가는 분이 있으면 다른 방법으로 바꾼다.",
      source: 'mobile/HomeEmpty.tsx',
      Demo: HomeEmptyDemo,
    },
    {
      id: "flame-off",
      name: "불씨 끄고 뿌리기",
      english: "Flame off",
      description: "뿌린 약에 불이 붙어 집이 타는 일을 막는다.",
      behavior: ["가스레인지, 보일러, 저절로 켜지는 기계를 끈 것을 하나씩 본다.", "다 끄기 전에는 약통 수로 가지 못하게 한다.", "방에 맞는 통 수를 넘으면 뿌리기를 막는다.", "뿌린 다음에는 스위치를 만지지 않고 나가게 한다.", "가스 냄새가 난다는 단추는 뿌리기 전 내내 둔다.", "가스 냄새가 나면 뿌리지 않고 아무 스위치도 만지지 않은 채 나가서 전화한다.", "불꽃이 보이면 끄려 하지 않고 나간다.", "통 수는 앱이 약의 설명서로 넘긴다."],
      specs: [{ value: "불씨가 남았으면", label: "뿌리지 못함" }, { value: "정한 통 수를 넘으면", label: "줄여야 열림" }],
      a11y: ["끈 불씨의 수, 놓은 약통과 방에 맞는 통 수를 이어 읽는다."],
      prompt: "불씨 끄고 뿌리기(Flame off): 가스레인지, 보일러, 냉장고, 약통, 방에 맞는 통 수, 떠 있는 약, 불꽃, 가스 냄새. 상태는 default, looking, looked, too-many, right, sprayed, gas-smell, caught-fire, offline. 저절로 켜지는 기계까지 끈다.",
      source: 'mobile/FlameOff.tsx',
      Demo: FlameOffDemo,
    },
    {
      id: "splash-wash",
      name: "약이 튀었을 때",
      english: "Splash wash",
      description: "씻기를 미루다 눈과 살이 상하는 일을 막는다.",
      behavior: ["어디에 닿았는지만 묻고 바로 할 일을 가장 크게 보인다.", "눈은 흐르는 물에 눈꺼풀을 열고 씻고, 살은 옷을 벗고 씻는다.", "정한 시간이 되기 전에는 다 씻었다는 단추를 두지 않고, 숨이 답답하다는 단추는 씻는 동안에도 둔다.", "마셨으면 바깥 공기로 나간다.", "그래도 아프거나 숨이 답답하면 약통을 들고 전화하게 한다.", "안약이나 다른 약을 넣게 하지 않는다.", "토하게 하지 않는다.", "시간은 앱이 약의 설명서로 넘긴다."],
      specs: [{ value: "정한 시간이 안 되면", label: "계속 씻음" }, { value: "그래도 아프면", label: "약통을 들고 전화함" }],
      a11y: ["닿은 곳과 씻은 시간, 정한 시간을 이어 읽는다."],
      prompt: "약이 튀었을 때(Splash wash): 얼굴, 눈, 팔, 흐르는 물, 씻은 시간, 정한 시간, 바깥 공기, 약통의 이름. 상태는 default, asking, eye, skin, washed, breathed, still-hurts, calling, watching, offline. 먼저 씻고 나서 적는다.",
      source: 'mobile/SplashWash.tsx',
      Demo: SplashWashDemo,
    },
    {
      id: "bait-count",
      name: "쥐약 통 세기",
      english: "Bait count",
      description: "남은 쥐약을 아이나 동물이 먹는 일을 막는다.",
      behavior: ["잠기는 통인지, 아이와 동물이 못 닿는지, 그림에 적었는지를 보고 놓는다.", "거둘 때는 하나씩 세고 놓은 수와 같아야 끝낸다.", "모자라면 끝내지 않고 찾게 한다.", "못 찾으면 집에 사는 분께 바로 알린다.", "먹은 것 같으면 아프지 않아도 약 봉투를 들고 전화하게 한다.", "수를 고쳐 맞추게 하지 않는다.", "놓은 수와 번호는 앱이 넘긴다."],
      specs: [{ value: "거둔 수가 모자라면", label: "끝내지 않고 찾음" }, { value: "먹은 것 같으면", label: "약 봉투를 들고 전화함" }],
      a11y: ["놓은 수와 거둔 수, 남은 자리를 이어 읽는다."],
      prompt: "쥐약 통 세기(Bait count): 집 그림, 놓은 통, 거둔 통, 비어 있는 자리, 볼 것 셋, 없어진 통, 약 봉투. 상태는 default, placing, placed, collecting, all-back, missing, eaten, offline. 놓은 자리를 그림에 적는다.",
      source: 'mobile/BaitCount.tsx',
      Demo: BaitCountDemo,
    },
    {
      id: "trap-tally",
      name: "끈끈이 세기",
      english: "Trap tally",
      description: "벌레가 없는 데에 약을 쓰는 일을 막는다.",
      behavior: ["방마다 붙은 수를 세면 가장 많은 방을 먼저 보인다.", "정한 수를 넘으면 약보다 숨은 데와 먹을 것을 먼저 찾게 한다.", "먹이약을 놓은 자리에는 뿌리는 약을 쓰지 않게 한다.", "정한 날 뒤에 다시 세고 모두 0이면 먹이약을 거둔다.", "한 마리도 없으면 약을 쓰지 않고 끈끈이 자리를 옮긴다.", "달력에 맞춰 늘 뿌리게 하지 않는다.", "정한 수와 날은 앱이 넘긴다."],
      specs: [{ value: "가장 많은 방이 있으면", label: "거기부터 놓음" }, { value: "모두 0이면", label: "약을 쓰지 않음" }],
      a11y: ["방 이름과 붙은 수를 차례로 읽고 가장 많은 방을 다시 읽는다."],
      prompt: "끈끈이 세기(Trap tally): 방 넷, 끈끈이, 붙은 수, 가장 많은 방, 정한 수, 먹이약, 다시 셀 날. 상태는 default, none, one-room, many, baited, counting-again, clear, offline. 세어 보고 약을 쓸 곳을 정한다.",
      source: 'mobile/TrapTally.tsx',
      Demo: TrapTallyDemo,
    },
    {
      id: "gap-close",
      name: "틈 막기",
      english: "Gap close",
      description: "쥐가 쏠아 다시 들어오거나 벽 안에 갇히는 일을 막는다.",
      behavior: ["벽 안에서 소리가 나는지부터 묻는다.", "나면 막지 않고 덫으로 먼저 내보낸다.", "조용하면 너비를 잰다.", "좁으면 실리콘, 쥐가 지나가는 너비면 철 수세미와 실리콘, 넓으면 철망이나 철판을 보인다.", "전선이 지나면 철을 밀어 넣지 않고 기사를 부른다.", "종이나 천으로 막게 하지 않는다.", "너비는 앱이 넘긴다."],
      specs: [{ value: "벽 안에서 소리가 나면", label: "막지 않고 덫부터" }, { value: "전선이 지나면", label: "기사를 부름" }],
      a11y: ["틈의 너비와 쥐가 지나가는 너비, 막을 것을 이어 읽는다."],
      prompt: "틈 막기(Gap close): 벽, 틈, 너비, 쥐가 지나가는 너비, 철 수세미, 철망, 벽 안의 소리, 전선. 상태는 default, listening, inside, thin, mouse-size, wide, wire, closed, offline. 쥐가 쏠지 못하는 것으로 막는다.",
      source: 'mobile/GapClose.tsx',
      Demo: GapCloseDemo,
    },
    {
      id: "dry-enter",
      name: "다시 들어가기",
      english: "Dry enter",
      description: "덜 마른 약을 밟거나 마시는 일을 막는다.",
      behavior: ["기다린 시간이 정한 시간이 되면 마스크를 쓴 일하는 사람만 들어가 창을 연다.", "바람을 정한 시간만큼 통하고 바닥이 마른 것을 본 다음에 집 사람을 들인다.", "냄새가 안 난다고 일찍 들이지 않는다.", "어지럽다는 단추는 창을 연 때부터 둔다.", "어지럽다고 하면 모두 나오게 하고 숨이 답답하면 전화한다.", "시간은 앱이 약의 설명서로 넘긴다."],
      specs: [{ value: "정한 시간이 안 되면", label: "문을 열지 않음" }, { value: "어지럽다고 하면", label: "모두 나옴" }],
      a11y: ["기다린 시간과 정한 시간, 창과 바닥이 어떤지를 이어 읽는다."],
      prompt: "다시 들어가기(Dry enter): 닫힌 문, 기다린 시간, 정한 시간, 연 창, 바람 통한 시간, 젖은 바닥, 들어가는 사람. 상태는 default, waiting, can-air, airing, wet-floor, ready, inside, dizzy, offline. 설명서의 시간을 적어 드린다.",
      source: 'mobile/DryEnter.tsx',
      Demo: DryEnterDemo,
    },
    {
      id: "nest-back",
      name: "벌집에서 물러나기",
      english: "Nest back",
      description: "벌에 여러 번 쏘여 숨이 막히는 일을 막는다.",
      behavior: ["벌집의 크기부터 묻는다.", "크거나 모르겠으면 손대지 않고 떨어져서 전화하게 한다.", "작으면 보호복, 물러날 길, 가까이 있는 사람을 보고 나서 시작한다.", "벌이 몰려나온다는 단추를 늘 두고 누르면 머리를 감싸고 정한 거리까지 물러나게 한다.", "엎드리거나 팔을 휘두르게 하지 않는다.", "쏘인 뒤 숨이 답답하거나 어지러우면 바로 전화하고, 아니면 정한 시간만큼 지켜본다.", "거리와 시간은 앱이 넘긴다."],
      specs: [{ value: "벌집이 크면", label: "손대지 않고 전화함" }, { value: "벌이 몰려나오면", label: "정한 거리까지 물러남" }],
      a11y: ["물러난 거리와 정한 거리, 쏘였는지를 이어 읽는다."],
      prompt: "벌집에서 물러나기(Nest back): 처마, 벌집, 나, 정한 거리, 물러난 거리, 나온 벌, 보호복, 쏘인 데. 상태는 default, looking, too-big, dressing, working, swarming, far-enough, hard-to-breathe, watching, offline. 물러날 길을 먼저 본다.",
      source: 'mobile/NestBack.tsx',
      Demo: NestBackDemo,
    },
  ],
} satisfies KitGroup;
