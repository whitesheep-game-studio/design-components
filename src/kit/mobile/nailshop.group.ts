import type { KitGroup } from '../types';
import { Demo as NailLookDemo } from './NailLook';
import { Demo as TipShapeDemo } from './TipShape';
import { Demo as FileDepthDemo } from './FileDepth';
import { Demo as SoakWaitDemo } from './SoakWait';
import { Demo as GelEdgeDemo } from './GelEdge';
import { Demo as LampPullDemo } from './LampPull';
import { Demo as NickStopDemo } from './NickStop';
import { Demo as FootAskDemo } from './FootAsk';

// 네일숍: WSDS 1.76.0 명세 예제.
export default {
  platform: 'mobile',
  group: '네일숍',
  order: 150,
  items: [
    {
      id: "nail-look",
      name: "손톱 먼저 보기",
      english: "Nail look",
      description: "아픈 손톱을 젤로 덮어 병을 늦게 알게 되는 일을 막는다.",
      behavior: ["손톱을 하나씩 짚고 보이는 것을 고르게 한다.", "얇으면 짧게 하고 갈지 않게 한다.", "초록빛이나 검은 줄이 보이거나 붓고 아프면 그 손톱은 비워 두고 덮는 길을 두지 않는다.", "병의 이름을 말하거나 괜찮다고 말하지 않고 병원에 가 보라고만 한다.", "비워 둔 손톱은 점선으로 남긴다.", "한 손톱이 아파도 손님을 돌려보내지 않고 나머지 손톱은 묻고 한다.", "볼 것과 말은 앱이 넘긴다."],
      specs: [{ value: "검은 줄이 있으면", label: "비워 두고 병원에 가 보라고 함" }, { value: "병의 이름은", label: "말하지 않음" }],
      a11y: ["몇 번째 손톱인지와 보이는 것, 비워 둘 손톱의 수를 이어 읽는다."],
      prompt: "손톱 먼저 보기(Nail look): 손가락 다섯, 지금 보는 손톱, 본 손톱, 비워 둘 손톱, 얇음, 초록빛, 검은 줄, 붓고 아픔, 병원에 가 보라는 말. 상태는 default, looking, thin, green, dark-line, sore, all-seen, offline. 이상한 손톱은 비워 둔다.",
      source: 'mobile/NailLook.tsx',
      Demo: NailLookDemo,
    },
    {
      id: "tip-shape",
      name: "손톱 끝 모양 고르기",
      english: "Tip shape",
      description: "긴 끝이 부러지거나 눈과 아기를 긁는 일을 줄인다.",
      behavior: ["둥근 것, 네모, 타원, 뾰족한 것을 그림으로 고르고 길이를 조금씩 늘리게 한다.", "정한 길이를 넘으면 부러지기 쉽다고 쓰고 시작하지 않는다.", "렌즈를 끼거나 아기를 안거나 장갑을 끼고 일하면 길이의 끝을 줄이고 뾰족한 것을 고르지 않게 한다.", "길수록 가장 두꺼운 자리를 옆모습에 보인다.", "열 손톱을 다 하기 전에 한 손톱만 해 보고 손님에게 묻는다.", "어떤 모양이 더 예쁘다고 말하지 않는다.", "길이의 끝은 앱이 넘긴다."],
      specs: [{ value: "정한 길이를 넘으면", label: "시작하지 않음" }, { value: "다 하기 전에", label: "한 손톱만 먼저" }],
      a11y: ["끝 모양과 길이, 정한 길이를 이어 읽는다."],
      prompt: "손톱 끝 모양 고르기(Tip shape): 손톱 앞모습, 끝 모양 넷, 길이, 길이의 끝, 옆모습, 가장 두꺼운 자리, 자주 하는 일, 한 손톱 먼저, 다 하기. 상태는 default, picking, too-long, too-sharp, one-first, changed-mind, all, offline. 한 손톱만 먼저 해 본다.",
      source: 'mobile/TipShape.tsx',
      Demo: TipShapeDemo,
    },
    {
      id: "file-depth",
      name: "젤 갈아 내기",
      english: "File depth",
      description: "손톱까지 갈아 얇아지고 아픈 일을 막는다.",
      behavior: ["위에서부터 겹을 그리고 간 만큼 비운다.", "한 겹을 갈 때마다 가루를 털고 보게 한다.", "밑 젤이 보이면 더 가는 단추를 없앤다.", "손님이 뜨겁다고 하면 바로 떼고 식은 다음에 이어 간다.", "손톱이 보이면 그 손톱은 그만 갈고 오늘 젤을 올리지 않는다.", "몇 번 도는지를 정해 주지 않고 기계와 비트의 설명서를 보게 한다.", "겹의 수는 앱이 넘긴다."],
      specs: [{ value: "밑 젤이 보이면", label: "멈춤" }, { value: "뜨겁다고 하면", label: "바로 떼고 쉼" }],
      a11y: ["간 겹과 남은 겹, 지금 할 일을 이어 읽는다."],
      prompt: "젤 갈아 내기(File depth): 젤의 겹, 도는 비트, 간 겹, 남길 밑 젤, 손톱, 뜨거움, 손톱이 보임, 쉬기. 상태는 default, filing, hot, resting, base-left, nail-showing, offline. 밑 젤을 얇게 남긴다.",
      source: 'mobile/FileDepth.tsx',
      Demo: FileDepthDemo,
    },
    {
      id: "soak-wait",
      name: "젤 불려 떼기",
      english: "Soak wait",
      description: "덜 불린 젤을 뜯어 손톱 겉이 같이 벗겨지는 일을 막는다.",
      behavior: ["살에 크림을 바르고, 손톱만 한 솜을 올리고, 감싼 것을 본 다음에 시간을 센다.", "정한 시간이 차기 전에는 밀어 보는 단추를 열지 않는다.", "저절로 밀리면 떼고, 안 밀리면 긁지 않고 더 불린다.", "정한 번만큼 불려도 안 되면 뜯지 않고 짧게 잘라 길러 낸다.", "따갑다고 하면 바로 풀고 물로 씻는다.", "끝나면 기름을 바르게 한다.", "시간과 번은 앱이 넘긴다."],
      specs: [{ value: "안 밀리면", label: "긁지 않고 더 불림" }, { value: "따가우면", label: "바로 풀고 씻음" }],
      a11y: ["지난 시간과 정한 시간, 지금 할 일을 이어 읽는다."],
      prompt: "젤 불려 떼기(Soak wait): 감싼 손가락, 살에 바른 크림, 불리는 시간, 밀어 보기, 더 불리기, 따가움, 씻기, 기름 바르기. 상태는 default, covering, soaking, ready, stuck, stinging, grown-out, off, offline. 안 밀리면 더 불린다.",
      source: 'mobile/SoakWait.tsx',
      Demo: SoakWaitDemo,
    },
    {
      id: "gel-edge",
      name: "젤이 살에 안 닿게 바르기",
      english: "Gel edge",
      description: "덜 굳은 젤이 살에 닿아 알레르기가 생기는 일을 줄인다.",
      behavior: ["장갑을 끼고 램프가 젤과 맞는 것인지 본 다음에 바르게 한다.", "젤과 살 사이의 틈을 그림과 수로 보인다.", "닿으면 굽는 단추를 없애고 먼저 닦게 한다.", "틈이 정한 수보다 좁아도 굽지 않는다.", "손님이나 바르는 사람이 가렵거나 빨개지면 지우고 오늘은 멈춘다.", "다음에도 같은 젤을 쓰지 않게 하고 병원에 가 보라고 한다.", "알레르기가 아니라고 말하지 않는다.", "틈은 앱이 넘긴다."],
      specs: [{ value: "살에 닿았으면", label: "굽기 전에 닦음" }, { value: "가렵다고 하면", label: "지우고 멈춤" }],
      a11y: ["틈과 남길 틈, 닿은 것을 이어 읽는다."],
      prompt: "젤이 살에 안 닿게 바르기(Gel edge): 손톱 앞모습, 바른 젤, 살과의 틈, 남길 틈, 닿은 자리, 장갑, 닦기, 가려움, 지우고 멈추기. 상태는 default, checks-left, painting, touching, wiped, clear-gap, itching, offline. 닿은 것은 굽기 전에 닦는다.",
      source: 'mobile/GelEdge.tsx',
      Demo: GelEdgeDemo,
    },
    {
      id: "lamp-pull",
      name: "램프에 굽기",
      english: "Lamp pull",
      description: "뜨거운 것을 참다가 손톱 밑이 데는 일을 막는다.",
      behavior: ["겹과 지난 시간을 함께 보이고 정한 시간이 차야 다음 겹으로 간다.", "뜨겁다는 단추를 늘 두고 누르면 손부터 빼게 한다.", "손님이 이제 안 뜨겁다고 한 다음에 남은 시간만 굽는다.", "같은 겹에서 정한 번만큼 뜨거우면 더 굽지 않고 닦아 낸 다음 얇게 다시 바른다.", "참으라고 쓰지 않는다.", "겹과 시간은 앱이 램프와 젤의 설명서대로 넘긴다."],
      specs: [{ value: "뜨겁다고 하면", label: "손부터 뺌" }, { value: "또 뜨거우면", label: "얇게 다시 바름" }],
      a11y: ["몇 번째 겹인지와 지난 시간을 이어 읽는다.", "뜨겁다고 누르면 손을 빼라고 바로 읽는다."],
      prompt: "램프에 굽기(Lamp pull): 램프, 넣은 손, 지난 시간, 정한 시간, 겹, 뜨거움, 손 빼기, 이어 굽기, 얇게 다시 바르기. 상태는 default, in-lamp, hot, pulled, cooled, too-thick, coat-done, all-done, offline. 뜨거우면 바로 뺀다.",
      source: 'mobile/LampPull.tsx',
      Demo: LampPullDemo,
    },
    {
      id: "nick-stop",
      name: "피가 났을 때",
      english: "Nick stop",
      description: "피 묻은 도구를 다음 손님에게 쓰는 일을 막는다.",
      behavior: ["피가 나면 하던 것을 멈추고 단계를 하나씩만 연다.", "장갑을 끼고, 흐르는 물에 씻고, 새 수건으로 누르고, 소독하고 밴드를 붙이고, 닿은 도구를 따로 둔다.", "눌러도 안 멎으면 누른 채로 병원에 가게 한다.", "도구를 따로 두기 전에는 끝났다고 하지 않는다.", "한 번 쓰는 것은 버리고 다시 쓰는 것은 씻어서 소독한다.", "그 손가락은 오늘 더 하지 않는다.", "작은 상처라고 말하지 않고 먼저 미안하다고 말하게 한다.", "단계는 앱이 넘긴다."],
      specs: [{ value: "안 멎으면", label: "누른 채로 병원에" }, { value: "닿은 도구는", label: "따로 두고 씻어 소독" }],
      a11y: ["몇 번째 단계인지와 할 일을 이어 읽는다."],
      prompt: "피가 났을 때(Nick stop): 피가 난 손가락, 다섯 단계, 지금 할 것, 안 멎음, 병원, 따로 둔 도구, 버릴 것. 상태는 default, gloves, washing, pressing, covering, tools-apart, still-bleeding, closed, offline. 닿은 도구를 따로 둔다.",
      source: 'mobile/NickStop.tsx',
      Demo: NickStopDemo,
    },
    {
      id: "foot-ask",
      name: "발 하기 전에 묻기",
      english: "Foot ask",
      description: "느낌이 둔한 발을 데거나 상처에 균이 들어가는 일을 막는다.",
      behavior: ["상처, 느낌, 당뇨, 약을 하나씩 묻고 대답을 다른 손님이 들리게 읽지 않는다.", "상처가 있으면 오늘은 발을 하지 않고, 느낌이 둔하면 발을 보는 병원에 먼저 가 보라고 한다.", "당뇨가 있거나 피가 잘 안 멎는 약을 먹으면 칼과 강판을 쓰지 않고 줄로만 한다.", "약을 끊으라고 말하지 않는다.", "물은 손님에게 묻지 않고 온도계로 재며 정한 온도보다 뜨거우면 담그지 않는다.", "물을 것과 온도는 앱이 넘긴다."],
      specs: [{ value: "상처가 있으면", label: "오늘은 하지 않음" }, { value: "물은", label: "온도계로 잼" }],
      a11y: ["몇 번째 물음인지와 지금 정한 것을 이어 읽는다."],
      prompt: "발 하기 전에 묻기(Foot ask): 발 그림, 상처, 둔한 느낌, 당뇨, 피가 잘 안 멎는 약, 살살 하기, 안 하기, 물 온도, 정한 온도. 상태는 default, asking, wound, numb, gentle, water-hot, water-ready, soaking, offline. 온도계로 재고 담근다.",
      source: 'mobile/FootAsk.tsx',
      Demo: FootAskDemo,
    },
  ],
} satisfies KitGroup;
