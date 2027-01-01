import type { KitGroup } from '../types';
import { Demo as MatCallDemo } from './MatCall';
import { Demo as BladeHeatDemo } from './BladeHeat';
import { Demo as NailQuickDemo } from './NailQuick';
import { Demo as LoopGuardDemo } from './LoopGuard';
import { Demo as DryWatchDemo } from './DryWatch';
import { Demo as StressStopDemo } from './StressStop';
import { Demo as PenApartDemo } from './PenApart';
import { Demo as NickTellDemo } from './NickTell';

// 애견 미용실: WSDS 1.73.0 명세 예제.
export default {
  platform: 'mobile',
  group: '애견 미용실',
  order: 147,
  items: [
    {
      id: "mat-call",
      name: "엉킨 털 정하기",
      english: "Mat call",
      description: "살에 붙은 털을 가위로 자르다가 살을 베거나 오래 빗어 아프게 하는 일을 막는다.",
      behavior: ["자리를 고르고 빗이 살까지 들어가는지, 끝만 걸리는지, 살에 붙었는지 묻는다.", "살까지 들어가면 빗고, 끝만 걸리면 손으로 나눈 다음 정한 시간까지만 빗는다.", "살에 붙었으면 가위를 쓰지 않고 클리퍼로 미는 길만 보인다.", "밀기 전에 짧아지는 것과 아래 살이 붉을 수 있음을 보호자에게 말하고 답을 받는다.", "동의하지 않으면 그 자리는 두고 동물병원에서 볼 수 있다고 알린다.", "털 아래에 상처나 진물이 보이면 미용을 멈추고 병원에 보인다.", "엉키게 두었다고 탓하지 않는다.", "빗는 시간은 앱이 넘긴다."],
      specs: [{ value: "살에 붙었으면", label: "보호자에게 묻고 밈" }, { value: "털 아래에 상처가 있으면", label: "멈추고 동물병원" }],
      a11y: ["자리와 빗이 들어간 깊이, 정한 일을 이어 읽는다."],
      prompt: "엉킨 털 정하기(Mat call): 개 그림과 자리, 살과 털을 옆에서 본 그림, 빗이 들어가는 깊이, 빗질, 나누기, 밀기, 보호자 동의, 동의하지 않음, 털 아래 상처, 다음 자리. 상태는 default, comb-through, tips-only, tight, asking-owner, agreed, declined, sore-below, all-placed, offline. 살에 붙었으면 민다.",
      source: 'mobile/MatCall.tsx',
      Demo: MatCallDemo,
    },
    {
      id: "blade-heat",
      name: "클리퍼 날 식히기",
      english: "Blade heat",
      description: "뜨거워진 날에 개의 살이 데는 일을 막는다.",
      behavior: ["날마다 쓴 시간을 막대로 그리고 정한 시간이 되면 팔 안쪽에 대어 보게 한다.", "시간이 안 되어도 언제든 대어 볼 수 있다.", "시원하면 이어 쓰고 조금이라도 따뜻하면 그 날은 내려놓고 찬 날로 바꾼다.", "둘 다 따뜻하면 쉬게 한다.", "손가락 끝으로 대어 보게 하지 않는다.", "배와 사타구니와 꼬리 밑은 먼저 대어 보고 민다.", "살이 붉으면 그 자리를 더 밀지 않고 보호자에게 알린다.", "식히는 약을 뿌려도 다시 대어 본다.", "정한 시간은 앱이 넘긴다."],
      specs: [{ value: "팔에 대어 따뜻하면", label: "찬 날로 바꿈" }, { value: "날이 모두 따뜻하면", label: "식을 때까지 쉼" }],
      a11y: ["쓰는 날과 쓴 시간, 대어 볼지를 이어 읽는다."],
      prompt: "클리퍼 날 식히기(Blade heat): 날 둘, 쓴 시간, 정한 시간, 팔 안쪽에 대기, 시원함, 따뜻함, 날 바꾸기, 둘 다 따뜻함, 쉬기, 붉은 살, 보호자에게 알리기. 상태는 default, clipping, check-due, cool, warm, swapped, both-warm, resting, skin-red, offline. 팔 안쪽에 대어 본다.",
      source: 'mobile/BladeHeat.tsx',
      Demo: BladeHeatDemo,
    },
    {
      id: "nail-quick",
      name: "발톱 깎기",
      english: "Nail quick",
      description: "발톱 속의 혈관까지 깎아 피가 나고 아픈 일을 막는다.",
      behavior: ["발톱 옆모습과 방금 자른 면을 함께 그린다.", "흰 발톱은 속의 분홍을 그리고 검은 발톱은 안이 보이지 않으므로 그리지 않는다.", "한 번 깎을 때마다 자른 면이 하얀 가루 같은지, 가운데에 회색이나 분홍 동그라미가 보이는지 묻는다.", "동그라미가 보이면 길어도 멈추고 더 깎는 단추를 없앤다.", "몇 번 더 깎아도 된다는 수를 쓰지 않는다.", "피가 나면 지혈 가루를 대고 정한 시간 동안 떼지 않고 누르게 한다.", "그래도 나면 동물병원에 전화하고 보호자에게 알린다.", "발을 빼면 쉬어 간다.", "길이와 시간은 앱이 넘긴다."],
      specs: [{ value: "가운데에 동그라미가 보이면", label: "더 깎지 않음" }, { value: "정한 시간을 눌러도 피가 나면", label: "동물병원" }],
      a11y: ["자른 면에 보이는 것과 멈출지를 이어 읽는다.", "피는 바로 읽는다."],
      prompt: "발톱 깎기(Nail quick): 발톱 옆모습, 자른 면, 흰 발톱, 검은 발톱, 한 번에 깎을 길이, 회색이나 분홍 동그라미, 멈춤, 피, 누르기, 남은 시간, 동물병원, 다음 발톱. 상태는 default, light-nail, dark-nail, chalky, oval-seen, stopped, bleeding, pressing, still-bleeding, next-nail, offline. 자른 면을 보고 정한다.",
      source: 'mobile/NailQuick.tsx',
      Demo: NailQuickDemo,
    },
    {
      id: "loop-guard",
      name: "미용대 지키기",
      english: "Loop guard",
      description: "개가 미용대에서 뛰어내려 뼈가 부러지거나 고리에 목이 매이는 일을 막는다.",
      behavior: ["올리기 전에 미끄럼 막이, 고리 틈, 손 닿는 데 둔 도구를 본다.", "개가 미용대에 있는 동안 전화나 손님이 오면 가는 길은 둘뿐이다.", "바닥에 내려 대기장에 넣거나 동료가 손을 댄 다음에 간다.", "잠깐 다녀오는 단추를 두지 않는다.", "고리가 잡아 준다는 말을 쓰지 않는다.", "매달리면 몸을 먼저 받쳐 올리고 고리를 푼다.", "뛰어내렸거나 매달렸으면 멀쩡해 보여도 동물병원에 보이고 보호자에게 알린다.", "욕조에서도 같다.", "볼 것은 앱이 넘긴다."],
      specs: [{ value: "전화나 손님이 오면", label: "내려놓거나 넘긴 다음" }, { value: "고리에 매달렸으면", label: "몸을 받치고 고리를 풂" }],
      a11y: ["개가 어디에 있고 누가 손을 대고 있는지를 이어 읽는다.", "매달림은 바로 읽는다."],
      prompt: "미용대 지키기(Loop guard): 미용대와 고리 그림, 올리기 전 볼 것, 부르는 소리, 바닥에 내려놓기, 동료가 손으로 받기, 뛰어내림, 고리에 매달림, 동물병원. 상태는 default, checks-left, on-table, called-away, taken-down, handed-over, jumped, hanging, vet, offline. 내려놓고 간다.",
      source: 'mobile/LoopGuard.tsx',
      Demo: LoopGuardDemo,
    },
    {
      id: "dry-watch",
      name: "털 말리기 지켜보기",
      english: "Dry watch",
      description: "건조기 안에서 몸이 뜨거워져 열사병으로 죽는 일을 막는다.",
      behavior: ["말리기 전에 코가 짧은지, 나이가 많거나 어린지, 숨이나 심장이 안 좋은지 묻는다.", "하나라도 맞거나 모르면 상자를 닫아 두고 손으로 말리게 한다.", "상자를 쓰면 정한 때마다 헐떡임, 침, 잇몸 빛깔을 보게 하고 보지 않으면 시간이 더 가지 않는다.", "자리를 비우면 상자를 끄고 꺼내게 한다.", "신호가 하나라도 있으면 바로 꺼내 서늘한 곳에서 찬 수돗물을 몸에 붓고 바람을 쐬며 동물병원에 전화한다.", "젖은 수건으로 덮지 않고 입과 코에 붓지 않는다.", "나아 보여도 병원에 간다.", "시간과 온도는 앱이 넘긴다."],
      specs: [{ value: "코가 짧거나 모르면", label: "손으로 말림" }, { value: "헐떡이거나 잇몸이 붉으면", label: "꺼내 식히고 동물병원" }],
      a11y: ["말리는 방법과 다음 볼 때, 보이는 신호를 이어 읽는다.", "신호는 바로 읽는다."],
      prompt: "털 말리기 지켜보기(Dry watch): 코가 짧은 개, 나이 든 개, 어린 개, 손으로 말리기, 건조 상자, 곁에 있는 사람, 볼 때까지 남은 시간, 숨, 침, 잇몸, 식히기, 동물병원. 상태는 default, asking, by-hand, in-box, check-due, no-signs, overheating, cooling, vet, dry, offline. 곁에서 본다.",
      source: 'mobile/DryWatch.tsx',
      Demo: DryWatchDemo,
    },
    {
      id: "stress-stop",
      name: "멈추기 신호 보기",
      english: "Stress stop",
      description: "참는 개를 끝까지 붙들다가 개가 지치거나 사람이 물리는 일을 막는다.",
      behavior: ["보이는 신호를 모두 고르게 하고 가장 센 것 하나로 정한다.", "하품이나 입술 핥기는 천천히, 떨거나 귀를 젖히거나 꼬리를 말면 도구를 내려놓고 쉬고, 으르렁거리거나 물려고 하면 오늘은 그만한다.", "신호의 수로 정하지 않는다.", "정한 횟수만큼 쉬었는데도 이어지면 그만하고 남은 것을 다른 날로 나눈다.", "으르렁거린 개를 혼내지 않는다.", "사나운 개라고 쓰지 않고 본 것만 적는다.", "보호자에게는 한 것과 남은 것을 함께 말한다.", "쉬는 시간과 횟수는 앱이 넘긴다."],
      specs: [{ value: "떨거나 귀를 젖히면", label: "도구를 내려놓고 쉼" }, { value: "으르렁거리면", label: "오늘은 그만함" }],
      a11y: ["고른 신호와 할 일, 쉰 횟수를 이어 읽는다."],
      prompt: "멈추기 신호 보기(Stress stop): 개 그림, 가벼운 신호, 중간 신호, 센 신호, 세 칸 줄, 천천히, 쉬기, 쉰 횟수, 간식, 그만하기, 남은 미용, 다시 올 날, 보호자에게 전할 말. 상태는 default, no-sign, slow-down, take-break, resting, back-again, stop-today, rest-planned, told-owner, offline. 가장 센 신호로 정한다.",
      source: 'mobile/StressStop.tsx',
      Demo: StressStopDemo,
    },
    {
      id: "pen-apart",
      name: "대기장 나누기",
      english: "Pen apart",
      description: "모르는 동물끼리 싸우거나 문이 열려 달아나는 일을 막는다.",
      behavior: ["칸을 그림으로 보이고 개 쪽과 고양이 쪽을 나눈다.", "새로 온 동물의 이름을 쓰고 넣을 칸을 고르게 한다.", "찬 칸과 다른 동물 쪽 칸은 고를 수 있되 까닭을 쓰고 넣는 단추를 닫는다.", "한집에서 온 개 둘만 보호자가 그러라고 한 다음에 한 칸에 넣는다.", "한집이어도 고양이와 개는 나눈다.", "칸 문을 열기 전에 바깥문이 닫혔는지와 줄을 걸었는지 본다.", "달아나면 쫓아 뛰지 않고 바깥문부터 닫는다.", "이미 나갔으면 보호자에게 바로 알린다.", "칸 수는 앱이 넘긴다."],
      specs: [{ value: "고양이 쪽 칸에 개를 고르면", label: "넣지 못함" }, { value: "한집에서 온 개 둘이면", label: "보호자에게 물음" }],
      a11y: ["동물 이름과 칸 번호, 넣을 수 있는지를 이어 읽는다."],
      prompt: "대기장 나누기(Pen apart): 대기장 칸, 개 쪽, 고양이 쪽, 새로 온 동물, 찬 칸, 한집 동물, 보호자 동의, 줄 걸기, 바깥문, 칸 문, 달아남. 상태는 default, choosing, taken, wrong-side, same-home, owner-agreed, leash-on, placed, slipped-out, found, offline. 한 칸에 하나씩 넣는다.",
      source: 'mobile/PenApart.tsx',
      Demo: PenApartDemo,
    },
    {
      id: "nick-tell",
      name: "베인 곳 알리기",
      english: "Nick tell",
      description: "상처를 늦게 알거나 숨겨서 덧나고 믿음이 깨지는 일을 막는다.",
      behavior: ["자리를 고르면 깨끗한 거즈로 누르게 하고 정한 시간 동안 떼어 보지 않게 한다.", "피가 이어지거나 벌어졌거나 눈, 귀, 발바닥이면 동물병원을 먼저 부른다.", "상처에 붙이는 약을 직접 바르게 하지 않는다.", "그다음 데리러 올 때까지 기다리지 않고 바로 보호자에게 전화한다.", "할 말은 어디를 언제 베었고 무엇을 했는지 그대로 쓰고 개가 움직여서 그랬다고 하지 않는다.", "받지 않으면 글을 남기고 병원 일은 미루지 않는다.", "마지막에 때와 자리와 한 일을 적고 사진을 남긴다.", "적기 전에는 끝내지 못한다.", "시간과 전화번호는 앱이 넘긴다."],
      specs: [{ value: "피가 안 멈추거나 벌어졌으면", label: "동물병원 먼저" }, { value: "보호자가 안 받으면", label: "글을 남기고 병원은 그대로" }],
      a11y: ["베인 자리와 지금 할 일, 보호자가 아는지를 이어 읽는다."],
      prompt: "베인 곳 알리기(Nick tell): 개 그림과 베인 자리, 누르기, 남은 시간, 피가 안 멈춤, 벌어진 상처, 동물병원, 보호자 전화, 할 말, 받지 않음, 적을 것, 사진. 상태는 default, place, pressing, stopped, still-bleeding, gaping, vet-called, calling-owner, no-answer, told, written, offline. 바로 전화한다.",
      source: 'mobile/NickTell.tsx',
      Demo: NickTellDemo,
    },
  ],
} satisfies KitGroup;
