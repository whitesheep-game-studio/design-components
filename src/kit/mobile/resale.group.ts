import type { KitGroup } from '../types';
import { Demo as ResaleItemDemo } from './ResaleItem';
import { Demo as SellFormDemo } from './SellForm';
import { Demo as PriceGuideDemo } from './PriceGuide';
import { Demo as PriceOfferDemo } from './PriceOffer';
import { Demo as MeetupPlannerDemo } from './MeetupPlanner';
import { Demo as TradeStatusDemo } from './TradeStatus';
import { Demo as TradeReviewDemo } from './TradeReview';
import { Demo as ScamCheckDemo } from './ScamCheck';

// 중고거래: WSDS 1.23.0 명세 예제.
export default {
  platform: 'mobile',
  group: '중고거래',
  order: 73,
  items: [
    {
      id: "resale-item",
      name: "중고 물건 보기",
      english: "Resale item",
      description: "만나기 전에 살지 말지 정한다.",
      behavior: ["흠을 숨은 곳에 두지 않고 상태 바로 아래에 쓴다.", "예약됨과 팔림은 사진 위 글로 쓰고 말 걸기를 막는다.", "값이 바뀌었으면 전 값과 바뀐 날을 쓴다.", "집 주소는 보이지 않고 동네까지만 쓴다."],
      specs: [{ value: "상태 바로 아래", label: "흠" }, { value: "동네까지", label: "보이는 곳" }],
      a11y: ["상태는 글로 쓴다.", "사진마다 무엇을 찍었는지 읽힌다.", "관심 버튼은 눌림 상태를 알린다."],
      prompt: "중고 물건 보기(Resale item): 사진 자리, 값, 상태와 흠, 산 때, 빠진 것, 거래할 곳, 파는 사람, 말 걸기. 상태는 on-sale, reserved, sold, price-changed, mine, removed, loading, offline, error. 흠을 위에 쓴다.",
      source: 'mobile/ResaleItem.tsx',
      Demo: ResaleItemDemo,
    },
    {
      id: "sell-form",
      name: "팔 물건 올리기",
      english: "Sell form",
      description: "묻고 답하는 일을 줄이고 빨리 판다.",
      behavior: ["상태는 \"좋음\"이 아니라 \"쓴 자국이 조금 있어요\"처럼 뜻으로 고른다.", "흠이 없다고 고르기 전에는 흠을 비울 수 없다.", "팔 수 없는 물건 같으면 까닭과 근거를 알리고 고칠 길을 준다.", "못 올리면 쓴 것이 남는다."],
      specs: [{ value: "뜻으로", label: "상태 고르기" }, { value: "먼저 알림", label: "팔 수 없는 것" }],
      a11y: ["빠진 칸으로 초점을 옮긴다.", "사진마다 순서와 빼기 버튼이 있다.", "값은 쉼표를 넣어 읽힌다."],
      prompt: "팔 물건 올리기(Sell form): 사진, 이름, 상태 고르기, 흠, 값 또는 나눔, 거래할 곳, 팔 수 없는 것 알림, 미리 보기, 올리기. 상태는 default, invalid, no-photo, not-allowed, previewing, sending, sent, failed, blocked, offline. 상태를 뜻으로 고르게 한다.",
      source: 'mobile/SellForm.tsx',
      Demo: SellFormDemo,
    },
    {
      id: "price-guide",
      name: "시세 보기",
      english: "Price guide",
      description: "너무 싸거나 비싸게 정하지 않는다.",
      behavior: ["올린 값이 아니라 팔린 값으로 셈한다.", "가운데 값과 많이 팔린 범위를 함께 쓴다.", "몇 건을 언제부터 모았는지 쓴다.", "다섯 건이 안 되면 범위를 그리지 않는다.", "얼마에 팔라고 정하지 않는다."],
      specs: [{ value: "팔린 값", label: "셈하는 값" }, { value: "다섯 건", label: "범위를 그리는 바닥" }],
      a11y: ["막대는 글로도 읽힌다.", "내 값이 범위의 어디인지 말로 쓴다.", "비슷한 물건은 목록이다."],
      prompt: "시세 보기(Price guide): 가운데 값, 많이 팔린 범위, 막대, 내 값의 자리, 몇 건과 언제 것, 비슷한 물건 목록. 상태는 default, few-samples, no-sample, my-price, loading, offline, error. 몇 건인지 쓴다.",
      source: 'mobile/PriceGuide.tsx',
      Demo: PriceGuideDemo,
    },
    {
      id: "price-offer",
      name: "값 제안",
      english: "Price offer",
      description: "서로 불편하지 않게 값을 정한다.",
      behavior: ["파는 값과의 차이를 돈과 비율로 쓴다.", "받기 전에 얼마에 파는지 한 번 더 묻는다.", "거절에는 까닭을 쓰지 않아도 된다.", "언제까지 답해야 하는지 쓰고, 지나면 저절로 끝나며 판 것이 아니다.", "안 깎는 물건이면 처음부터 제안을 막고 그렇게 쓴다."],
      specs: [{ value: "돈과 비율", label: "차이" }, { value: "한 번 더", label: "받기 전" }],
      a11y: ["차례는 목록이고 누가 제안했는지 읽는다.", "값이 바뀌면 차이를 알린다.", "답이 오면 제목을 알린다."],
      prompt: "값 제안(Price offer): 파는 값, 제안한 값과 차이, 주고받은 차례, 남은 때, 받기·다시 제안·거절. 상태는 default, invalid, waiting, countered, accepted, declined, expired, sending, failed, offline. 차이를 돈으로 쓴다.",
      source: 'mobile/PriceOffer.tsx',
      Demo: PriceOfferDemo,
    },
    {
      id: "meetup-planner",
      name: "만날 약속 잡기",
      english: "Meetup planner",
      description: "어긋나지 않고 안전하게 만난다.",
      behavior: ["사람이 많고 밝은 곳을 먼저 보이되 안전하다고 약속하지 않는다.", "둘 다 좋다고 해야 약속이다.", "늦으면 몇 분인지 고르게 한다.", "만날 때까지만 위치를 나누고 처음에는 꺼 둔다.", "그만두면 상대에게 알려진다고 쓴다."],
      specs: [{ value: "둘 다", label: "약속이 되는 때" }, { value: "처음엔 끔", label: "위치 나누기" }],
      a11y: ["때는 요일까지 읽는다.", "약속이 정해지면 제목을 알린다.", "지도 없이 글만으로 찾아갈 수 있다."],
      prompt: "만날 약속 잡기(Meetup planner): 되는 때 고르기, 만날 곳, 약속 카드, 가는 중 알림, 늦음, 바꾸기와 그만두기. 상태는 default, proposed, agreed, on-my-way, running-late, no-show, canceled, sending, failed, offline. 둘 다 고른 뒤에 정한다.",
      source: 'mobile/MeetupPlanner.tsx',
      Demo: MeetupPlannerDemo,
    },
    {
      id: "trade-status",
      name: "거래 진행",
      english: "Trade status",
      description: "누가 무엇을 할 차례인지 안다.",
      behavior: ["돈이 누구에게 있는지 가장 먼저 쓴다.", "받았어요를 누르면 돈이 넘어가고 되돌리기 어렵다고 쓴다.", "저절로 끝나는 날과 그 전에 할 일을 쓴다.", "문제가 있으면 돈을 붙잡아 둔다고 알린다.", "상대가 할 차례면 기다리면 된다고 쓴다."],
      specs: [{ value: "맨 먼저", label: "돈이 있는 곳" }, { value: "한 번 더", label: "받았어요" }],
      a11y: ["단계는 순서 있는 목록이고 지금 단계를 알린다.", "되돌리기 어려운 버튼은 한 번 더 묻는다."],
      prompt: "거래 진행(Trade status): 지금 단계와 내가 할 일, 돈이 있는 곳, 단계, 받았어요, 문제 있어요, 저절로 끝나는 날. 상태는 paid, shipped, arrived, confirmed, problem, refunded, canceled, sending, failed, loading, offline, error. 돈이 있는 곳을 쓴다.",
      source: 'mobile/TradeStatus.tsx',
      Demo: TradeStatusDemo,
    },
    {
      id: "trade-review",
      name: "거래 후기",
      english: "Trade review",
      description: "다음 사람이 믿을 만한지 안다.",
      behavior: ["\"시간을 지켰어요\"처럼 있었던 일을 고르게 한다.", "둘 다 쓰거나 날이 지나야 보인다고 쓴다.", "나쁜 일은 후기에만 쓰지 않고 알리는 길을 함께 준다.", "이름과 전화번호가 들어 있으면 올리기 전에 알린다."],
      specs: [{ value: "있었던 일", label: "고르는 것" }, { value: "둘 다 쓴 뒤", label: "보이는 때" }],
      a11y: ["고른 것은 눌림 상태로 알린다.", "별 대신 글로 고른다.", "언제 보이는지 읽는다."],
      prompt: "거래 후기(Trade review): 어땠나요, 있었던 일 고르기, 한마디, 나만 보이는 알림, 서로 쓴 뒤 보이기, 고칠 수 있는 날. 상태는 default, invalid, waiting-other, published, editing, sending, sent, failed, expired, offline. 있었던 일을 고르게 한다.",
      source: 'mobile/TradeReview.tsx',
      Demo: TradeReviewDemo,
    },
    {
      id: "scam-check",
      name: "사기인지 살피기",
      english: "Scam check",
      description: "속기 전에 멈추고 할 일을 안다.",
      behavior: ["어떤 말 때문인지 그 말을 그대로 보인다.", "상대를 사기꾼이라고 부르지 않고 \"이런 말은 위험해요\"라고 쓴다.", "신호가 없어도 안전하다고 하지 않는다.", "이미 보냈으면 은행과 경찰에 알리는 차례를 먼저 쓴다.", "대화를 살피는 일은 기기 안에서 한다."],
      specs: [{ value: "그대로", label: "찾은 말" }, { value: "하지 않음", label: "안전하다는 말" }],
      a11y: ["찾은 신호의 수를 알린다.", "상대의 말은 인용이다.", "전화 버튼 이름에 어디인지 넣는다."],
      prompt: "사기인지 살피기(Scam check): 찾은 신호와 그 말, 왜 위험한지, 하지 말 것, 할 일, 이미 보냈다면, 신고하는 곳. 상태는 no-sign, some-signs, strong-signs, already-sent, checking, dismissed, offline. 위험한 말을 그대로 보인다.",
      source: 'mobile/ScamCheck.tsx',
      Demo: ScamCheckDemo,
    },
  ],
} satisfies KitGroup;
