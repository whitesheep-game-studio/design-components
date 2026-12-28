import type { KitGroup } from '../types';
import { Demo as StockOrderDemo } from './StockOrder';
import { Demo as OrderBookDemo } from './OrderBook';
import { Demo as HoldingsViewDemo } from './HoldingsView';
import { Demo as DividendCalendarDemo } from './DividendCalendar';
import { Demo as PriceAlertDemo } from './PriceAlert';
import { Demo as RiskProfileDemo } from './RiskProfile';
import { Demo as RecurringInvestDemo } from './RecurringInvest';
import { Demo as FundFactsDemo } from './FundFacts';

// 투자: WSDS 1.30.0 명세 예제.
export default {
  platform: 'mobile',
  group: '투자',
  order: 99,
  items: [
    {
      id: "stock-order",
      name: "주식 주문하기",
      english: "Stock order",
      description: "수와 값을 잘못 넣지 않는다.",
      behavior: ["사기와 팔기를 글로 크게 쓰고 색만으로 가르지 않는다.", "모두 얼마와 드는 돈을 함께 셈한다.", "지금 값과 많이 다르면 잘못 넣었는지 묻는다.", "내기 전에 한 줄로 다시 읽어 준다.", "낸 것과 이뤄진 것을 가른다.", "장이 닫혔으면 언제 들어가는지 쓴다.", "서두르게 하는 말을 두지 않는다."],
      specs: [{ value: "내기 전", label: "한 줄로 다시" }, { value: "낸 것과", label: "이뤄진 것을 가름" }],
      a11y: ["확인 창 제목이 \"가나전자 10주를 사요\"처럼 말이 된다.", "틀린 첫 칸으로 초점을 옮긴다."],
      prompt: "주식 주문하기(Stock order): 사기·팔기, 종목, 몇 주, 값 정하는 길, 모두 얼마, 드는 돈, 살 수 있는 돈, 확인, 취소. 상태는 default, buy, sell, market-price, not-enough, off-tick, far-price, closed, confirming, sent, partly-filled, cancelled, failed, offline. 내기 전에 한 줄로 읽어 준다.",
      source: 'mobile/StockOrder.tsx',
      Demo: StockOrderDemo,
    },
    {
      id: "order-book",
      name: "호가 보기",
      english: "Order book",
      description: "바로 이뤄질 값을 안다.",
      behavior: ["팔려는 값과 사려는 값에 이름을 붙인다.", "줄을 눌러도 바로 사지 않고 값 칸에 넣기만 한다.", "사이가 넓거나 쌓인 것이 적으면 생각한 값과 다를 수 있다고 쓴다.", "수가 바뀔 때 번쩍이지 않는다.", "늦게 온 것이면 언제 것인지 쓴다.", "곧 오른다고 읽히는 말을 쓰지 않는다."],
      specs: [{ value: "누르면", label: "값 칸에 넣기만" }, { value: "사이가 넓으면", label: "알려 줌" }],
      a11y: ["표로 읽히고 바뀔 때마다 읽지 않는다.", "누르면 \"값 칸에 넣었어요\"라고 알린다."],
      prompt: "호가 보기(Order book): 팔려는 값과 수, 사려는 값과 수, 가장 가까운 둘, 사이, 언제 것, 멈춤. 상태는 default, wide-gap, thin, halted, closed, stale, loading, offline, error. 언제 것인지 쓴다.",
      source: 'mobile/OrderBook.tsx',
      Demo: OrderBookDemo,
    },
    {
      id: "holdings-view",
      name: "가진 투자 보기",
      english: "Holdings view",
      description: "한곳에 몰렸는지 안다.",
      behavior: ["넣은 돈과 지금 값과 차이를 함께 쓴다.", "오르내림은 색과 \"늘었어요·줄었어요\"로 쓴다.", "한 종목이 정한 몫을 넘으면 알리되 팔라고 하지 않는다.", "금액 가리기를 두고 다음에도 지킨다.", "하루 오르내림을 크게 띄우지 않는다.", "축하나 겁주는 그림을 두지 않는다."],
      specs: [{ value: "세 수", label: "넣은 돈·지금·차이" }, { value: "가리기", label: "읽는 말도 함께" }],
      a11y: ["몫은 \"가나전자, 전체의 45%\"로 읽는다.", "가렸을 때는 읽는 말에서도 가린다."],
      prompt: "가진 투자 보기(Holdings view): 모두 얼마, 넣은 돈, 차이, 종목마다 몫, 몰림, 나누는 길, 언제 값, 금액 가리기. 상태는 default, concentrated, hidden, by-kind, stale, empty, loading, offline, error. 한곳에 몰린 것을 알린다.",
      source: 'mobile/HoldingsView.tsx',
      Demo: HoldingsViewDemo,
    },
    {
      id: "dividend-calendar",
      name: "배당 받는 날",
      english: "Dividend calendar",
      description: "들어올 돈과 아직 모르는 돈을 가른다.",
      behavior: ["정해진 것과 지난해로 어림한 것을 가른다.", "세금 떼기 전인지 뒤인지 쓴다.", "받으려면 언제까지 가지고 있어야 하는지 쓴다.", "줄거나 없어진 것은 숨기지 않는다.", "어림한 돈을 더할 때는 따로 더한다.", "배당이 크다고 좋은 것처럼 줄 세우지 않는다."],
      specs: [{ value: "어림은", label: "따로 더함" }, { value: "세금", label: "뗀 뒤인지 씀" }],
      a11y: ["\"어림\"을 글로 쓴다.", "달마다 제목이 있다."],
      prompt: "배당 받는 날(Dividend calendar): 달마다 종목과 날과 돈, 정해짐·어림, 세금 뗀 뒤, 가지고 있어야 하는 날, 받음. 상태는 default, estimated, received, cut, no-date, empty, loading, offline, error. 정해진 것과 어림을 가른다.",
      source: 'mobile/DividendCalendar.tsx',
      Demo: DividendCalendarDemo,
    },
    {
      id: "price-alert",
      name: "값 알림",
      english: "Price alert",
      description: "하루 내내 들여다보지 않는다.",
      behavior: ["지금 값에서 몇 퍼센트 떨어졌는지 함께 쓴다.", "이미 넘은 값이면 저장하기 전에 알린다.", "처음에는 한 번만 울리게 둔다.", "알림에는 값이 됐다고만 쓰고 사라거나 팔라고 하지 않는다.", "늦게 올 수 있다고 쓴다.", "밤에는 울리지 않게 고를 수 있다."],
      specs: [{ value: "처음에는", label: "한 번만" }, { value: "알림 글", label: "값만 말함" }],
      a11y: ["스위치 이름에 종목과 값을 넣는다.", "저장하면 언제 울리는지 한 줄로 읽는다."],
      prompt: "값 알림(Price alert): 종목, 지금 값, 넘으면·내려가면, 값, 한 번만·날마다, 언제까지, 켜고 끄기, 울린 것. 상태는 default, invalid, already-met, saved, fired, expired, no-permission, empty, failed, offline. 한 번만 울리게 시작한다.",
      source: 'mobile/PriceAlert.tsx',
      Demo: PriceAlertDemo,
    },
    {
      id: "risk-profile",
      name: "투자 성향 살피기",
      english: "Risk profile",
      description: "견딜 수 없는 것을 사지 않는다.",
      behavior: ["물음은 잃을 수 있는 돈을 실제 금액으로 묻는다.", "답을 이끌거나 높은 결과가 좋은 것처럼 쓰지 않는다.", "결과마다 어떤 답 때문인지 쓴다.", "맞지 않는 상품이면 무엇이 맞지 않는지 분명히 쓰고 그 버튼을 크게 두지 않는다.", "같은 날 크게 바뀐 답은 왜 바뀌었는지 묻는다.", "본 날과 다시 볼 날을 쓴다."],
      specs: [{ value: "잃는 돈을", label: "금액으로 물음" }, { value: "맞지 않으면", label: "무엇 때문인지" }],
      a11y: ["물음마다 라디오 묶음이다.", "결과가 나오면 제목으로 초점을 옮긴다."],
      prompt: "투자 성향 살피기(Risk profile): 물음과 답, 몇 개 남음, 결과와 까닭, 맞지 않는 것, 다시 하기, 본 날. 상태는 default, answering, invalid, result, mismatch, changed-much, expired, failed, offline. 까닭을 함께 쓴다.",
      source: 'mobile/RiskProfile.tsx',
      Demo: RiskProfileDemo,
    },
    {
      id: "recurring-invest",
      name: "다달이 모으기",
      english: "Recurring invest",
      description: "무엇이 언제 나가는지 안다.",
      behavior: ["처음 나가는 날과 한 해에 넣는 돈을 쓴다.", "앞으로 얼마가 될지는 그리지 않는다.", "쉬는 날이면 다음 여는 날이라고 쓴다.", "이번만 건너뛰기와 멈추기를 가르고 둘 다 같은 자리에 둔다.", "돈이 모자라 못 샀으면 다시 사지 않고 알린다.", "멈춰도 가진 것은 그대로라고 쓴다."],
      specs: [{ value: "이번만", label: "건너뛸 수 있음" }, { value: "앞날의 돈", label: "그리지 않음" }],
      a11y: ["다음 나가는 날과 돈을 한 줄로 읽는다.", "멈춘 뒤 되돌리기로 초점을 옮긴다."],
      prompt: "다달이 모으기(Recurring invest): 무엇, 얼마, 언제, 처음 나가는 날, 한 해 모이는 돈, 멈추기, 건너뛰기, 못 산 까닭. 상태는 default, invalid, not-enough, holiday, paused, skipped, saved, stopped, failed, offline. 멈추는 길을 바로 둔다.",
      source: 'mobile/RecurringInvest.tsx',
      Demo: RecurringInvestDemo,
    },
    {
      id: "fund-facts",
      name: "펀드 살피기",
      english: "Fund facts",
      description: "드는 돈과 잃을 수 있음을 알고 고른다.",
      behavior: ["원금을 잃을 수 있다고 위에 쓴다.", "드는 돈은 퍼센트와 100만 원에 얼마인지를 함께 쓴다.", "가장 좋았던 해와 가장 나빴던 해를 같은 크기로 둔다.", "지난 성적이 앞날을 말하지 않는다고 쓴다.", "찾는 데 며칠 걸리는지와 일찍 찾으면 드는 돈을 쓴다.", "추천이나 인기 표시를 두지 않는다."],
      specs: [{ value: "드는 돈", label: "100만 원에 얼마" }, { value: "나빴던 해", label: "같은 크기로" }],
      a11y: ["위험 등급은 \"6단계 가운데 2번째로 위험해요\"로 읽는다.", "표마다 제목이 있다."],
      prompt: "펀드 살피기(Fund facts): 한 줄 설명, 무엇에 넣는지, 드는 돈을 금액으로, 가장 많이 잃은 때, 언제 찾을 수 있는지, 원금, 문서. 상태는 default, high-risk, high-cost, new-fund, closed, compared, loading, offline, error. 드는 돈을 금액으로 쓴다.",
      source: 'mobile/FundFacts.tsx',
      Demo: FundFactsDemo,
    },
  ],
} satisfies KitGroup;
