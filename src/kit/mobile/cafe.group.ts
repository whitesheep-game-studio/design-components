import type { KitGroup } from '../types';
import { Demo as EspressoDialDemo } from './EspressoDial';
import { Demo as DrinkBuildDemo } from './DrinkBuild';
import { Demo as DrinkAllergyDemo } from './DrinkAllergy';
import { Demo as OpenedLabelDemo } from './OpenedLabel';
import { Demo as MachineRinseDemo } from './MachineRinse';
import { Demo as CupBringDemo } from './CupBring';
import { Demo as DrinkHandoffDemo } from './DrinkHandoff';
import { Demo as ColdBrewDemo } from './ColdBrew';

// 카페 운영: WSDS 1.44.0 명세 예제.
export default {
  platform: 'mobile',
  group: '카페 운영',
  order: 118,
  items: [
    {
      id: "espresso-dial",
      name: "에스프레소 맞추기",
      english: "Espresso dial-in",
      description: "아침마다 맛이 달라 여러 번 버리지 않는다.",
      behavior: ["담은 양, 나온 양, 걸린 때를 한 줄로 둔다.", "맛은 사람이 고르고 앱이 맛을 정하지 않는다.", "시면 조금 더 곱게, 쓰면 조금 더 굵게처럼 바꿀 것을 하나만 말한다.", "지난 잔과 지금 잔을 나란히 둔다.", "걸린 때가 정한 폭을 벗어나도 맛이 좋으면 정할 수 있다.", "볶은 지 오래된 원두는 분쇄만으로 안 될 수 있다고 쓴다.", "정한 것은 다음 사람도 보게 남기고 누가 몇 잔 버렸는지 적지 않는다.", "폭과 날은 가게가 넘긴다."],
      specs: [{ value: "맛이 시면", label: "조금 더 곱게" }, { value: "바꾸는 것", label: "한 번에 하나" }],
      a11y: ["담은 양, 나온 양, 걸린 때를 단위와 함께 이어 읽는다.", "맛을 고르면 다음에 바꿀 것을 바로 읽는다."],
      prompt: "에스프레소 맞추기(Espresso dial-in): 원두와 볶은 날, 담은 양·나온 양·걸린 때, 맛 고르기, 다음에 바꿀 것 하나, 지난 잔 견주기, 오늘 맞춤으로 정하기. 상태는 default, sour, bitter, good, too-fast, old-beans, decided, failed, offline. 한 번에 하나만 바꾼다.",
      source: 'mobile/EspressoDial.tsx',
      Demo: EspressoDialDemo,
    },
    {
      id: "drink-build",
      name: "음료 만드는 차례",
      english: "Drink build",
      description: "바꿔 달라는 말을 놓쳐 다시 만들지 않는다.",
      behavior: ["보통과 다른 것을 맨 위에 먼저 쓰고 그 단계에도 다시 쓴다.", "단계마다 양을 숫자로 쓴다.", "한 단계를 하면 다음 단계가 진해지고 앞 단계로 돌아갈 수 있다.", "같은 음료가 여러 잔이면 한 잔 양과 모두 합친 양을 나눠 쓴다.", "디카페인은 쓰는 분쇄기를 함께 쓰고 카페인이 하나도 없다고 하지 않는다.", "다시 만들 때는 까닭을 고르게 하고 만든 사람을 적지 않는다.", "양과 차례는 가게가 넘긴다."],
      specs: [{ value: "바뀐 것", label: "맨 위에" }, { value: "디카페인", label: "분쇄기를 함께" }],
      a11y: ["바뀐 것을 가장 먼저 읽는다.", "단계 번호, 할 일, 양, 했는지를 이어 읽는다."],
      prompt: "음료 만드는 차례(Drink build): 주문 번호와 잔, 바뀐 것, 넣는 차례와 양, 한 단계씩 하기, 같은 음료 여러 잔, 디카페인, 다시 만들기. 상태는 default, changed, in-steps, decaf, two-cups, finished, remake, failed, offline. 바뀐 것을 먼저 쓴다.",
      source: 'mobile/DrinkBuild.tsx',
      Demo: DrinkBuildDemo,
    },
    {
      id: "drink-allergy",
      name: "알레르기 주문 만들기",
      english: "Allergy drink",
      description: "같은 도구에 묻은 우유로 아픈 사람이 없다.",
      behavior: ["다른 우유로 바꿔 달라고 하면 입맛인지 알레르기인지 먼저 묻는다.", "알레르기면 손 씻기, 따로 쓰는 우유 통과 스팀, 새 잔과 숟가락을 차례로 보이고 모두 했을 때만 만들었다고 누르게 한다.", "소독 휴지로는 알레르기를 일으키는 것이 없어지지 않는다고 쓴다.", "따로 쓰는 스팀이 없으면 만들지 못한다고 먼저 말하고 스팀을 안 쓰는 음료를 함께 권한다.", "괜찮다고 약속하지 않고 손님이 정하게 한다.", "무엇을 못 먹는지는 주문이 끝나면 지운다.", "따로 둔 도구는 가게가 넘긴다."],
      specs: [{ value: "알레르기면", label: "도구를 따로" }, { value: "따로 둘 도구가 없으면", label: "못 한다고 말함" }],
      a11y: ["묻는 말과 답을 이어 읽는다.", "알레르기라고 고르면 할 일의 수와 첫 일을 바로 읽는다."],
      prompt: "알레르기 주문 만들기(Allergy drink): 취향인지 알레르기인지 묻기, 못 먹는 것, 씻을 것과 따로 쓸 것, 손님께 할 말, 다른 길, 다 했는지. 상태는 default, preference, allergy, unsure, no-separate-tool, prepared, declined, failed, offline. 못 하는 것은 먼저 말한다.",
      source: 'mobile/DrinkAllergy.tsx',
      Demo: DrinkAllergyDemo,
    },
    {
      id: "opened-label",
      name: "연 날 붙이기",
      english: "Opened label",
      description: "언제 열었는지 몰라 상한 것을 쓰지 않는다.",
      behavior: ["연 때를 지금으로 채워 두고 바꿀 수 있게 한다.", "버릴 때는 연 때부터 세고 봉지에 적힌 날이 더 빠르면 그날로 한다.", "붙임표에는 이름, 연 때, 버릴 때를 크게 쓴다.", "먼저 쓸 것을 맨 위에 둔다.", "때가 지난 것은 쓸 수 있는 것과 나누고 버렸다고 누르게 한다.", "냄새나 맛으로 정하지 말라고 쓴다.", "밖에 두 시간 넘게 둔 우유는 남은 날과 상관없이 버리게 한다.", "버린 것을 누구 탓으로 쓰지 않는다.", "며칠인지는 가게가 넘긴다."],
      specs: [{ value: "버릴 때", label: "더 빠른 날로" }, { value: "밖에 둔 우유", label: "날이 남아도 버림" }],
      a11y: ["이름, 연 때, 버릴 때, 남은 때를 이어 읽는다.", "지난 것은 지났다는 말을 이름 앞에 읽는다."],
      prompt: "연 날 붙이기(Opened label): 무엇을 열었는지, 연 날과 때, 버릴 때, 붙임표 미리 보기, 먼저 쓸 것, 지난 것 버리기, 밖에 둔 때. 상태는 default, empty, labelled, use-first, past, left-out, thrown, failed, offline. 더 빠른 날을 따른다.",
      source: 'mobile/OpenedLabel.tsx',
      Demo: OpenedLabelDemo,
    },
    {
      id: "machine-rinse",
      name: "커피 머신 씻기",
      english: "Machine rinse",
      description: "세제 묻은 커피를 내지 않고 손을 데지 않는다.",
      behavior: ["세제로 씻기와 맑은 물로 헹구기를 다른 색과 다른 말로 나누고 몇 번 가운데 몇 번째인지 쓴다.", "뜨거운 물이 튄다고 먼저 쓴다.", "헹군 뒤 물이 맑은지 사람이 보고 고르고 갈색이면 다시 씻는다.", "끝나면 첫 잔은 버리게 한다.", "하다 멈추면 머신에 세제가 있을 수 있다고 크게 쓰고 커피를 뽑지 못하게 알린다.", "이 방법으로 못 씻는 머신이면 단계를 보이지 않고 설명서를 보게 한다.", "앱이 머신을 켜거나 끄지 않는다.", "횟수와 세제 양은 가게가 넘긴다."],
      specs: [{ value: "하다 멈추면", label: "커피를 안 뽑음" }, { value: "헹군 뒤", label: "첫 잔은 버림" }],
      a11y: ["지금이 씻기인지 헹구기인지와 횟수를 이어 읽는다.", "멈추면 세제가 있을 수 있다고 바로 읽는다."],
      prompt: "커피 머신 씻기(Machine rinse): 머신과 자리, 세제로 씻기와 맑은 물로 헹구기의 횟수, 뜨거움 알림, 물 색 보기, 첫 잔 버리기, 못 씻는 머신, 하다 멈춤. 상태는 default, washing, rinsing, still-brown, first-shot, finished, not-this-machine, stopped, offline. 세제가 남았을 수 있으면 크게 쓴다.",
      source: 'mobile/MachineRinse.tsx',
      Demo: MachineRinseDemo,
    },
    {
      id: "cup-bring",
      name: "가져온 컵 받기",
      english: "Own cup",
      description: "넘치거나 데지 않고 깎아 준 값을 바로 안다.",
      behavior: ["컵 크기를 고르거나 숫자로 쓰면 음료가 얼마나 차는지 그림과 글로 보인다.", "넘치면 덜 담기와 남은 것을 다른 컵에 담기를 함께 두고 말없이 덜 담지 않는다.", "뜨거운 음료에 뚜껑이 없으면 덜 채우고 조심하라고 한다.", "컵이 더러우면 손님께 헹굴지 여쭙고 탓하지 않는다.", "가게 도구가 손님 컵에 닿지 않게 따로 담아 옮긴다고 쓴다.", "깎은 값은 까닭과 함께 쓴다.", "깎는 값과 가게가 받는 컵은 가게가 넘긴다."],
      specs: [{ value: "넘치면", label: "덜 담을지 묻기" }, { value: "깎은 값", label: "까닭과 함께" }],
      a11y: ["컵 크기와 음료 크기, 남는 자리를 이어 읽는다.", "넘치면 넘치는 양을 바로 읽는다."],
      prompt: "가져온 컵 받기(Own cup): 음료 크기와 컵 크기 견주기, 얼음과 거품 자리, 뚜껑, 덜 담거나 나눠 담기, 못 받는 컵, 깎은 값. 상태는 default, empty, fits, too-small, split, dirty-cup, no-lid-hot, accepted, offline. 넘치는 양을 숫자로 쓴다.",
      source: 'mobile/CupBring.tsx',
      Demo: CupBringDemo,
    },
    {
      id: "drink-handoff",
      name: "음료 내주기",
      english: "Drink handoff",
      description: "남의 음료를 가져가거나 못 듣고 기다리지 않는다.",
      behavior: ["번호와 손님이 정한 부를 말만 쓰고 카드에 적힌 이름을 가져오지 않는다.", "여러 잔이면 다 된 잔과 아직인 잔을 나눠 쓰고 먼저 건넬지는 손님께 여쭙는다.", "부르면 소리와 화면 글자로 함께 알린다.", "두 번 불러도 안 오면 자리를 옮겨 두고 만든 때를 쓴다.", "알레르기 주문은 따로 놓고 받는 분께 한 번 더 확인한다.", "다른 분이 가져가면 바로 다시 만들고 누구 잘못인지 묻지 않는다.", "건넨 것은 잠깐 되돌릴 수 있다.", "다시 만드는 때는 가게가 넘긴다."],
      specs: [{ value: "부를 말", label: "손님이 정한 것만" }, { value: "잘못 가져가면", label: "바로 다시 만듦" }],
      a11y: ["번호, 잔 수, 다 된 잔 수를 이어 읽는다.", "단추 이름에 번호를 넣는다."],
      prompt: "음료 내주기(Drink handoff): 주문 번호나 부를 말, 잔마다 든 것, 뜨거움·알레르기 표시, 부르기, 안 온 손님, 잘못 가져감, 건넴. 상태는 default, partly-ready, all-ready, called, not-come, wrong-taken, handed, failed, offline. 소리와 글자로 함께 부른다.",
      source: 'mobile/DrinkHandoff.tsx',
      Demo: DrinkHandoffDemo,
    },
    {
      id: "cold-brew",
      name: "콜드브루 통 보기",
      english: "Cold brew batch",
      description: "너무 오래 우린 것과 지난 것을 팔지 않는다.",
      behavior: ["통마다 담그는 중, 거를 때, 파는 중, 버릴 때 가운데 어디인지 쓴다.", "거를 때와 버릴 때는 날과 때를 함께 쓴다.", "다 걸렀다고 사람이 누른 뒤에만 파는 통이 된다.", "냉장 온도가 정한 것보다 높으면 잠그지 않고 까닭을 묻되 팔아도 되는지 앱이 정하지 않는다.", "버릴 때가 지난 통은 파는 통과 나누고 버렸다고 누르게 한다.", "남은 양은 잔 수로 어림하고 새로 담가야 할 때를 알려 준다.", "때와 온도는 가게가 넘긴다."],
      specs: [{ value: "파는 통", label: "거른 뒤에만" }, { value: "버릴 때", label: "날과 때를 함께" }],
      a11y: ["통 이름, 지금 단계, 다음 할 때를 이어 읽는다.", "온도가 높으면 온도와 정한 온도를 함께 읽는다."],
      prompt: "콜드브루 통 보기(Cold brew batch): 통마다 담근 때·거를 때·버릴 때, 냉장 온도, 거르기, 남은 양, 새로 담글 때, 따뜻했을 때. 상태는 default, steeping, filter-now, on-tap, running-low, warm, past, failed, offline. 버릴 날과 때를 함께 쓴다.",
      source: 'mobile/ColdBrew.tsx',
      Demo: ColdBrewDemo,
    },
  ],
} satisfies KitGroup;
