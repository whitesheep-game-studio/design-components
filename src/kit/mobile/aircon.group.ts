import type { KitGroup } from '../types';
import { Demo as LedgeTieDemo } from './LedgeTie';
import { Demo as UnitGapDemo } from './UnitGap';
import { Demo as FlareTurnDemo } from './FlareTurn';
import { Demo as AirPullDemo } from './AirPull';
import { Demo as GasMatchDemo } from './GasMatch';
import { Demo as PumpStopDemo } from './PumpStop';
import { Demo as DrainFallDemo } from './DrainFall';
import { Demo as OwnOutletDemo } from './OwnOutlet';

// 에어컨 설치·수리: WSDS 1.79.0 명세 예제.
export default {
  platform: 'mobile',
  group: '에어컨 설치·수리',
  order: 153,
  items: [
    {
      id: "ledge-tie",
      name: "난간 밖 작업",
      english: "Ledge tie",
      description: "난간이 부서지거나 혼자 일하다 떨어지는 일을 막는다.",
      behavior: ["난간을 손으로 밀어 보고 답하게 한다.", "흔들리면 밖으로 나가지 않고 높은 곳에서 일하는 차를 부르게 한다.", "단단하면 안전대, 벽 고리에 건 줄, 막아 둔 아래, 옆에 있는 짝을 보고 나서야 일을 시작하게 한다.", "줄은 난간에 걸지 않는다.", "짝이 자리를 비우면 안으로 들어와서 기다리게 한다.", "금방 끝난다고 줄을 풀게 하지 않는다.", "볼 것은 앱이 넘긴다."],
      specs: [{ value: "난간이 흔들리면", label: "나가지 않고 차를 부름" }, { value: "짝이 자리를 비우면", label: "안으로 들어옴" }],
      a11y: ["난간과 줄, 짝이 있는지를 이어 읽는다."],
      prompt: "난간 밖 작업(Ledge tie): 벽 고리, 줄, 나, 짝, 난간, 흔들리는 난간, 실외기, 볼 것 넷. 상태는 default, railing, loose, tying, tied, working, alone, offline. 벽에 단단히 박힌 고리에 건다.",
      source: 'mobile/LedgeTie.tsx',
      Demo: LedgeTieDemo,
    },
    {
      id: "unit-gap",
      name: "실외기 자리",
      english: "Unit gap",
      description: "더운 바람이 갇혀 불이 나거나 에어컨이 멈추는 일을 막는다.",
      behavior: ["뒤의 틈, 앞의 틈, 환기창을 차례로 보고 하나라도 모자라면 켜지 못하게 한다.", "한 번에 하나만 고치라고 말한다.", "켜고 나면 손님께 쓸 때마다 창을 열라고 말하게 한다.", "너무 뜨거우면 에어컨부터 끄고 창을 연다.", "덮개를 씌운 채로 켜게 하지 않는다.", "틈의 길이는 앱이 그 기계의 설명서로 넘긴다."],
      specs: [{ value: "틈이 모자라면", label: "켜지 못함" }, { value: "너무 뜨거우면", label: "끄고 창을 엶" }],
      a11y: ["뒤와 앞의 틈, 환기창이 열렸는지를 이어 읽는다."],
      prompt: "실외기 자리(Unit gap): 벽, 실외기, 뒤의 틈, 앞의 틈, 환기창, 나가는 바람, 쌓인 열. 상태는 default, back-tight, front-tight, window-shut, ready, running, too-hot, offline. 설명서의 틈을 잰다.",
      source: 'mobile/UnitGap.tsx',
      Demo: UnitGapDemo,
    },
    {
      id: "flare-turn",
      name: "배관 너트 조이기",
      english: "Flare turn",
      description: "덜 조이거나 너무 조여 냉매가 새는 일을 막는다.",
      behavior: ["공구를 쓰기 전에 손으로 끝까지 돌려 보게 한다.", "뻑뻑하면 풀어서 다시 맞춘다.", "굵기를 고르면 그 굵기의 힘과 벗어나도 되는 칸을 보인다.", "칸에 들어야 그만 조이기가 열린다.", "칸을 넘으면 풀어서 쓰지 않고 눌린 끝을 잘라 다시 만든다.", "다 조이면 공기를 빼면서 새는지 보게 한다.", "세게 조일수록 좋다고 말하지 않는다.", "굵기와 힘은 앱이 넘긴다."],
      specs: [{ value: "손으로 돌릴 때 뻑뻑하면", label: "풀고 다시 맞춤" }, { value: "정한 힘을 넘으면", label: "끝을 잘라 다시 만듦" }],
      a11y: ["굵기와 조인 힘, 정한 힘을 이어 읽는다."],
      prompt: "배관 너트 조이기(Flare turn): 배관, 너트, 실외기, 손으로 돌리기, 공구, 조인 힘, 맞는 힘의 칸, 배관 굵기. 상태는 default, by-hand, stiff, loose, right, too-tight, thick-pipe, done, offline. 손으로 먼저 돌린다.",
      source: 'mobile/FlareTurn.tsx',
      Demo: FlareTurnDemo,
    },
    {
      id: "air-pull",
      name: "배관 공기 빼기",
      english: "Air pull",
      description: "공기와 물기가 남아 고장 나거나 터지는 일을 막는다.",
      behavior: ["정한 시간만큼 펌프를 돌리기 전에는 다음으로 가지 못하게 한다.", "먼저 잠그고 나서 펌프를 끄게 한다.", "정한 시간 동안 바늘을 보고 올라오면 새는 데를 찾아 처음부터 다시 뺀다.", "그대로면 밸브를 연다.", "펌프가 없으면 오늘은 잇지 않게 한다.", "냉매를 흘려 공기를 밀어내게 하지 않는다.", "시간은 앱이 그 기계의 설명서로 넘긴다."],
      specs: [{ value: "바늘이 올라오면", label: "새는 데를 찾아 다시 뺌" }, { value: "펌프가 없으면", label: "잇지 않음" }],
      a11y: ["돌린 시간과 정한 시간, 바늘이 어디 있는지를 이어 읽는다."],
      prompt: "배관 공기 빼기(Air pull): 눈금판, 바늘, 호스, 진공 펌프, 돌린 시간, 정한 시간, 올라온 바늘, 없는 펌프. 상태는 default, starting, pulling, pulled, holding, leaking, tight, no-pump, offline. 잠그고 나서 끈다.",
      source: 'mobile/AirPull.tsx',
      Demo: AirPullDemo,
    },
    {
      id: "gas-match",
      name: "냉매 맞춰 넣기",
      english: "Gas match",
      description: "다른 냉매나 가짜 냉매가 들어가 불이 나거나 터지는 일을 막는다.",
      behavior: ["실외기 이름표와 통의 이름을 먼저 맞춘다.", "이름이 다르거나 없으면 열지 않게 한다.", "배관이 정한 길이보다 길면 긴 만큼만 더 넣을 양을 센다.", "짧으면 더 넣지 않는다.", "저울로 재면서 넣고 넘치면 모두 거두고 처음부터 잰다.", "넣은 양을 적어 붙인다.", "손으로 만져 보고 시원하면 됐다고 하지 않는다.", "길이와 양은 앱이 넘긴다."],
      specs: [{ value: "이름이 다르거나 없으면", label: "열지 않음" }, { value: "배관이 길면", label: "긴 만큼만 더 넣음" }],
      a11y: ["이름표와 통의 이름, 더 넣을 양과 넣은 양을 이어 읽는다."],
      prompt: "냉매 맞춰 넣기(Gas match): 실외기 이름표, 냉매 통, 맞지 않는 통, 이름 없는 통, 배관 길이, 더 넣을 양, 넣은 양, 저울. 상태는 default, matching, other-gas, no-name, short-pipe, long-pipe, pouring, too-much, noting, offline. 이름표를 눈으로 맞춘다.",
      source: 'mobile/GasMatch.tsx',
      Demo: GasMatchDemo,
    },
    {
      id: "pump-stop",
      name: "냉매 거두고 떼기",
      english: "Pump stop",
      description: "도는 에어컨에 공기가 들어가 터지는 일을 막는다.",
      behavior: ["가는 밸브, 바늘, 굵은 밸브, 끄기, 떼기의 차례를 하나씩만 보인다.", "바늘이 0이 되면 굵은 밸브를 바로 잠그고 바로 끄라고 가장 크게 보인다.", "끄기 전에는 배관을 풀었다는 단추를 보이지 않는다.", "바늘이 안 내려가면 끄고 더 돌리지 않으며 만든 회사에 묻는다.", "도는 동안 소리가 이상하다는 단추를 늘 두고 누르면 전기를 내리고 떨어지게 한다.", "시작할 바늘은 앱이 넘긴다."],
      specs: [{ value: "바늘이 0이면", label: "잠그고 바로 끔" }, { value: "소리가 이상하면", label: "전기를 내리고 떨어짐" }],
      a11y: ["바늘과 두 밸브, 실외기가 도는지를 이어 읽는다."],
      prompt: "냉매 거두고 떼기(Pump stop): 눈금판, 바늘, 가는 밸브, 굵은 밸브, 실외기, 도는 표시, 뗀 배관, 이상한 소리. 상태는 default, cooling, drawing, at-zero, both-shut, stopped, freed, not-falling, odd-sound, offline. 멈춘 것을 보고 배관을 푼다.",
      source: 'mobile/PumpStop.tsx',
      Demo: PumpStopDemo,
    },
    {
      id: "drain-fall",
      name: "물 호스 기울기",
      english: "Drain fall",
      description: "물이 안쪽으로 넘쳐 벽과 바닥이 젖는 일을 막는다.",
      behavior: ["내려간 길이를 정한 길이와 견준다.", "가운데가 솟거나 끝이 물에 잠겨 있으면 그것부터 고치게 한다.", "다 맞으면 물 한 컵을 부어 밖으로 나오는지 본다.", "안쪽에 고이면 멈추고 호스를 다시 놓는다.", "물을 부어 보지 않고 끝내게 하지 않는다.", "호스 길이와 기울기는 앱이 넘긴다."],
      specs: [{ value: "호스가 솟거나 잠기면", label: "그것부터 고침" }, { value: "안쪽에 고이면", label: "멈추고 다시 놓음" }],
      a11y: ["내려간 길이와 정한 길이, 호스가 놓인 모양을 이어 읽는다."],
      prompt: "물 호스 기울기(Drain fall): 실내기, 물 호스, 평평한 선, 내려간 길이, 솟은 데, 물에 잠긴 끝, 물 한 컵. 상태는 default, flat, not-enough, humped, dipped, ready, pouring, backed-up, clear, offline. 물을 부어 본다.",
      source: 'mobile/DrainFall.tsx',
      Demo: DrainFallDemo,
    },
    {
      id: "own-outlet",
      name: "콘센트 혼자 쓰기",
      english: "Own outlet",
      description: "함께 꽂거나 눌린 줄이 뜨거워져 불이 나는 일을 막는다.",
      behavior: ["어디에 꽂을지 먼저 묻는다.", "멀티탭이면 꽂지 않고 전기 기사를 부르게 한다.", "다른 기계와 함께면 에어컨만 남기게 한다.", "혼자면 줄이 눌리지 않았는지, 벗겨지지 않았는지, 끝까지 꽂혔는지 보고 켠다.", "플러그가 뜨거우면 뽑기보다 차단기를 먼저 내린다.", "연기가 나면 물을 뿌리지 않고 나가서 전화한다.", "볼 것은 앱이 넘긴다."],
      specs: [{ value: "멀티탭이면", label: "꽂지 않고 전기 기사를 부름" }, { value: "플러그가 뜨거우면", label: "차단기를 먼저 내림" }],
      a11y: ["꽂은 곳과 콘센트의 상태를 이어 읽는다."],
      prompt: "콘센트 혼자 쓰기(Own outlet): 벽 콘센트, 에어컨, 이은 줄, 멀티탭, 함께 꽂은 기계, 볼 것 셋, 뜨거운 플러그, 연기. 상태는 default, asking, strip, shared, looking, ready, on, hot, smoke, offline. 콘센트 하나를 혼자 쓰게 한다.",
      source: 'mobile/OwnOutlet.tsx',
      Demo: OwnOutletDemo,
    },
  ],
} satisfies KitGroup;
