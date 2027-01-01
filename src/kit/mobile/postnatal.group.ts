import type { KitGroup } from '../types';
import { Demo as BabyMatchDemo } from './BabyMatch';
import { Demo as FormulaCoolDemo } from './FormulaCool';
import { Demo as BackSleepDemo } from './BackSleep';
import { Demo as BabyWarmDemo } from './BabyWarm';
import { Demo as VisitorWashDemo } from './VisitorWash';
import { Demo as SickApartDemo } from './SickApart';
import { Demo as PadHourDemo } from './PadHour';
import { Demo as MoodAskDemo } from './MoodAsk';

// 산후조리원: WSDS 1.81.0 명세 예제.
export default {
  platform: 'mobile',
  group: '산후조리원',
  order: 155,
  items: [
    {
      id: "baby-match",
      name: "아기 이름 맞추기",
      english: "Baby match",
      description: "다른 아기를 건네는 일을 막는다.",
      behavior: ["아기 발찌에서 읽은 번호를 고르면 산모의 번호와 맞춰 본다.", "같을 때만 안겨 드리는 단추를 연다.", "다르면 번호를 다시 고르는 길을 숨기고 아기를 건네지 않은 채 책임자를 부르게 한다.", "발찌가 없으면 혼자 새로 채우지 않고 두 사람이 기록과 산모의 말을 보고 채운다.", "침대에 붙은 이름표로 대신하지 않는다.", "건넨 다음에는 졸리시면 바로 부르시라고 말하게 한다.", "번호는 앱이 넘긴다."],
      specs: [{ value: "번호가 다르면", label: "건네지 않고 책임자를 부름" }, { value: "발찌가 없으면", label: "두 사람이 보고 채움" }],
      a11y: ["산모의 번호와 아기의 번호, 두 번호가 같은지를 이어 읽는다."],
      prompt: "아기 이름 맞추기(Baby match): 산모 팔찌, 아기 발찌, 두 번호, 같음 표시, 다른 번호, 발찌가 없는 발. 상태는 default, picked-none, same, differs, no-band, handed, offline. 발에 채워진 띠를 보고 번호를 읽는다.",
      source: 'mobile/BabyMatch.tsx',
      Demo: BabyMatchDemo,
    },
    {
      id: "formula-cool",
      name: "분유 타서 식히기",
      english: "Formula cool",
      description: "덜 뜨거운 물의 균과 뜨거운 분유에 아기가 다치는 일을 막는다.",
      behavior: ["물 온도가 정한 온도보다 낮아지면 타기를 막고 다시 끓이는 길만 남긴다.", "탄 다음에는 먹이는 온도까지 식히고 손목에 떨어뜨려 보게 한다.", "먹이기 시작하면 시간을 세고 정한 시간이 되면 남은 것을 버리게 한다.", "데우는 기계로 다시 데우는 길은 두지 않는다.", "적게 먹었다고 재촉하지 않는다.", "온도는 안 잰 채로 시작하고, 재기 전에는 다음으로 가지 못하게 한다.", "물을 다시 끓이거나 분유를 타면 온도를 비우고 다시 재게 한다.", "먹인 시간은 앱이 시계로 세어 넘기고 단추로 고친다.", "온도와 시간과 양은 앱이 분유통의 설명서로 넘긴다."],
      specs: [{ value: "물이 식었으면", label: "다시 끓임" }, { value: "정한 시간이 지나면", label: "남은 것을 버림" }],
      a11y: ["물 온도와 정한 온도, 먹이기 시작한 뒤의 시간을 이어 읽는다."],
      prompt: "분유 타서 식히기(Formula cool): 젖병, 물 온도, 정한 온도, 식은 분유, 먹이는 온도, 먹이기 시작한 뒤의 시간, 남은 분유. 상태는 default, hot-enough, too-cool, cooling, ready, feeding, left-over, done, offline. 먹이기 바로 전에 탄다.",
      source: 'mobile/FormulaCool.tsx',
      Demo: FormulaCoolDemo,
    },
    {
      id: "back-sleep",
      name: "아기 눕히기",
      english: "Back sleep",
      description: "엎드리거나 이불에 덮여 숨이 막히는 일을 막는다.",
      behavior: ["베개와 이불, 인형과 쿠션, 단단한 바닥을 보고 나서야 눕히기를 연다.", "누운 뒤에는 엎드렸다는 단추와 숨을 안 쉰다는 단추를 늘 둔다.", "엎드렸으면 바로 얼굴이 위를 보게 돌린다.", "숨을 안 쉬면 묻지 않고 전화와 가슴 누르기를 함께 크게 보인다.", "옆으로 눕히거나 수건을 말아 받치게 하지 않는다.", "볼 것은 앱이 넘긴다."],
      specs: [{ value: "치울 것이 남았으면", label: "눕히기 전에 치움" }, { value: "숨을 안 쉬면", label: "전화하고 가슴을 누름" }],
      a11y: ["잠자리에 남은 것의 수와 아기가 누운 쪽을 이어 읽는다."],
      prompt: "아기 눕히기(Back sleep): 아기 침대, 단단한 바닥, 베개, 이불, 인형, 아기, 엎드린 아기, 누르는 가슴. 상태는 default, clearing, clear, asleep, face-down, no-breath, offline. 빈 잠자리에 아기만 눕힌다.",
      source: 'mobile/BackSleep.tsx',
      Demo: BackSleepDemo,
    },
    {
      id: "baby-warm",
      name: "아기 체온 보기",
      english: "Baby warm",
      description: "어린 아기의 열이나 낮은 체온을 지켜보다 늦는 일을 막는다.",
      behavior: ["잰 체온이 맞는 칸에 있으면 적는다.", "조금 높으면 겉싸개를 풀고, 조금 낮으면 엄마 품에 맨살로 안기고 정한 시간 뒤에 다시 잰다.", "다시 재도 칸을 벗어나 있거나, 처음부터 높은 금이나 낮은 금을 넘으면 바로 병원에 가게 한다.", "해열제를 먹이며 기다리는 길은 두지 않는다.", "축 처졌다는 단추는 체온과 상관없이 늘 둔다.", "옮긴 다음에는 보건소에 알리게 한다.", "체온은 안 잰 채로 시작하고, 다시 잴 때도 앞의 체온을 비운다.", "다시 잴 때는 앱이 시계로 알린다.", "온도와 시간은 앱이 넘긴다."],
      specs: [{ value: "높은 금을 넘으면", label: "바로 병원에 감" }, { value: "조금 낮으면", label: "맨살로 안고 다시 잼" }],
      a11y: ["체온과 맞는 칸, 할 일을 이어 읽는다."],
      prompt: "아기 체온 보기(Baby warm): 체온계, 체온, 맞는 칸, 높은 금, 낮은 금, 엄마 품, 다시 잴 때, 병원. 상태는 default, in-range, warm, cool, too-high, too-low, waiting, second-time, going, told, offline. 체온과 함께 먹는 것과 기운을 본다.",
      source: 'mobile/BabyWarm.tsx',
      Demo: BabyWarmDemo,
    },
    {
      id: "visitor-wash",
      name: "면회 손님 손 씻기",
      english: "Visitor wash",
      description: "손님의 감기나 설사가 아기에게 옮는 일을 막는다.",
      behavior: ["열, 기침, 설사, 눈병이 있는지부터 묻는다.", "있으면 오늘은 들이지 않고 영상으로 얼굴을 보여 드린다.", "없으면 손을 씻는 시간을 세고 정한 시간이 되어야 안내하기를 연다.", "들어온 뒤에도 기침을 한다는 단추를 두고 누르면 밖으로 모시게 한다.", "아픈 것을 탓하지 않고 누구인지 적어 내걸지 않는다.", "씻은 시간은 앱이 시계로 세어 넘기고 단추로 고친다.", "물을 것과 정한 시간은 앱이 넘긴다."],
      specs: [{ value: "아픈 데가 있으면", label: "영상으로 보여 드림" }, { value: "정한 시간이 안 되면", label: "계속 씻음" }],
      a11y: ["손님이 어디에 있는지와 씻은 시간, 정한 시간을 이어 읽는다."],
      prompt: "면회 손님 손 씻기(Visitor wash): 문, 손님, 아픈 데 묻기, 세면대, 물, 씻은 시간, 정한 시간, 영상으로 보는 얼굴. 상태는 default, asking, sick, washing, washed, inside, coughing, offline. 못 들어오면 영상으로 보여 드린다.",
      source: 'mobile/VisitorWash.tsx',
      Demo: VisitorWashDemo,
    },
    {
      id: "sick-apart",
      name: "아픈 아기 따로 두기",
      english: "Sick apart",
      description: "한 아기의 병이 다른 아기에게 옮는 일을 막는다.",
      behavior: ["어디가 아픈지 고르면 따로 두기, 병원으로 옮기기, 보건소에 알리기, 닦기를 이 차례로 하나씩 보인다.", "따로 둘 때는 다른 방, 가운과 장갑, 돌보는 한 사람을 본다.", "앞의 것을 하기 전에는 다음 것을 보이지 않는다.", "다른 아기도 아프다는 단추를 늘 두고 누르면 새로 받는 일과 면회를 멈추게 한다.", "이 말은 지금 할 일의 안내를 가리지 않고 함께 보인다.", "병 이름을 짐작해 말하지 않는다.", "부모님께 먼저 말하게 한다.", "볼 것과 전화할 곳은 앱이 넘긴다."],
      specs: [{ value: "병원에 가기 전이면", label: "알리기보다 옮기기부터" }, { value: "다른 아기도 아프면", label: "새로 받지 않음" }],
      a11y: ["아픈 아기의 수와 지금 할 일, 남은 일을 이어 읽는다."],
      prompt: "아픈 아기 따로 두기(Sick apart): 아기 침대 여럿, 떼어 놓은 침대, 아픈 아기 수, 구급차, 전화, 닦은 자리. 상태는 default, asking, setting-apart, moving, telling, wiping, done, spreading, offline. 부모님께 바로 말한다.",
      source: 'mobile/SickApart.tsx',
      Demo: SickApartDemo,
    },
    {
      id: "pad-hour",
      name: "산모 피 보기",
      english: "Pad hour",
      description: "피가 많이 나는 것을 흔한 일로 여겨 늦는 일을 막는다.",
      behavior: ["한 시간에 젖은 만큼을 네 칸으로 고른다.", "다 젖으면 적기를 숨기고 바로 전화하게 한다.", "달걀만 한 덩어리가 나왔다는 단추와 어지럽다는 단추를 늘 둔다.", "전화할 때는 눕히고 혼자 두지 않으며 젖은 패드를 버리지 않게 한다.", "적은 다음에는 한 시간 뒤에 다시 보게 한다.", "다들 그렇다는 말을 쓰지 않는다.", "젖은 만큼은 안 고른 채로 시작하고, 다시 볼 때도 비운다.", "다시 볼 때는 앱이 시계로 알린다.", "양은 앱이 넘긴다."],
      specs: [{ value: "한 시간에 다 젖으면", label: "바로 전화함" }, { value: "큰 덩어리가 나오면", label: "바로 전화함" }],
      a11y: ["한 시간에 젖은 만큼과 전화할 만큼인지를 이어 읽는다."],
      prompt: "산모 피 보기(Pad hour): 패드, 젖은 만큼, 한 시간, 다 젖은 금, 나온 덩어리, 누운 산모, 전화. 상태는 default, dry, some, half, full, clot, calling, noted, offline. 젖은 패드를 남겨 보여 준다.",
      source: 'mobile/PadHour.tsx',
      Demo: PadHourDemo,
    },
    {
      id: "mood-ask",
      name: "산모 마음 묻기",
      english: "Mood ask",
      description: "산모가 혼자 견디다 다치는 일을 막는다.",
      behavior: ["요즘 마음이 어떤지 편하게 묻는다.", "자주 운다면 안 센 채로 두고 며칠째인지 여쭙고 정한 날을 넘으면 진료를 잡아 드린다.", "죽고 싶다거나 아기를 해칠 것 같다는 말이 나왔다는 단추를 늘 두고, 누르면 혼자 두지 않고 함께 전화하게 한다.", "지금 다칠 것 같으면 119에 전화한다.", "아기는 다른 분이 돌본다.", "점수를 매기거나 병 이름을 말하지 않는다.", "방법을 묻고 적는 칸은 두지 않는다.", "날과 전화할 곳은 앱이 넘긴다."],
      specs: [{ value: "정한 날을 넘으면", label: "진료를 잡음" }, { value: "죽고 싶다고 하면", label: "혼자 두지 않고 함께 전화함" }],
      a11y: ["운 날의 수와 정한 날, 지금 할 일을 이어 읽는다."],
      prompt: "산모 마음 묻기(Mood ask): 산모, 곁에 앉은 나, 운 날의 수, 두 주의 금, 말풍선, 전화, 아기를 돌보는 분. 상태는 default, asking, doing-well, some-days, two-weeks, booked, staying, calling, offline. 곁에 앉아 끝까지 듣는다.",
      source: 'mobile/MoodAsk.tsx',
      Demo: MoodAskDemo,
    },
  ],
} satisfies KitGroup;
