import type { KitGroup } from '../types';
import { Demo as FlawLookDemo } from './FlawLook';
import { Demo as HemMarkDemo } from './HemMark';
import { Demo as LetOutDemo } from './LetOut';
import { Demo as ZipCauseDemo } from './ZipCause';
import { Demo as NeedleHuntDemo } from './NeedleHunt';
import { Demo as PressTestDemo } from './PressTest';
import { Demo as CordCheckDemo } from './CordCheck';
import { Demo as TryFitDemo } from './TryFit';

// 옷 수선집: WSDS 1.67.0 명세 예제.
export default {
  platform: 'mobile',
  group: '옷 수선집',
  order: 141,
  items: [
    {
      id: "flaw-look",
      name: "맡길 때 함께 보기",
      english: "Flaw look",
      description: "있던 흠을 두고 나중에 다투지 않게 한다.",
      behavior: ["가장 먼저 주머니를 손님과 함께 비우게 한다.", "나온 것은 그 자리에서 돌려준다.", "옷 그림에 지금 볼 곳 하나를 굵게 보이고 흠이 있는지 묻는다.", "모두 괜찮음을 한 번에 누르는 단추를 두지 않는다.", "흠이 있으면 얼룩, 구멍, 해짐, 단추 없음 가운데 고르고 그 곳에 표시한다.", "얼룩이 왜 생겼는지는 묻지 않는다.", "다 보면 적은 것을 손님에게 읽어 주고 맡은 표를 보낸다.", "못 보낸 것은 지우지 않고 다시 보내게 한다.", "맡은 다음에 찾은 흠은 손대기 전에 손님에게 먼저 알린다.", "흠이 없다고 쓰지 않고 본 곳에 적을 것이 없다고 쓴다.", "볼 곳은 옷마다 앱이 넘긴다."],
      specs: [{ value: "주머니에 든 것이 있으면", label: "그 자리에서 돌려줌" }, { value: "나중에 찾은 흠은", label: "손대기 전에 알림" }],
      a11y: ["지금 볼 곳과 남은 수, 적은 흠을 이어 읽는다."],
      prompt: "맡길 때 함께 보기(Flaw look): 옷 그림, 주머니, 볼 곳, 얼룩, 구멍, 해진 곳, 단추 없음, 없음, 적은 줄, 보내기, 나중에 찾은 흠. 상태는 default, pockets, thing-found, looking, flaw-kind, none-here, listed, sending, sent, found-later, failed, offline. 손님과 함께 본다.",
      source: 'mobile/FlawLook.tsx',
      Demo: FlawLookDemo,
    },
    {
      id: "hem-mark",
      name: "밑단 정하기",
      english: "Hem mark",
      description: "한 번 자르고 되돌리지 못하는 일을 막는다.",
      behavior: ["먼저 신을 신발을 신었는지와 빨면 줄어드는 천이면 빨아서 가져왔는지를 본다.", "바지를 두 다리로 그리고 접을 곳을 굵은 점선으로 보인다.", "왼쪽과 오른쪽을 따로 재서 넣고 한쪽만 재서 같다고 하지 않는다.", "두 쪽이 많이 다르면 다시 재 보라고 한다.", "안에 남길 길이를 먼저 빼고 자를 길이를 셈한다.", "남길 만큼보다 적게 줄이면 자르지 않고 접기만 한다.", "자르기 전에 왼쪽과 오른쪽을 다시 재고 하나씩 누르게 한다.", "둘 다 누르기 전에는 자르는 단추를 열지 않는다.", "자르면 되돌릴 수 없다고 먼저 쓴다.", "화면은 이 길이가 어울린다고 정하지 않는다.", "남길 길이와 차이의 기준은 앱이 넘긴다."],
      specs: [{ value: "두 쪽이 많이 다르면", label: "다시 재 봄" }, { value: "조금만 줄이면", label: "안 자르고 접음" }],
      a11y: ["왼쪽과 오른쪽에서 줄일 길이, 자를 길이, 남길 길이를 이어 읽는다."],
      prompt: "밑단 정하기(Hem mark): 신발, 왼쪽, 오른쪽, 접을 길이, 안에 남길 길이, 자를 길이, 다시 재기, 자르기, 안 자르고 접기, 줄어드는 천. 상태는 default, shoes-first, marking, legs-differ, large-gap, no-cut, rechecking, one-rechecked, ready-to-cut, cut, offline. 두 쪽을 따로 잰다.",
      source: 'mobile/HemMark.tsx',
      Demo: HemMarkDemo,
    },
    {
      id: "let-out",
      name: "늘릴 수 있나 보기",
      english: "Let out",
      description: "늘려 준다고 했다가 못 하는 일을 막는다.",
      behavior: ["늘리기 전에 안쪽 천이 얼마나 있는지 재서 넣게 한다.", "뜯어지지 않게 남겨 둘 길이를 빼고 솔기 양쪽을 더해 늘릴 수 있는 길이를 셈한다.", "원하는 길이보다 모자라면 몇 cm가 모자란지 가장 크게 쓴다.", "남겨 둘 천까지 써서 맞추지 않는다.", "길이가 되어도 바로 된다고 하지 않고 안쪽 한 땀을 풀어 자국과 색이 다른지 본다.", "자국이 보이거나 모르겠으면 손님에게 보여 주고 물은 다음 한다.", "모자라면 되는 만큼만 늘리기와 안 늘리기를 묻는다.", "손님이 살이 쪘다고 말하지 않는다.", "안 하기로 해도 값을 받지 않는다고 정하지 않고 가게 규칙을 앱이 넘긴다."],
      specs: [{ value: "안쪽 천이 모자라면", label: "되는 만큼만 할지 물음" }, { value: "자국이 보이면", label: "보여 주고 물음" }],
      a11y: ["늘릴 수 있는 길이와 원하는 길이, 모자란 길이를 이어 읽는다."],
      prompt: "늘릴 수 있나 보기(Let out): 늘릴 곳, 원하는 길이, 안쪽 천, 남겨 둘 천, 솔기 수, 늘릴 수 있는 길이, 모자란 길이, 자국, 손님 답. 상태는 default, measuring, enough, not-enough, line-check, line-shows, not-sure, asking, as-much-as-fits, agreed, not-doing, offline. 자국부터 보고 답한다.",
      source: 'mobile/LetOut.tsx',
      Demo: LetOutDemo,
    },
    {
      id: "zip-cause",
      name: "지퍼 까닭 찾기",
      english: "Zip cause",
      description: "작은 고침으로 될 일을 모두 바꾸지 않게 한다.",
      behavior: ["먼저 어디가 말썽인지 네 가지 가운데 하나를 묻는다.", "지퍼 그림에서 그 곳을 굵게 보인다.", "지나간 뒤에 벌어지면 손잡이만 바꾸고 안 움직이면 낀 천을 빼고 이를 닦는다.", "힘으로 당기라고 하지 않는다.", "밑이 안 끼워지면 끝까지 밀어 넣고 다시 끼워 본다.", "이가 빠졌으면 통째로 바꾼다.", "작은 것을 고친 다음에는 다섯 번 여닫아 보고 한 번이라도 벌어지면 통째로 바꾸는 쪽으로 간다.", "통째로 바꾸기 전에는 값이 달라지므로 손님에게 먼저 묻는다.", "처음부터 통째로 바꾸자고 하지 않는다.", "손님이 험하게 썼다고 쓰지 않는다.", "여닫을 수는 앱이 넘긴다."],
      specs: [{ value: "여닫다가 또 벌어지면", label: "통째로 바꿀지 물음" }, { value: "이가 빠졌으면", label: "통째로 바꿈" }],
      a11y: ["까닭과 할 일 하나, 여닫아 본 수를 이어 읽는다."],
      prompt: "지퍼 까닭 찾기(Zip cause): 지퍼 그림, 손잡이, 이, 밑 끼우개, 낀 천, 까닭, 할 일, 여닫아 본 수, 통째로 바꾸기, 손님 답. 상태는 default, asking, splits, stuck, teeth-gone, bottom, testing, opened-again, works, replace-all, agreed, declined, offline. 작은 것부터 고쳐 본다.",
      source: 'mobile/ZipCause.tsx',
      Demo: ZipCauseDemo,
    },
    {
      id: "needle-hunt",
      name: "부러진 바늘 찾기",
      english: "Needle hunt",
      description: "옷 속에 바늘 조각을 남긴 채 내주지 않게 한다.",
      behavior: ["바늘이 부러지면 전원부터 끄게 한다.", "바늘을 세 조각으로 그리고 찾은 조각을 하나씩 누르게 한다.", "세 조각이 다 있어야 새 바늘을 끼운다.", "빈 조각이 있으면 옷, 기계 속, 바닥을 차례로 찾게 하고 자석을 쓰되 손으로 쓸지 않게 쓴다.", "다 찾아보고도 없으면 옷을 따로 두고 내주지 않으며 책임자에게 말한다.", "작은 조각이니 괜찮다고 쓰지 않는다.", "손을 찔렸어요 단추를 늘 보인다.", "찔렸으면 찾기를 멈추고 씻게 하고, 조각이 박혔으면 파내지 말고 병원에 가게 한다.", "찾은 조각은 봉투에 담아 적는다.", "누가 부러뜨렸는지 묻지 않는다.", "찾을 곳은 앱이 넘긴다."],
      specs: [{ value: "한 조각이라도 없으면", label: "옷을 따로 둠" }, { value: "조각이 박혔으면", label: "파내지 않고 병원에 감" }],
      a11y: ["없는 조각과 찾을 곳, 옷을 내주지 않는다는 말을 이어 읽는다."],
      prompt: "부러진 바늘 찾기(Needle hunt): 전원, 바늘 조각, 맞춰 보기, 빈 곳, 찾을 곳, 자석, 따로 둔 옷, 찔림, 새 바늘, 적기. 상태는 default, power-off, hunting, part-found, part-missing, place-looked, all-found, set-aside, stuck-finger, recording, recorded, failed, offline. 조각을 맞춰 보고 끝낸다.",
      source: 'mobile/NeedleHunt.tsx',
      Demo: NeedleHuntDemo,
    },
    {
      id: "press-test",
      name: "다리기 전에 시험하기",
      english: "Press test",
      description: "번들거리거나 녹은 자국을 겉에 남기지 않게 한다.",
      behavior: ["먼저 옷 안쪽 표시에서 다리미 점이 몇 개인지 고르게 한다.", "다리지 말라는 표시면 시험도 하지 않는다.", "표시가 없거나 모르겠으면 가장 낮은 온도에서 시작한다.", "섞은 천은 가장 약한 실에 맞춘다.", "겉을 다리기 전에 안쪽 안 보이는 곳에 천을 덧대고 한 번 눌러 본다.", "번들거리거나 모르겠으면 한 단계 낮추고 다시 시험한다.", "눌어붙으면 바로 떼고 더 다리지 않는다.", "가장 낮은 온도에서도 달라지면 다리지 않는다.", "시험한 온도보다 올리면 다시 시험한다.", "자리를 비울 때는 다리미를 끄고 세워 두게 한다.", "화면은 다리미를 켜거나 끄지 않고 이 천이 괜찮다고 쓰지 않는다.", "온도는 앱이 넘긴다."],
      specs: [{ value: "표시가 없으면", label: "가장 낮은 온도부터" }, { value: "눌어붙으면", label: "더 안 다림" }],
      a11y: ["점 수와 온도, 시험할 곳, 달라진 것이 있는지를 이어 읽는다."],
      prompt: "다리기 전에 시험하기(Press test): 다리미 표시, 점 수, 온도, 안 보이는 곳, 덧댈 천, 번들거림, 눌어붙음, 낮추기, 다리지 않기, 자리 비우기. 상태는 default, reading-label, no-label, do-not-iron, testing, shiny, sticking, not-sure, lowered, fine, stopped, leaving, iron-off, offline. 안 보이는 곳에 먼저 눌러 본다.",
      source: 'mobile/PressTest.tsx',
      Demo: PressTestDemo,
    },
    {
      id: "cord-check",
      name: "아이 옷 끈 보기",
      english: "Cord check",
      description: "끈이 문이나 미끄럼틀에 걸려 목이 졸리지 않게 한다.",
      behavior: ["먼저 입을 아이의 나이를 묻고 모르면 가장 어린 쪽으로 본다.", "옷 그림에 지금 볼 곳 하나를 굵게 보이고 끈이 있는지 묻는다.", "어린아이 옷의 모자와 목에 끈이 있으면 길이를 재지 않고 빼는 쪽으로 정한다.", "허리와 밑단 끈은 길이를 재고 기준보다 길면 줄인다.", "끈이 빠져나오지 않게 가운데를 박고 끝의 매듭과 장식을 뺀다.", "고칠 것을 모아 보이고 하나씩 했는지 누르게 한다.", "다 하기 전에는 내주는 단추를 열지 않는다.", "손님이 목에 끈을 달아 달라고 해도 어린아이 옷이면 달지 않고 똑딱단추나 고무줄을 권한다.", "끈이 짧으니 괜찮다고 쓰지 않는다.", "부모를 탓하지 않는다.", "나이와 길이 기준은 앱이 넘긴다."],
      specs: [{ value: "목에 끈이 있으면", label: "길이와 상관없이 뺌" }, { value: "나이를 모르면", label: "가장 어린 쪽으로 봄" }],
      a11y: ["지금 볼 곳과 할 일, 남은 수를 이어 읽는다."],
      prompt: "아이 옷 끈 보기(Cord check): 아이 나이, 모자와 목 끈, 허리끈, 밑단 끈, 끈 길이, 가운데 박음, 매듭과 장식, 빼기, 똑딱단추, 고무줄. 상태는 default, asking-age, looking, neck-cord, too-long, not-fixed, knot-at-end, fix-list, all-fixed, asked-to-add, not-adding, grown-up, offline. 목 끈은 뺀다.",
      source: 'mobile/CordCheck.tsx',
      Demo: CordCheckDemo,
    },
    {
      id: "try-fit",
      name: "입어 보고 내주기",
      english: "Try fit",
      description: "핀에 찔리거나 집에 가서 불편한 일을 막는다.",
      behavior: ["입히기 전에 꽂은 핀 수와 뺀 핀 수를 견준다.", "하나라도 모자라면 몇 개가 남았는지 가장 크게 쓰고 입히지 않는다.", "핀이 맞으면 서기, 앉기, 팔 들기, 걷기를 사람 그림으로 하나씩 보이고 편한지 묻는다.", "편해요와 불편해요는 같은 크기로 두고 모두 편함을 한 번에 누르는 단추를 두지 않는다.", "불편하면 어디인지 고르게 하고 다시 고친다.", "다시 고친 다음에는 핀부터 다시 센다.", "손님 몸을 두고 평가하지 않는다.", "손님이 안 입어 보겠다고 하면 그대로 적고 내준다.", "내줄 때 잘라 낸 천과 남은 단추를 함께 준다.", "볼 자세는 앱이 넘긴다."],
      specs: [{ value: "핀이 모자라면", label: "입히지 않음" }, { value: "불편한 곳이 있으면", label: "고치고 핀부터 다시 셈" }],
      a11y: ["남은 핀 수를 먼저 읽고 지금 볼 자세와 남은 수를 읽는다."],
      prompt: "입어 보고 내주기(Try fit): 꽂은 핀, 뺀 핀, 남은 핀, 앞모습, 서기, 앉기, 팔 들기, 걷기, 불편한 곳, 다시 고치기, 남은 천, 단추. 상태는 default, counting-pins, pin-left, pins-out, trying, sitting, arms-up, not-comfortable, place-picked, fixing-again, all-fine, sending, given, failed, offline. 핀부터 센다.",
      source: 'mobile/TryFit.tsx',
      Demo: TryFitDemo,
    },
  ],
} satisfies KitGroup;
