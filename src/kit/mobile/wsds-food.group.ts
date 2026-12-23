import type { KitGroup } from '../types';
import { Demo as RestaurantCardDemo } from './RestaurantCard';
import { Demo as FoodMenuDemo } from './FoodMenu';
import { Demo as MenuOptionsDemo } from './MenuOptions';
import { Demo as OrderBasketDemo } from './OrderBasket';
import { Demo as GroupOrderDemo } from './GroupOrder';
import { Demo as AllergyFilterDemo } from './AllergyFilter';
import { Demo as KitchenQueueDemo } from './KitchenQueue';
import { Demo as OrderProblemDemo } from './OrderProblem';

// WSDS 1.12.0 명세 예제.
export default {
  platform: 'mobile',
  group: '음식 주문·배달',
  order: 43,
  items: [
    {
      id: "restaurant-card",
      name: "가게 카드",
      english: "Restaurant card",
      description: "받는 때, 가장 적은 주문 값, 배달비를 보고 가게를 고른다.",
      behavior: ["시간은 \"25~35분\"처럼 폭으로 쓴다.", "배달비가 주문 값에 따라 달라지면 폭과 까닭을 쓴다.", "닫은 가게는 언제 여는지 쓰고 메뉴는 볼 수 있게 둔다.", "주문이 몰려 멈췄으면 다시 받는 때를 쓴다.", "돈을 받고 올린 가게는 광고라고 쓴다."],
      specs: [{ value: "폭으로", label: "걸리는 시간" }, { value: "배달비", label: "목록에서 이미" }],
      a11y: ["이름이 제목이고 링크다.", "나머지는 \"주문할 수 있음, 25분에서 35분, 배달비 3,000원\"으로 이어 읽는다.", "닫힌 까닭은 흐리게만 두지 않고 글로 쓴다."],
      prompt: "가게 카드(Restaurant card): 사진, 이름과 종류, 지금 주문되는지, 걸리는 시간, 배달비, 가장 적은 주문 값, 평점과 후기 수, 저장, 광고 표시. 상태는 open, closing-soon, closed, paused, too-far, ad, loading. 드는 돈과 시간을 첫 줄에 둔다.",
      source: 'mobile/RestaurantCard.tsx',
      Demo: RestaurantCardDemo,
    },
    {
      id: "food-menu",
      name: "음식 메뉴",
      english: "Food menu",
      description: "먹을 것을 빨리 찾고 못 먹는 것을 미리 거른다.",
      behavior: ["묶음 이름표를 누르면 그 자리로 가고 읽는 동안 지금 묶음이 바뀐다.", "다 팔린 것은 지우지 않고 다시 되는 때를 쓴다.", "옵션이 꼭 필요한 메뉴는 담기 대신 고르기로 간다.", "담은 수는 메뉴 옆에 보인다.", "사진이 없으면 빈 그림을 넣지 않는다."],
      specs: [{ value: "다시 되는 때", label: "다 팔린 것" }, { value: "글로", label: "매운 정도" }],
      a11y: ["묶음은 제목이고 이름표는 그 제목으로 가는 링크다.", "담기 버튼 이름에 메뉴와 값을 넣는다.", "담으면 몇 개인지 알린다.", "매운 정도는 그림 수가 아니라 글로 쓴다."],
      prompt: "음식 메뉴(Food menu): 묶음 이름표, 메뉴 이름과 설명, 값, 사진, 매운 정도와 알레르기 글, 다 팔림, 담은 수, 담기. 상태는 default, in-basket, sold-out, option-needed, closed, loading, empty, failed. 다 팔린 메뉴에 언제 되는지 쓴다.",
      source: 'mobile/FoodMenu.tsx',
      Demo: FoodMenuDemo,
    },
    {
      id: "menu-options",
      name: "메뉴 옵션",
      english: "Menu options",
      description: "꼭 골라야 하는 것과 안 골라도 되는 것을 나눠 틀리지 않게 담는다.",
      behavior: ["꼭 고를 것은 미리 고르지 않고 \"꼭 하나\"라고 쓴다.", "담기를 누르면 빠진 묶음으로 가서 무엇이 빠졌는지 쓴다.", "최대 수를 채우면 나머지를 끄고 까닭을 쓴다.", "옵션 값은 \"+500원\"으로, 담기 버튼에는 모두 더한 값을 쓴다.", "할 말은 가게가 꼭 들어준다고 쓰지 않는다."],
      specs: [{ value: "꼭 하나", label: "미리 안 고름" }, { value: "모두 더한 값", label: "담기 버튼" }],
      a11y: ["묶음마다 제목과 규칙(\"꼭 하나\", \"3개까지\")을 함께 읽는다.", "하나 고르기는 라디오, 여러 개는 체크박스다.", "값은 바뀔 때 한 번 알린다."],
      prompt: "메뉴 옵션(Menu options): 메뉴 이름과 바탕값, 꼭 고를 것(하나), 더할 것(여러 개와 최대 수), 옵션 값, 수, 가게에 할 말, 담기 버튼과 값. 상태는 incomplete, ready, max-reached, option-sold-out, editing, failed. 꼭 골라야 하는 묶음을 글로 쓴다.",
      source: 'mobile/MenuOptions.tsx',
      Demo: MenuOptionsDemo,
    },
    {
      id: "order-basket",
      name: "담은 음식",
      english: "Order basket",
      description: "가장 적은 주문 값까지 얼마 남았는지와 모두 더한 값을 안다.",
      behavior: ["모자라면 \"2,000원 더 담으면 주문할 수 있어요\"라고 쓰고 버튼에도 까닭을 쓴다.", "다른 가게 메뉴를 담으면 앞의 것을 비울지 먼저 묻는다.", "뺀 것은 바로 되돌릴 수 있다.", "다 팔린 메뉴는 그 줄에서 알리고 나머지는 남긴다.", "배달비는 여기서 이미 더한 값으로 보인다."],
      specs: [{ value: "모자란 값", label: "버튼에" }, { value: "되돌리기", label: "뺀 뒤 바로" }],
      a11y: ["수 버튼 이름에 메뉴를 넣는다.", "빼면 무엇을 뺐는지와 새 값을 알린다.", "모자란 값은 막대와 함께 글로 쓴다.", "비었으면 메뉴로 가는 길을 준다."],
      prompt: "담은 음식(Order basket): 가게 이름, 담은 메뉴와 옵션, 수 바꾸기, 빼기와 되돌리기, 음식값·배달비·깎은 돈, 모자란 값, 주문 버튼과 모두 더한 값. 상태는 default, below-minimum, other-store, item-sold-out, price-changed, empty, store-closed, failed. 모자란 값을 버튼 옆에 쓴다.",
      source: 'mobile/OrderBasket.tsx',
      Demo: OrderBasketDemo,
    },
    {
      id: "group-order",
      name: "함께 주문하기",
      english: "Group order",
      description: "누가 아직 고르는지와 저마다 낼 돈을 보고 함께 주문한다.",
      behavior: ["만든 사람만 주문하고 다른 사람은 자기 것만 바꾼다.", "아직 고르는 사람이 있으면 이름을 쓰고, 빼고 주문할지 묻는다.", "배달비는 어떻게 나눴는지 쓴다.", "마감 뒤에는 바꿀 수 없다고 미리 알린다.", "나누고 남은 1원은 누가 내는지 쓴다."],
      specs: [{ value: "이름", label: "고르는 사람" }, { value: "1원까지", label: "나눈 배달비" }],
      a11y: ["사람마다 \"박바다, 다 골랐음, 9,500원\"으로 읽는다.", "누가 끝냈는지는 모아서 알린다.", "링크 복사 결과를 알린다."],
      prompt: "함께 주문하기(Group order): 초대 링크, 마감 때, 사람마다 담은 것과 상태, 나눠 내기 방법, 저마다 낼 돈, 다 골랐어요, 주문하기(만든 사람만). 상태는 open, choosing, all-ready, closing-soon, locked, someone-left, ordered, offline. 아직 고르는 사람의 이름을 보인다.",
      source: 'mobile/GroupOrder.tsx',
      Demo: GroupOrderDemo,
    },
    {
      id: "allergy-filter",
      name: "못 먹는 것 거르기",
      english: "Allergy filter",
      description: "먹으면 안 되는 것이 든 메뉴를 미리 알고, 모르는 것은 모른다고 안다.",
      behavior: ["\"안전해요\"라고 쓰지 않고 \"적힌 재료에는 없어요\"라고 쓴다.", "정보가 없는 메뉴는 괜찮은 쪽에 넣지 않는다.", "든 메뉴를 숨기지 않고 까닭과 함께 아래로 보낸다.", "누가 언제 적은 정보인지 쓴다.", "고른 것은 건강 정보라 기기에만 저장한다고 쓴다."],
      specs: [{ value: "정보 없음", label: "따로 보임" }, { value: "기기에만", label: "고른 것 저장" }],
      a11y: ["고르기는 체크박스 묶음이다.", "결과는 \"새우볶음밥, 새우가 들어 있음\"으로 읽고 색에 기대지 않는다.", "바꾸면 피할 메뉴가 몇 개인지 알린다."],
      prompt: "못 먹는 것 거르기(Allergy filter): 못 먹는 것 고르기, 메뉴마다 결과(들어 있음·같은 곳에서 만듦·적힌 것에 없음·정보 없음), 까닭이 된 재료, 정보를 준 곳과 때, 가게에 물어보기. 상태는 default, contains, may-contain, not-listed, unknown, none-selected, loading, failed. 정보가 없으면 없다고 쓴다.",
      source: 'mobile/AllergyFilter.tsx',
      Demo: AllergyFilterDemo,
    },
    {
      id: "kitchen-queue",
      name: "주방 주문 목록",
      english: "Kitchen queue",
      description: "먼저 만들 것과 늦은 것을 멀리서도 알아본다.",
      behavior: ["새 주문은 소리와 글자로 함께 알리고 받을 때까지 맨 위에 남는다.", "받을 때 걸리는 시간을 함께 고른다.", "못 받으면 까닭을 고르고 손님에게 갈 말을 보인다.", "늦은 주문은 몇 분 늦었는지 쓴다.", "다 됐어요는 잠깐 되돌릴 수 있다."],
      specs: [{ value: "맨 위", label: "받을 때까지" }, { value: "17px", label: "할 말의 크기" }],
      a11y: ["주문마다 제목이 있는 묶음이다.", "새 주문은 한 번 알리고 되풀이하지 않는다.", "버튼 이름에 주문 번호를 넣는다.", "지난 시간은 분이 바뀔 때도 저절로 읽지 않는다."],
      prompt: "주방 주문 목록(Kitchen queue): 칸(새 주문·만드는 중·다 됨), 주문 번호, 메뉴와 옵션, 할 말, 지난 시간, 받기와 걸리는 시간, 다 됐어요, 못 받는 까닭, 되돌리기. 상태는 new, cooking, late, ready, rejected, rider-waiting, paused, empty, offline. 할 말을 크게 보인다.",
      source: 'mobile/KitchenQueue.tsx',
      Demo: KitchenQueueDemo,
    },
    {
      id: "order-problem",
      name: "음식 문제 알리기",
      english: "Order problem",
      description: "빠지거나 잘못된 것을 골라 바로 해결을 받는다.",
      behavior: ["글을 쓰게 하기 전에 메뉴와 문제를 고르게 한다.", "빠진 것은 사진을 묻지 않는다.", "돌려받을 돈과 어디로 언제 들어오는지 보내기 전에 쓴다.", "몸이 아프면 먼저 병원과 가게 연락을 알린다.", "알릴 수 있는 때가 지났으면 그래도 물어볼 곳을 준다."],
      specs: [{ value: "돌려받을 돈", label: "보내기 전" }, { value: "사진 없이", label: "빠진 음식" }],
      a11y: ["메뉴는 체크박스, 문제는 라디오다.", "고르면 돌려받을 돈을 알린다.", "보낸 뒤 초점은 접수 번호 제목으로 간다."],
      prompt: "음식 문제 알리기(Order problem): 주문한 메뉴에서 고르기, 문제 종류, 사진(필요할 때만), 받고 싶은 것(돈·다시 받기), 돌려받을 돈, 답이 오는 때, 접수 번호. 상태는 choosing, photo-needed, too-late, submitted, resolved, partly-refunded, failed. 돌려받을 돈을 보내기 전에 쓴다.",
      source: 'mobile/OrderProblem.tsx',
      Demo: OrderProblemDemo,
    },
  ],
} satisfies KitGroup;
