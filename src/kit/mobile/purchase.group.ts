import type { KitGroup } from '../types';
import { Demo as PurchaseRequestDemo } from './PurchaseRequest';
import { Demo as ReorderPointDemo } from './ReorderPoint';
import { Demo as SupplierRecordDemo } from './SupplierRecord';
import { Demo as BidRequestDemo } from './BidRequest';
import { Demo as PriceHistoryDemo } from './PriceHistory';
import { Demo as InvoiceMatchDemo } from './InvoiceMatch';
import { Demo as SupplyDelayDemo } from './SupplyDelay';
import { Demo as SupplyContractDemo } from './SupplyContract';

// 구매 관리: WSDS 1.27.0 명세 예제.
export default {
  platform: 'mobile',
  group: '구매 관리',
  order: 90,
  items: [
    {
      id: "purchase-request",
      name: "사 달라고 하기",
      english: "Purchase request",
      description: "왜 필요한지 다시 묻지 않는다.",
      behavior: ["쓰는 까닭과 날을 함께 적는다.", "창고에 이미 있으면 먼저 알린다.", "남은 예산과 넘는 돈을 쓴다.", "누가 언제쯤 정하는지 쓴다.", "되돌아오면 무엇을 고치라는지 보이고 적은 것을 남긴다.", "어느 회사 물건을 꼭 써야 하면 까닭을 적는다."],
      specs: [{ value: "먼저 알림", label: "창고에 있는 것" }, { value: "함께 씀", label: "남은 예산" }],
      a11y: ["빠진 칸으로 초점을 옮긴다.", "넘는 돈은 색과 말로 쓴다."],
      prompt: "사 달라고 하기(Purchase request): 무엇을 몇 개, 왜, 언제까지, 이미 있는 것, 어림한 값과 남은 예산, 누가 정하는지, 보내기. 상태는 default, in-stock, over-budget, invalid, sent, approved, returned, failed, offline. 있는 물건을 먼저 알린다.",
      source: 'mobile/PurchaseRequest.tsx',
      Demo: PurchaseRequestDemo,
    },
    {
      id: "reorder-point",
      name: "다시 살 때",
      english: "Reorder point",
      description: "떨어진 뒤에 사지 않는다.",
      behavior: ["떨어지는 날과 오늘 사면 오는 날을 견준다.", "늦을 것 같으면 며칠 비는지 쓴다.", "어떤 기간으로 셈했는지 쓰고 평소와 다르게 쓴 날이 있으면 알린다.", "셈할 기록이 모자라면 셈하지 않는다.", "살 수는 묶음에 맞춰 올리고 고칠 수 있다.", "저절로 주문하지 않는다."],
      specs: [{ value: "두 날을 견줌", label: "떨어지는 날과 오는 날" }, { value: "하지 않음", label: "저절로 주문" }],
      a11y: ["날은 말로 읽는다.", "수를 고치면 며칠 쓸 수 있는지 알린다."],
      prompt: "다시 살 때(Reorder point): 떨어지는 날, 하루에 쓰는 수와 셈한 기간, 오는 데 걸리는 날, 살 수, 묶음과 가장 적은 수, 담기. 상태는 default, order-today, late-already, enough, unusual-use, no-data, added, offline, error. 셈한 기간을 쓴다.",
      source: 'mobile/ReorderPoint.tsx',
      Demo: ReorderPointDemo,
    },
    {
      id: "supplier-record",
      name: "거래처 살피기",
      english: "Supplier record",
      description: "한 곳에만 기대지 않는다.",
      behavior: ["점수 하나로 줄이지 않고 몇 번 가운데 몇 번인지 쓴다.", "적으면 아직 모른다고 쓴다.", "우리가 늦게 주문하거나 돈을 늦게 준 것도 함께 쓴다.", "여기서만 살 수 있는 물건을 알린다.", "끝나 가는 서류를 먼저 쓴다.", "거래를 멈추면 까닭과 언제 다시 볼지 적는다."],
      specs: [{ value: "몇 번 가운데", label: "몇 번 지켰는지" }, { value: "함께 씀", label: "우리가 늦은 것" }],
      a11y: ["비율과 함께 몇 번 가운데 몇 번인지 읽는다.", "끝난 서류는 색과 말로 쓴다."],
      prompt: "거래처 살피기(Supplier record): 지킨 날과 늦은 날, 다시 보낸 물건, 우리가 늦게 준 돈, 서류 끝나는 날, 대신할 곳, 나눈 말. 상태는 default, few-records, papers-expiring, only-source, paused, loading, offline, error. 몇 번 가운데인지 쓴다.",
      source: 'mobile/SupplierRecord.tsx',
      Demo: SupplierRecordDemo,
    },
    {
      id: "bid-request",
      name: "견적 부탁하기",
      english: "Bid request",
      description: "견줄 수 있는 견적을 받는다.",
      behavior: ["모두에게 같은 조건과 같은 날을 보낸다.", "한 회사가 물으면 답은 모두에게 간다.", "끝나기 전에는 값을 보이지 않고 몇 곳이 냈는지만 쓴다.", "다른 회사의 값을 알려 주지 않는다.", "한 곳만 고르면 까닭을 적게 한다.", "날을 늦추면 모두 늦춰진다."],
      specs: [{ value: "모두에게", label: "같은 조건과 답" }, { value: "끝난 뒤에", label: "값을 엶" }],
      a11y: ["회사는 체크박스 묶음이다.", "답이 모두에게 간다는 것을 보내기 버튼 앞에서 읽는다."],
      prompt: "견적 부탁하기(Bid request): 조건, 부탁할 회사, 낼 날, 질문과 모두에게 가는 답, 온 견적 수, 여는 때. 상태는 default, invalid, sent, question, partly-answered, closed, extended, failed, offline. 답을 모두에게 보낸다.",
      source: 'mobile/BidRequest.tsx',
      Demo: BidRequestDemo,
    },
    {
      id: "price-history",
      name: "산 값 흐름",
      english: "Price history",
      description: "까닭 없이 오른 값을 알아본다.",
      behavior: ["지난 값마다 수와 날을 함께 쓴다.", "많이 사서 싼 값을 지금 값과 그대로 견주지 않는다.", "단위가 다르면 맞춘 뒤 견준다.", "까닭을 모르면 모른다고 쓰고 물어볼 말을 준다.", "앞으로 오를지 말하지 않는다."],
      specs: [{ value: "수와 함께", label: "지난 값" }, { value: "하지 않음", label: "오를지 짐작" }],
      a11y: ["그래프와 같은 내용을 표로 준다.", "오르고 내린 것은 화살표와 말로 쓴다."],
      prompt: "산 값 흐름(Price history): 지금 값과 지난 값, 산 날과 수, 까닭, 바뀐 만큼, 수가 다를 때, 물어보기. 상태는 default, risen, fallen, few-records, different-unit, loading, offline, error. 수를 함께 쓴다.",
      source: 'mobile/PriceHistory.tsx',
      Demo: PriceHistoryDemo,
    },
    {
      id: "invoice-match",
      name: "청구서 맞추기",
      english: "Invoice match",
      description: "안 받은 것의 돈을 주지 않는다.",
      behavior: ["값은 주문서와, 수는 받은 것과 맞춘다.", "다른 줄만 먼저 보인다.", "얼마가 다른지 돈으로 쓴다.", "봐줄 수 있는 차이는 회사가 정한 만큼이고 앱이 넘긴다.", "다르면 받은 만큼만 주거나 거래처에 묻는다.", "누가 틀렸다고 쓰지 않는다."],
      specs: [{ value: "셋을", label: "주문·받은 것·청구서" }, { value: "다른 줄만", label: "먼저 보임" }],
      a11y: ["표 머리와 물건 이름을 이어 읽는다.", "다른 칸은 색과 말로 쓴다."],
      prompt: "청구서 맞추기(Invoice match): 줄마다 주문한 수와 값·받은 수·청구한 수와 값, 다른 곳, 봐줄 수 있는 차이, 물어보기, 돈 주기로 넘기기. 상태는 default, all-match, count-differs, price-differs, within-limit, not-received, asked, passed, failed, offline. 다른 줄만 먼저 본다.",
      source: 'mobile/InvoiceMatch.tsx',
      Demo: InvoiceMatchDemo,
    },
    {
      id: "supply-delay",
      name: "늦는 물건",
      english: "Supply delay",
      description: "멈추기 전에 손쓴다.",
      behavior: ["언제 무엇이 멈추는지 먼저 쓴다.", "새 날을 모르면 모른다고 쓴다.", "기다리기·나눠 받기·다른 곳에서 사기의 값과 날을 나란히 둔다.", "고르면 누구에게 알릴지 묻는다.", "거래처 까닭은 말한 그대로 쓴다."],
      specs: [{ value: "먼저", label: "멈추는 일과 날" }, { value: "나란히", label: "길마다 값과 날" }],
      a11y: ["길은 라디오 묶음이고 값과 날을 함께 읽는다.", "정한 뒤 바뀐 멈추는 날을 알린다."],
      prompt: "늦는 물건(Supply delay): 늦는 물건과 새 날, 까닭, 멈추는 일, 버틸 날, 길마다 값과 날, 정하기, 알릴 사람. 상태는 default, covered, stops-work, no-date, chosen, told, failed, offline. 멈추는 일을 먼저 쓴다.",
      source: 'mobile/SupplyDelay.tsx',
      Demo: SupplyDelayDemo,
    },
    {
      id: "supply-contract",
      name: "정한 값으로 사기",
      english: "Supply contract",
      description: "비싸게 따로 사지 않는다.",
      behavior: ["산 수와 지난 날을 함께 보여 제때 쓰고 있는지 안다.", "다 못 사면 무엇을 무는지 쓴다.", "남은 수보다 많이 사면 넘는 것은 어떤 값인지 쓴다.", "끝나는 날과 언제까지 말해야 하는지 쓴다.", "저절로 이어지면 그렇다고 쓴다."],
      specs: [{ value: "함께 봄", label: "산 수와 지난 날" }, { value: "미리 씀", label: "넘는 것의 값" }],
      a11y: ["막대와 같은 수를 글로 쓴다.", "넘는 수는 칸 바로 아래에서 알린다."],
      prompt: "정한 값으로 사기(Supply contract): 정한 값, 사기로 한 수와 산 수, 끝나는 날, 모자라면 무는 돈, 이 값으로 사기, 다시 정할 날. 상태는 default, on-pace, behind, ahead, used-up, ending, ended, ordered, failed, offline. 넘는 것의 값을 쓴다.",
      source: 'mobile/SupplyContract.tsx',
      Demo: SupplyContractDemo,
    },
  ],
} satisfies KitGroup;
