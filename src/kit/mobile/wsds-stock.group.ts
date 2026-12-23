import type { KitGroup } from '../types';
import { Demo as StockListDemo } from './StockList';
import { Demo as StockMovementDemo } from './StockMovement';
import { Demo as GoodsReceiptDemo } from './GoodsReceipt';
import { Demo as PickListDemo } from './PickList';
import { Demo as StockCountDemo } from './StockCount';
import { Demo as WarehouseMapDemo } from './WarehouseMap';
import { Demo as PurchaseOrderDemo } from './PurchaseOrder';
import { Demo as LotTrackerDemo } from './LotTracker';

// WSDS 1.11.0 명세 예제.
export default {
  platform: 'mobile',
  group: '재고·창고',
  order: 39,
  items: [
    {
      id: "stock-list",
      name: "재고 현황",
      english: "Stock list",
      description: "쓸 수 있는 수를 알고 떨어지기 전에 시킨다.",
      behavior: ["큰 숫자는 쓸 수 있는 수이고, 있는 수에서 잡아 둔 수를 뺀 것이라고 쓴다.", "모자란 물건이 먼저 온다.", "기준보다 적으면 며칠이면 떨어질지와 들어올 날을 쓴다.", "이미 시킨 것이 있으면 또 시키기 전에 알린다.", "단위(개·상자)를 숫자에 붙인다."],
      specs: [{ value: "쓸 수 있는 수", label: "가장 크게" }, { value: "모자란 것", label: "맨 위" }],
      a11y: ["줄은 \"공책, 쓸 수 있는 12권, 모자람, 내일 100권 들어옴\"으로 읽는다.", "모자람은 색과 글자로 함께 쓴다.", "거른 개수를 알린다."],
      prompt: "재고 현황(Stock list): 물건 이름과 번호, 쓸 수 있는 수, 있는 수와 잡아 둔 수, 다시 시킬 기준, 들어올 수와 날, 거르기, 시키기. 상태는 enough, low, out, incoming, over, stale. 쓸 수 있는 수를 크게 보인다.",
      source: 'mobile/StockList.tsx',
      Demo: StockListDemo,
    },
    {
      id: "stock-movement",
      name: "입출고 기록",
      english: "Stock movement",
      description: "지금 수가 왜 이런지 기록을 따라가며 안다.",
      behavior: ["바뀐 수에 +와 −를 붙이고 남은 수를 함께 쓴다.", "기록은 지우거나 고치지 않고 바로잡는 줄을 새로 쓴다.", "옮긴 것은 나간 곳과 들어간 곳을 한 줄로 잇는다.", "바로잡을 때는 까닭을 고르게 한다.", "거르면 남은 수는 그대로 두고 줄만 줄인다."],
      specs: [{ value: "남은 수", label: "줄마다" }, { value: "지우지 않음", label: "바로잡는 줄" }],
      a11y: ["줄은 \"들어옴 100권, 남은 수 112권, 발주 12번, 김하늘\"로 읽는다.", "날짜는 제목이다.", "색만으로 들어옴·나감을 나누지 않는다."],
      prompt: "입출고 기록(Stock movement): 물건, 지금 수, 기록 줄(때·까닭·바뀐 수·남은 수·한 사람), 이어진 문서, 까닭 거르기, 바로잡기. 상태는 default, filtered, corrected, transfer, unknown-reason. 줄마다 남은 수를 쓴다.",
      source: 'mobile/StockMovement.tsx',
      Demo: StockMovementDemo,
    },
    {
      id: "goods-receipt",
      name: "입고 검수",
      english: "Goods receipt",
      description: "시킨 수와 온 수가 다른 것을 받는 자리에서 잡는다.",
      behavior: ["바코드를 읽을 때마다 그 줄의 수가 1씩 늘고 방금 읽은 것을 위에 보인다.", "못 읽으면 번호를 손으로 쓴다.", "시킨 수보다 많으면 막지 않고 알린다.", "다른 줄은 까닭을 골라야 끝낼 수 있다.", "덜 온 것은 나머지를 기다릴지 닫을지 고른다."],
      specs: [{ value: "시킨 수", label: "온 수 옆" }, { value: "까닭", label: "다를 때만" }],
      a11y: ["읽은 결과를 \"공책 3권째, 10권 가운데\"로 알린다.", "소리와 진동에 글자를 함께 쓴다.", "카메라 없이도 끝낼 수 있다."],
      prompt: "입고 검수(Goods receipt): 시킨 문서와 파는 쪽, 물건 줄(시킨 수·온 수), 바코드로 세기와 손으로 세기, 다른 까닭, 망가진 것, 남은 줄, 받기 끝내기. 상태는 counting, matched, short, over, damaged, unknown-item, partial, closed. 시킨 수와 온 수를 나란히 보인다.",
      source: 'mobile/GoodsReceipt.tsx',
      Demo: GoodsReceiptDemo,
    },
    {
      id: "pick-list",
      name: "꺼낼 물건",
      english: "Pick list",
      description: "창고를 헛걸음 없이 돌며 맞는 물건을 맞는 수만큼 꺼낸다.",
      behavior: ["지금 갈 자리를 가장 크게 쓴다.", "자리의 코드를 확인한 뒤 물건을 꺼내게 한다.", "모자라면 있는 만큼만 꺼내고 까닭을 남기며 다음 자리로 간다.", "순서는 걷는 길에 맞추고 바꿀 수 있다.", "장갑을 낀 손을 생각해 버튼을 크게 둔다."],
      specs: [{ value: "40px", label: "갈 자리" }, { value: "있는 만큼", label: "모자랄 때" }],
      a11y: ["지금 자리를 제목으로 읽고 \"2통로 3칸, 공책 5권\"으로 말한다.", "다음으로 넘어가면 새 자리로 초점이 간다.", "남은 줄 수를 알린다."],
      prompt: "꺼낼 물건(Pick list): 주문과 나갈 때, 지금 갈 자리(크게), 물건과 꺼낼 수, 확인, 모자람 알리기, 다음 자리, 남은 줄. 상태는 next, picking, picked, short, substituted, done, late. 자리부터 크게 보인다.",
      source: 'mobile/PickList.tsx',
      Demo: PickListDemo,
    },
    {
      id: "stock-count",
      name: "재고 실사",
      english: "Stock count",
      description: "보이는 대로 세고, 다른 것만 다시 세어 바로잡는다.",
      behavior: ["세는 동안에는 기록된 수를 보이지 않고 그렇다고 알린다.", "비운 것과 0개를 구분한다.", "세고 나면 다른 줄만 모아 다시 세게 한다.", "세는 동안 들고 난 것이 있으면 알려 준다.", "차이는 까닭과 함께 승인으로 보내고 바로 고치지 않는다."],
      specs: [{ value: "가림", label: "기록된 수" }, { value: "0", label: "빈칸과 다름" }],
      a11y: ["입력 칸 이름에 물건과 자리를 넣는다.", "저장은 조용히 알린다.", "차이는 \"기록보다 2권 적음\"으로 말한다.", "다시 셀 것으로 초점을 옮긴다."],
      prompt: "재고 실사(Stock count): 셀 자리, 물건, 센 수 넣기, 다시 셀 것, 차이와 금액, 까닭, 승인으로 보내기. 상태는 counting, saved, zero-counted, difference, recount, submitted, moved-during. 센 뒤에 차이를 보인다.",
      source: 'mobile/StockCount.tsx',
      Demo: StockCountDemo,
    },
    {
      id: "warehouse-map",
      name: "창고 지도",
      english: "Warehouse map",
      description: "찾는 물건의 자리와 빈자리를 그림에서 짚는다.",
      behavior: ["찾으면 자리를 그림에서 짚고 \"2통로 3칸\"처럼 글로도 쓴다.", "찬 정도는 색 말고 퍼센트나 무늬로도 나눈다.", "칸을 고르면 옆에 물건과 수를 보인다.", "막힌 칸은 까닭을 쓴다.", "좁은 화면이나 그림을 못 볼 때를 위해 같은 내용의 목록을 둔다."],
      specs: [{ value: "64px", label: "자리 칸" }, { value: "%", label: "찬 정도" }],
      a11y: ["칸은 \"2통로 3칸, 80% 참, 공책 외 2가지\"라는 버튼이다.", "화살표로 옆 칸에 간다.", "찾은 결과를 글로 알린다."],
      prompt: "창고 지도(Warehouse map): 통로와 칸 그림, 찬 정도(글자와 무늬), 고른 칸의 물건, 물건 찾기, 빈자리 보기, 같은 내용의 목록. 상태는 default, found, selected, full, empty, blocked, no-result. 자리를 글로도 쓴다.",
      source: 'mobile/WarehouseMap.tsx',
      Demo: WarehouseMapDemo,
    },
    {
      id: "purchase-order",
      name: "발주서",
      english: "Purchase order",
      description: "무엇을 얼마에 언제까지 받을지 정해 보내고 끝까지 따라간다.",
      behavior: ["수를 바꾸면 줄 금액과 합계를 바로 고친다.", "가장 적게 살 수 있는 수보다 적으면 얼마나 더 필요한지 쓴다.", "보낸 뒤에는 바로 고치지 않고 바꾼 문서를 새로 보낸다.", "받은 만큼을 줄마다 \"10개 가운데 6개\"로 쓴다.", "늦으면 며칠 늦는지와 연락할 곳을 보인다."],
      specs: [{ value: "4단계", label: "지금 어디" }, { value: "가장 적은 수", label: "줄마다" }],
      a11y: ["줄마다 물건 이름을 수 칸의 이름에 넣는다.", "합계가 바뀌면 한 번 알린다.", "단계는 순서 목록이고 지금 단계를 표시한다."],
      prompt: "발주서(Purchase order): 파는 쪽, 받을 날, 물건 줄(수·단가·금액), 가장 적게 살 수 있는 수, 합계, 단계(씀·승인·보냄·받는 중·끝), 받은 만큼. 상태는 draft, below-minimum, waiting-approval, sent, partly-received, received, cancelled, late. 받은 만큼을 줄마다 쓴다.",
      source: 'mobile/PurchaseOrder.tsx',
      Demo: PurchaseOrderDemo,
    },
    {
      id: "lot-tracker",
      name: "유통기한 묶음",
      english: "Lot tracker",
      description: "기한이 가까운 것부터 쓰고 문제가 난 묶음을 빨리 막는다.",
      behavior: ["기한이 가까운 묶음이 위에 온다.", "날짜와 남은 날을 함께 쓴다.", "기한이 지난 묶음은 내보낼 수 없게 하고 버릴지 돌려보낼지 고르게 한다.", "막기는 까닭을 받고 언제든 풀 수 있으며 누가 했는지 남긴다.", "문제가 난 묶음은 나간 곳과 수를 모두 보인다."],
      specs: [{ value: "가까운 것", label: "맨 위" }, { value: "막기", label: "다시 풀기" }],
      a11y: ["줄은 \"묶음 A12, 12월 30일까지, 7일 남음, 24개\"로 읽는다.", "기한 상태는 글자로 쓴다.", "막으면 결과를 알린다."],
      prompt: "유통기한 묶음(Lot tracker): 물건, 묶음 번호, 기한과 남은 날, 수와 자리, 먼저 나갈 순서, 막기와 까닭, 어디로 나갔는지. 상태는 fresh, soon, today, expired, held, recalled. 남은 날과 날짜를 함께 쓴다.",
      source: 'mobile/LotTracker.tsx',
      Demo: LotTrackerDemo,
    },
  ],
} satisfies KitGroup;
