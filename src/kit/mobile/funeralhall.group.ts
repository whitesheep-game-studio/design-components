import type { KitGroup } from '../types';
import { Demo as BodyTagDemo } from './BodyTag';
import { Demo as DeathPaperDemo } from './DeathPaper';
import { Demo as ColdBoxDemo } from './ColdBox';
import { Demo as LeaveTimeDemo } from './LeaveTime';
import { Demo as CoffinItemsDemo } from './CoffinItems';
import { Demo as CoffinCarryDemo } from './CoffinCarry';
import { Demo as NightCandleDemo } from './NightCandle';
import { Demo as PriceAskDemo } from './PriceAsk';

// 장례식장: WSDS 1.77.0 명세 예제.
export default {
  platform: 'mobile',
  group: '장례식장',
  order: 151,
  items: [
    {
      id: "body-tag",
      name: "모셔 나가기 전 이름 맞추기",
      english: "Body tag",
      description: "다른 분을 모시고 나가는 일을 막는다.",
      behavior: ["이름, 태어난 날, 안치 번호를 하나씩 이름표와 서류에서 읽게 한다.", "첫 사람이 다 맞추면 둘째 사람이 처음부터 다시 읽는다.", "이름이 비슷한 분이 같은 날 계시면 먼저 알린다.", "하나라도 다르면 모시고 나가는 단추를 없애고 칸을 닫고 책임자를 부르게 한다.", "다 맞으면 가족이 원할 때 얼굴을 뵙게 한다.", "고인을 번호로만 부르지 않는다.", "누구 잘못인지 쓰지 않는다.", "맞출 것은 앱이 넘긴다."],
      specs: [{ value: "하나라도 다르면", label: "멈추고 책임자를 부름" }, { value: "비슷한 이름이 있으면", label: "먼저 알림" }],
      a11y: ["몇 번째 사람이 무엇을 읽는지와 맞은 수를 이어 읽는다."],
      prompt: "모셔 나가기 전 이름 맞추기(Body tag): 이름표, 서류, 이름, 태어난 날, 안치 번호, 첫 사람, 둘째 사람, 이름이 비슷한 분, 다름, 가족에게 묻기. 상태는 default, first-reader, second-reader, similar-name, mismatch, matched, family-seen, offline. 두 사람이 따로 읽는다.",
      source: 'mobile/BodyTag.tsx',
      Demo: BodyTagDemo,
    },
    {
      id: "death-paper",
      name: "사망 서류 보기",
      english: "Death paper",
      description: "경찰 일이 끝나기 전에 날을 잡았다가 모두 무르는 일을 막는다.",
      behavior: ["서류에 적힌 사망 종류를 그대로 고르게 한다.", "병으로 돌아가셨으면 이름과 태어난 날을 맞춘 다음 날을 잡는다.", "사고나 다른 까닭이거나 모른다고 적혀 있으면 경찰에서 서류를 받을 때까지 입관과 발인을 점선으로 잠근다.", "언제 끝나는지를 짐작해 말하지 않고 맡은 경찰에게 물어보게 한다.", "이름이 틀리면 서류를 준 병원에서 고쳐 받게 한다.", "까닭을 가족에게 캐묻지 않는다.", "필요한 서류는 앱이 넘긴다."],
      specs: [{ value: "병이 아니거나 모르면", label: "경찰 서류를 받을 때까지 잠금" }, { value: "이름이 틀리면", label: "준 병원에서 고침" }],
      a11y: ["사망 종류와 잡을 수 있는 날, 기다리는 서류를 이어 읽는다."],
      prompt: "사망 서류 보기(Death paper): 사망진단서, 이름과 태어난 날, 사망 종류, 병으로, 사고나 다른 까닭, 모름, 경찰에서 받을 서류, 입관, 발인, 잠긴 날. 상태는 default, reading, by-illness, outside-cause, unknown, waiting-police, wrong-name, open, offline. 서류에 적힌 대로 고른다.",
      source: 'mobile/DeathPaper.tsx',
      Demo: DeathPaperDemo,
    },
    {
      id: "cold-box",
      name: "안치 칸 온도",
      english: "Cold box",
      description: "냉장이 고장 난 것을 늦게 알아 고인이 상하는 일을 막는다.",
      behavior: ["칸마다 온도를 수와 막대로 보이고 정한 온도를 금으로 긋는다.", "넘으면 문이 닫혔는지부터 보게 하고 정한 시간 뒤에 다시 잰다.", "다시 재도 넘으면 빈 칸으로 모시고 이름표를 두 사람이 맞추게 한다.", "전기가 나가면 비상 전기가 켜졌는지 보게 한다.", "옮긴 칸 번호와 시각을 남기고 가족에게 알리게 한다.", "온도만 보고 고인이 어떠시다고 말하지 않는다.", "온도와 시간은 앱이 넘긴다."],
      specs: [{ value: "다시 재도 넘으면", label: "빈 칸으로 모심" }, { value: "옮긴 다음에는", label: "두 사람이 이름을 맞춤" }],
      a11y: ["칸 번호와 온도, 정한 온도를 넘었는지 이어 읽는다."],
      prompt: "안치 칸 온도(Cold box): 안치 칸 여섯, 계신 칸, 빈 칸, 온도, 정한 온도, 열린 문, 다시 잰 온도, 비상 전기, 옮겨 모시기. 상태는 default, cold, too-warm, door-open, rechecking, moving, power-out, moved, offline. 문, 다시 재기, 옮기기 차례로 한다.",
      source: 'mobile/ColdBox.tsx',
      Demo: ColdBoxDemo,
    },
    {
      id: "leave-time",
      name: "발인 시각 거꾸로 잡기",
      english: "Leave time",
      description: "접수에 늦어 화장이 밀리는 일을 막는다.",
      behavior: ["화장 시각을 고르면 접수 마감, 가는 길, 발인식을 거꾸로 빼서 나서는 시각을 보인다.", "돌아가신 지 하루가 안 되는 시각은 막고 다음 시각을 고르게 한다.", "길이 막히면 나서는 시각을 당겨 보이고 가족에게 먼저 알리게 한다.", "이미 늦었으면 서두르라고 하지 않고 화장장에 전화하게 한다.", "버스가 빨리 달리면 된다고 쓰지 않는다.", "시각과 길은 앱이 넘긴다."],
      specs: [{ value: "하루가 안 됐으면", label: "그 시각을 막음" }, { value: "늦었으면", label: "화장장에 먼저 전화" }],
      a11y: ["나서는 시각을 먼저 읽고 식, 길, 접수, 화장 시각을 차례로 읽는다."],
      prompt: "발인 시각 거꾸로 잡기(Leave time): 화장 시각, 접수 마감, 가는 길, 발인식, 나서는 시각, 돌아가신 시각, 하루가 지나는 시각, 막히는 길, 늦음. 상태는 default, planned, road-slow, too-early, rebooked, leaving, late-called, offline. 접수 마감에서 거꾸로 뺀다.",
      source: 'mobile/LeaveTime.tsx',
      Demo: LeaveTimeDemo,
    },
    {
      id: "coffin-items",
      name: "관에 넣을 것 보기",
      english: "Coffin items",
      description: "터지거나 안 타는 것이 화장로에 들어가는 일을 막는다.",
      behavior: ["심장 박동기 같은 기기가 몸 안에 있는지 먼저 묻는다.", "모르면 병원에 물어보게 하고 알기 전에는 관을 닫지 않는다.", "있으면 맡은 사람이 꺼낸 것을 본 다음에 이어 간다.", "넣을 것을 하나씩 보이고 타는 것은 넣고 유리, 쇠, 건전지, 터지는 것은 가족에게 돌려준다.", "돌려줄 때는 버리라고 하지 않고 곁에 두시라고 말한다.", "가족 모르게 빼지 않는다.", "넣을 수 있는지는 앱이 화장장의 안내대로 넘긴다."],
      specs: [{ value: "기기가 있는지 모르면", label: "병원에 묻고 닫지 않음" }, { value: "유리와 건전지는", label: "가족에게 돌려드림" }],
      a11y: ["무엇을 넣고 무엇을 돌려주는지와 남은 수를 이어 읽는다."],
      prompt: "관에 넣을 것 보기(Coffin items): 관, 몸 안의 기기 묻기, 모름, 꺼냄, 편지, 면 손수건, 안경, 휴대전화, 라이터, 넣음, 가족에게 돌려줌. 상태는 default, asking-device, device-unknown, device-out, placing, returned, closed, offline. 까닭을 말하고 손에 돌려드린다.",
      source: 'mobile/CoffinItems.tsx',
      Demo: CoffinItemsDemo,
    },
    {
      id: "coffin-carry",
      name: "관 함께 들기",
      english: "Coffin carry",
      description: "관을 떨어뜨리거나 드는 사람이 다치는 일을 막는다.",
      behavior: ["빈 자리를 점선으로 보이고 여섯 자리가 차야 들게 한다.", "마주 선 두 사람의 키가 많이 다르면 자리를 바꾸게 한다.", "무게가 정한 끝을 넘으면 들지 않고 바퀴 달린 대를 쓴다.", "한 사람이 말하고 모두 함께 들고 함께 내린다.", "계단 앞에서 한 번 멈춘다.", "힘들다는 단추를 늘 두고 누르면 그 자리에서 천천히 내려놓는다.", "못 드는 가족에게는 곁에서 걷게 한다.", "무게의 끝은 앱이 넘긴다."],
      specs: [{ value: "정한 무게를 넘으면", label: "바퀴 달린 대로 모심" }, { value: "힘들다고 하면", label: "그 자리에서 내려놓음" }],
      a11y: ["찬 자리의 수와 지금 할 일을 이어 읽는다."],
      prompt: "관 함께 들기(Coffin carry): 관, 여섯 자리, 키가 비슷한 짝, 무게, 드는 무게의 끝, 바퀴 달린 대, 발쪽 먼저, 계단, 쉬는 곳, 내려놓기. 상태는 default, placing-bearers, uneven, too-heavy, on-cart, lifting, stairs, resting, arrived, offline. 힘들면 바로 내려놓는다.",
      source: 'mobile/CoffinCarry.tsx',
      Demo: CoffinCarryDemo,
    },
    {
      id: "night-candle",
      name: "밤에 촛불과 향 보기",
      english: "Night candle",
      description: "모두 잠든 사이 빈소에 불이 나는 일을 막는다.",
      behavior: ["깨어 있는 사람이 있는지 먼저 묻는다.", "없으면 초와 향을 하나씩 끄게 하고 다 끄기 전에는 불을 낮추는 일로 넘어가지 않는다.", "끈 자리에는 전기 초를 켜 준다.", "꽃이 초에 정한 틈보다 가까우면 먼저 옮긴다.", "향을 끊으면 안 된다고 믿는 가족에게는 까닭을 말하고 전기 초를 권하며 나무라지 않는다.", "연기가 나면 영정을 챙기러 가지 않고 알리고 나가서 전화하게 한다.", "틈은 앱이 넘긴다."],
      specs: [{ value: "깬 사람이 없으면", label: "하나씩 끄고 전기 초로" }, { value: "연기가 나면", label: "알리고 나가서 전화" }],
      a11y: ["켜진 불의 수와 할 일을 이어 읽는다.", "연기가 난다고 누르면 나가라는 말을 바로 읽는다."],
      prompt: "밤에 촛불과 향 보기(Night candle): 제단, 초 둘, 향, 가까운 꽃, 둘 틈, 지키는 사람, 끄기, 전기 초, 연기, 알리고 나가기. 상태는 default, someone-awake, flower-close, nobody, putting-out, electric, smoke, all-out, offline. 하나씩 끄고 전기 초로 바꾼다.",
      source: 'mobile/NightCandle.tsx',
      Demo: NightCandleDemo,
    },
    {
      id: "price-ask",
      name: "값 먼저 보고 고르기",
      english: "Price ask",
      description: "슬프고 바쁠 때 모르고 비싼 것을 사는 일을 막는다.",
      behavior: ["수의, 관, 꽃을 하나씩 값과 함께 보인다.", "가져온 것 쓰기와 안 하기를 사는 것과 같은 크기로 둔다.", "더한 값이 처음 말한 값을 넘으면 무엇이 늘었는지 먼저 보이고 가족이 봤다고 한 다음에 정한다.", "비싼 것을 좋은 마음이라고 쓰지 않는다.", "지금 안 정하면 안 된다고 재촉하지 않고 나중에 정하기를 둔다.", "값은 앱이 벽에 붙인 값표에서 넘긴다."],
      specs: [{ value: "처음 말한 값을 넘으면", label: "늘어난 것을 먼저 보임" }, { value: "가져온 것이 있으면", label: "그것을 씀" }],
      a11y: ["물건과 값, 모두 더한 값과 처음 말한 값을 이어 읽는다."],
      prompt: "값 먼저 보고 고르기(Price ask): 물건 셋, 값, 가져온 것 쓰기, 안 하기, 모두 더한 값, 처음 말한 값, 늘어난 값, 가족이 봄. 상태는 default, listing, picked, own, skipped, over-first, told, agreed, offline. 안 하기를 같은 크기로 둔다.",
      source: 'mobile/PriceAsk.tsx',
      Demo: PriceAskDemo,
    },
  ],
} satisfies KitGroup;
