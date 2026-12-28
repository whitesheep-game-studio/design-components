import type { KitGroup } from '../types';
import { Demo as CheckoutRegisterDemo } from './CheckoutRegister';
import { Demo as SplitPaymentDemo } from './SplitPayment';
import { Demo as CashCountDemo } from './CashCount';
import { Demo as CounterRefundDemo } from './CounterRefund';
import { Demo as TableStatusDemo } from './TableStatus';
import { Demo as WalkInListDemo } from './WalkInList';
import { Demo as SalesTodayDemo } from './SalesToday';
import { Demo as SoldOutSwitchDemo } from './SoldOutSwitch';

// 가게 운영: WSDS 1.29.0 명세 예제.
export default {
  platform: 'mobile',
  group: '가게 운영',
  order: 98,
  items: [
    {
      id: "checkout-register",
      name: "계산대",
      english: "Checkout register",
      description: "줄이 길어도 틀리지 않게 계산한다.",
      behavior: ["받을 돈을 가장 크게 둔다.", "같은 물건을 누르면 수가 는다.", "뺀 것은 바로 되돌린다.", "현금이면 받은 돈을 넣어 거스름돈을 크게 보인다.", "카드가 안 되면 돈이 나갔는지 먼저 확인하게 하고 다시 긁으라고만 하지 않는다.", "나이를 살필 물건이면 멈추고 묻는다.", "현금영수증을 묻는다."],
      specs: [{ value: "받을 돈", label: "가장 크게" }, { value: "카드가 안 되면", label: "나갔는지 먼저" }],
      a11y: ["담을 때마다 물건과 모두 더한 돈을 짧게 읽는다.", "거스름돈으로 초점을 옮긴다.", "누를 곳은 48 이상이다."],
      prompt: "계산대(Checkout register): 물건 단추, 담은 것과 수, 빼기, 깎기, 받을 돈, 받는 길, 거스름돈, 영수증, 잠깐 미루기. 상태는 default, empty, item-added, item-removed, age-check, cash, change-due, card-waiting, card-failed, paid, held, offline. 받을 돈을 크게 쓴다.",
      source: 'mobile/CheckoutRegister.tsx',
      Demo: CheckoutRegisterDemo,
    },
    {
      id: "split-payment",
      name: "나눠 내기",
      english: "Split payment",
      description: "누가 냈는지 헷갈리지 않는다.",
      behavior: ["똑같이, 먹은 것대로, 돈을 정해서 가운데 고른다.", "나누어 떨어지지 않는 돈은 누가 더 내는지 쓴다.", "한 명이 낼 때마다 남은 돈을 다시 보인다.", "한 명의 카드가 안 돼도 다른 사람이 낸 것은 그대로 둔다.", "다 받기 전에는 끝내지 못한다.", "낸 뒤에는 나누는 길을 바꾸지 못한다."],
      specs: [{ value: "나누는 길", label: "셋" }, { value: "남은 돈", label: "낼 때마다" }],
      a11y: ["사람마다 버튼 이름에 몇째 사람과 돈을 넣는다.", "남은 돈을 알린다."],
      prompt: "나눠 내기(Split payment): 모두 얼마, 나누는 길, 사람마다 낼 돈, 냈어요, 남은 돈, 되돌리기, 끝내기. 상태는 default, even, by-item, custom, remainder, part-paid, over, card-failed, all-paid, failed, offline. 남은 돈을 쓴다.",
      source: 'mobile/SplitPayment.tsx',
      Demo: SplitPaymentDemo,
    },
    {
      id: "cash-count",
      name: "돈통 세기",
      english: "Cash count",
      description: "모자란 돈을 그날 안다.",
      behavior: ["먼저 세고 나서 있어야 할 돈을 보인다.", "미리 보이면 그 수에 맞추게 된다.", "다르면 다시 셀지 까닭을 쓸지 고르게 한다.", "모자란 돈을 사람 탓으로 쓰지 않는다.", "있어야 할 돈은 어떻게 셈했는지 보인다.", "마감한 뒤에는 고친 것이 따로 남는다."],
      specs: [{ value: "센 뒤에", label: "있어야 할 돈" }, { value: "다르면", label: "다시 세거나 까닭" }],
      a11y: ["돈마다 이름이 있는 수 칸이다.", "\"만 원 12장, 120,000원\"으로 읽는다."],
      prompt: "돈통 세기(Cash count): 돈마다 몇 장, 센 돈, 있어야 할 돈, 차이, 까닭, 내일 남길 돈, 은행에 넣을 돈, 마감하기. 상태는 default, counting, matched, short, over, reason-needed, recounted, closed, failed, offline. 센 뒤에 보인다.",
      source: 'mobile/CashCount.tsx',
      Demo: CashCountDemo,
    },
    {
      id: "counter-refund",
      name: "가게에서 돌려주기",
      english: "Counter refund",
      description: "돈이 두 번 나가지 않는다.",
      behavior: ["산 길 그대로 돌려준다.", "이미 돌려준 물건은 고를 수 없고 언제 돌려줬는지 쓴다.", "쿠폰을 썼으면 낸 돈만 돌려주고 셈을 보인다.", "날이 지나도 막기만 하지 않고 누가 허락하는지 쓴다.", "카드는 돈이 언제 들어오는지 쓴다.", "다시 팔 수 있는 물건만 재고로 돌린다."],
      specs: [{ value: "산 길", label: "그대로" }, { value: "이미 돌려준 것", label: "고를 수 없음" }],
      a11y: ["돌려줄 돈이 바뀌면 한 번 읽는다.", "확인 창은 돈과 길을 먼저 읽는다."],
      prompt: "가게에서 돌려주기(Counter refund): 영수증 찾기, 산 것 고르기, 까닭, 물건이 어떤지, 돌려줄 돈, 돌려줄 길, 확인, 영수증. 상태는 default, searching, not-found, already-refunded, past-date, partial, no-receipt, confirming, refunded, failed, offline. 산 길로 돌려준다.",
      source: 'mobile/CounterRefund.tsx',
      Demo: CounterRefundDemo,
    },
    {
      id: "table-status",
      name: "식탁 살피기",
      english: "Table status",
      description: "손님을 오래 세워 두지 않는다.",
      behavior: ["할 일이 있는 식탁을 먼저 둔다.", "걸음은 비었음·먹는 중·계산·치우기로 쓴다.", "사람 수를 넣으면 앉을 수 있는 식탁만 고르게 한다.", "오래 앉은 손님을 빨갛게 하지 않는다.", "예약한 식탁은 언제부터인지 쓴다.", "바꾼 것은 되돌릴 수 있다."],
      specs: [{ value: "할 일", label: "있는 식탁부터" }, { value: "사람 수", label: "맞는 식탁만" }],
      a11y: ["그림만 두지 않고 목록으로도 준다.", "\"3번, 4명 자리, 치울 차례\"로 읽는다."],
      prompt: "식탁 살피기(Table status): 식탁마다 번호·자리 수·지금 걸음·앉은 지 얼마, 할 일, 앉히기, 치웠어요, 합치기. 상태는 default, empty-table, seated, waiting-food, wants-bill, to-clean, reserved, combined, party-too-big, loading, failed, offline. 할 일을 먼저 보인다.",
      source: 'mobile/TableStatus.tsx',
      Demo: TableStatusDemo,
    },
    {
      id: "walk-in-list",
      name: "기다리는 손님",
      english: "Walk-in list",
      description: "얼마나 기다릴지 솔직히 말한다.",
      behavior: ["기다릴 때를 \"20~30분\"처럼 폭으로 쓴다.", "이름은 부르는 이름만, 전화번호는 알릴 때만 받고 그날 지운다고 쓴다.", "작은 식탁이 나면 왜 뒤 팀이 먼저인지 쓴다.", "불렀는데 안 오면 바로 빼지 않고 몇 분 기다리는지 정한다.", "뺀 것은 되돌릴 수 있다."],
      specs: [{ value: "폭으로", label: "20~30분" }, { value: "안 오면", label: "바로 빼지 않음" }],
      a11y: ["부르기 버튼 이름에 팀을 넣는다.", "차례가 바뀌면 알린다."],
      prompt: "기다리는 손님(Walk-in list): 기다리는 팀 수, 팀마다 차례·사람 수·기다린 분, 말할 때, 부르기, 앉혔어요, 안 왔어요, 더하기. 상태는 default, adding, invalid, called, no-show, seated, skipped-size, undone, full, empty, failed, offline. 폭으로 말한다.",
      source: 'mobile/WalkInList.tsx',
      Demo: WalkInListDemo,
    },
    {
      id: "sales-today",
      name: "오늘 판 것",
      english: "Sales today",
      description: "한창 바쁜 때와 잘 팔린 것을 안다.",
      behavior: ["어제가 아니라 지난주 같은 요일의 같은 때까지와 견준다.", "아직 장사 중이면 \"지금까지\"라고 쓴다.", "돌려준 돈을 뺐는지 쓴다.", "비 온 날처럼 다른 까닭이 있으면 함께 적을 수 있다.", "줄었다고 빨갛게 겁주지 않는다.", "일한 사람마다 판 돈을 줄 세우지 않는다."],
      specs: [{ value: "같은 요일", label: "같은 때까지" }, { value: "돌려준 돈", label: "뺐는지 씀" }],
      a11y: ["막대마다 때와 돈을 글로 준다.", "오르고 내림을 말로 쓴다."],
      prompt: "오늘 판 것(Sales today): 오늘 판 돈, 지난주 같은 요일 같은 때와 견줌, 손님 수, 때마다 막대, 잘 팔린 것, 돌려준 돈, 마감 전 표시. 상태는 default, before-open, open, closed, unusual, late-data, empty, loading, offline, error. 같은 때까지와 견준다.",
      source: 'mobile/SalesToday.tsx',
      Demo: SalesTodayDemo,
    },
    {
      id: "sold-out-switch",
      name: "다 팔린 것 내리기",
      english: "Sold-out switch",
      description: "없는 것을 주문받지 않는다.",
      behavior: ["내리면 가게 화면·배달 앱·키오스크마다 바뀌었는지 쓴다.", "한 곳이라도 안 바뀌면 다 된 것처럼 쓰지 않는다.", "이미 들어온 주문이 있으면 몇 개인지 알린다.", "오늘만인지 다시 켤 때까지인지 고른다.", "다시 파는 날에는 저절로 켜고 알린다."],
      specs: [{ value: "모든 곳", label: "바뀌었는지 씀" }, { value: "들어온 주문", label: "몇 개인지" }],
      a11y: ["스위치 이름에 메뉴를 넣고 \"다 팔렸어요\"를 글로 쓴다.", "바뀐 곳의 수를 알린다."],
      prompt: "다 팔린 것 내리기(Sold-out switch): 메뉴마다 팔아요·다 팔렸어요, 언제 다시, 보이는 곳마다 바뀌었는지, 들어온 주문, 되돌리기. 상태는 default, sold-out, back-tomorrow, partly-updated, has-orders, low-left, undone, loading, failed, offline. 곳마다 바뀌었는지 쓴다.",
      source: 'mobile/SoldOutSwitch.tsx',
      Demo: SoldOutSwitchDemo,
    },
  ],
} satisfies KitGroup;
