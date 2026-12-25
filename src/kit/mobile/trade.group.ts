import type { KitGroup } from '../types';
import { Demo as TradeTermsDemo } from './TradeTerms';
import { Demo as TradeDocumentsDemo } from './TradeDocuments';
import { Demo as ShipmentTrackDemo } from './ShipmentTrack';
import { Demo as CustomsEntryDemo } from './CustomsEntry';
import { Demo as TariffCodeDemo } from './TariffCode';
import { Demo as LandedCostDemo } from './LandedCost';
import { Demo as FxExposureDemo } from './FxExposure';
import { Demo as LetterOfCreditDemo } from './LetterOfCredit';

// 무역 관리: WSDS 1.26.0 명세 예제.
export default {
  platform: 'mobile',
  group: '무역 관리',
  order: 87,
  items: [
    {
      id: "trade-terms",
      name: "거래 조건 고르기",
      english: "Trade terms",
      description: "빠뜨린 비용을 나중에 알지 않는다.",
      behavior: ["세 글자 이름과 쉬운 말을 함께 쓴다.", "돈을 내는 곳과 책임이 넘어가는 곳을 따로 보인다.", "배로만 쓰는 조건은 그렇다고 쓴다.", "곳 이름을 꼭 적게 한다.", "보험이 비는 길을 알린다.", "어느 판(2020)인지 쓴다.", "계약의 글이 먼저라고 쓴다."],
      specs: [{ value: "따로", label: "내는 곳과 책임지는 곳" }, { value: "꼭 적음", label: "곳 이름" }],
      a11y: ["길은 목록으로도 주고 칸마다 누가 내는지 말로 쓴다.", "조건은 라디오이다."],
      prompt: "거래 조건 고르기(Trade terms): 조건 이름, 길 위의 책임이 넘어가는 곳, 우리가 낼 것과 상대가 낼 것, 배만 되는지, 곳 이름, 넣기. 상태는 default, sea-only, no-place, selected, compared, insurance-gap, saved, offline. 돈과 책임을 따로 보인다.",
      source: 'mobile/TradeTerms.tsx',
      Demo: TradeTermsDemo,
    },
    {
      id: "trade-documents",
      name: "무역 서류 맞추기",
      english: "Trade documents",
      description: "항구에서 멈추지 않는다.",
      behavior: ["다른 칸만 먼저 보인다.", "어느 서류에 무엇이라고 쓰였는지 나란히 쓴다.", "어느 쪽이 맞는지 정하지 않는다.", "띄어쓰기만 다른 것도 다르다고 쓰되 가볍게 가른다.", "없는 서류는 누가 줘야 하는지 쓴다.", "고친 뒤 다시 맞춘다."],
      specs: [{ value: "다른 칸만", label: "먼저 보임" }, { value: "나란히", label: "서류마다 쓰인 것" }],
      a11y: ["표이고 서류 이름이 줄 제목이다.", "다른 칸은 색과 말로 쓴다."],
      prompt: "무역 서류 맞추기(Trade documents): 서류 목록과 낼 날, 칸마다 견주기, 다른 곳, 없는 서류, 고쳤어요, 보내기. 상태는 default, mismatch, missing, fixed, all-match, sending, sent, failed, offline. 나란히 쓴다.",
      source: 'mobile/TradeDocuments.tsx',
      Demo: TradeDocumentsDemo,
    },
    {
      id: "shipment-track",
      name: "화물 따라가기",
      english: "Shipment tracking",
      description: "들어올 날을 맞춰 준비한다.",
      behavior: ["들어올 날을 크게 쓰고 바뀌었으면 전 날도 쓴다.", "떠난 때와 떠날 때를 가른다.", "언제 받은 정보인지 쓴다.", "항구에서 돈 없이 둘 수 있는 날을 쓴다.", "까닭을 모르면 모른다고 쓴다.", "지도만 보이지 않는다."],
      specs: [{ value: "크게", label: "들어올 날" }, { value: "돈 없이 둘 날", label: "항구에서" }],
      a11y: ["차례 목록이고 지금 단계를 말로 쓴다.", "때에는 어느 곳의 때인지 읽는다."],
      prompt: "화물 따라가기(Shipment tracking): 지금 단계, 들어올 날과 바뀐 까닭, 지난 곳과 앞으로 갈 곳, 짐 번호, 받은 때, 할 일. 상태는 default, delayed, transshipping, at-port, customs-hold, free-time, arrived, no-news, offline, error. 어림과 있었던 일을 가른다.",
      source: 'mobile/ShipmentTrack.tsx',
      Demo: ShipmentTrackDemo,
    },
    {
      id: "customs-entry",
      name: "통관 신고",
      english: "Customs entry",
      description: "창고에 오래 묶이지 않는다.",
      behavior: ["신고·심사·검사·세금·수리를 말로 풀어 쓴다.", "누가 할 차례인지 쓴다.", "언제까지 신고해야 하는지는 앱이 넘긴다.", "검사가 잡혀도 잘못이 있다는 뜻이 아니라고 쓴다.", "세금은 어림과 정해진 것을 가른다.", "빨리 되는 길이라고 부추기지 않는다."],
      specs: [{ value: "말로 씀", label: "누가 할 차례" }, { value: "가름", label: "어림과 정해진 세금" }],
      a11y: ["단계는 차례 목록이다.", "빠진 서류로 가는 버튼에 서류 이름을 넣는다."],
      prompt: "통관 신고(Customs entry): 단계, 신고할 때까지 남은 날, 낼 서류, 검사 여부, 낼 세금, 관세사와 주고받기. 상태는 default, not-filed, docs-missing, reviewing, inspection, tax-due, cleared, rejected, offline, error. 누구 차례인지 쓴다.",
      source: 'mobile/CustomsEntry.tsx',
      Demo: CustomsEntryDemo,
    },
    {
      id: "tariff-code",
      name: "품목 번호 찾기",
      english: "Tariff code finder",
      description: "세금과 서류를 미리 가늠한다.",
      behavior: ["한 번에 하나를 정해 주지 않고 후보와 까닭을 보인다.", "재료와 쓰는 곳을 물어 좁힌다.", "후보라고 쓰고 정하는 곳은 세관이라고 쓴다.", "나라마다 뒷자리가 다르다고 쓴다.", "세율은 확인한 날과 함께 앱이 넘긴다.", "전에 쓴 번호도 바뀌었을 수 있다고 쓴다."],
      specs: [{ value: "까닭과 함께", label: "후보 보이기" }, { value: "세관", label: "정하는 곳" }],
      a11y: ["번호는 끊어 읽게 한다.", "후보는 라디오이고 까닭을 함께 읽는다.", "찾은 수를 알린다."],
      prompt: "품목 번호 찾기(Tariff code finder): 물건 말로 찾기, 물어보기(재료·쓰는 곳), 후보와 까닭, 세율, 전에 쓴 번호, 확인 부탁. 상태는 default, asking, candidates, none, used-before, chosen, asked, confirmed, offline. 후보라고 쓴다.",
      source: 'mobile/TariffCode.tsx',
      Demo: TariffCodeDemo,
    },
    {
      id: "landed-cost",
      name: "들여온 값 셈",
      english: "Landed cost",
      description: "팔 값을 바르게 정한다.",
      behavior: ["하나마다 드는 값을 크게 쓴다.", "줄마다 어림인지 정해졌는지 쓴다.", "빠진 비용은 0으로 넣지 않고 빠졌다고 쓴다.", "어떤 환율을 언제 것으로 썼는지 쓴다.", "비용을 수·무게·값 가운데 무엇으로 나눴는지 보인다.", "돌려받는 부가세는 따로 쓴다."],
      specs: [{ value: "크게", label: "하나마다 드는 값" }, { value: "0이 아님", label: "빠진 비용" }],
      a11y: ["표이고 합계 줄에 제목이 있다.", "나누는 법을 바꾸면 바뀐 값을 한 번 알린다."],
      prompt: "들여온 값 셈(Landed cost): 물건값, 운임, 보험, 관세, 그 밖, 하나마다 값, 환율과 날, 나누는 법, 어림과 정해진 것. 상태는 default, estimated, actual, rate-changed, missing-cost, allocated, saved, offline, error. 빠졌다고 쓴다.",
      source: 'mobile/LandedCost.tsx',
      Demo: LandedCostDemo,
    },
    {
      id: "fx-exposure",
      name: "환율에 걸린 돈",
      english: "Currency exposure",
      description: "환율이 바뀔 때 얼마가 달라지는지 안다.",
      behavior: ["돈마다 받을 것과 줄 것을 가르고 차이를 쓴다.", "환율이 바뀌면 얼마가 달라지는지 셈으로 보인다.", "오를지 내릴지 말하지 않는다.", "사고팔라고 권하지 않는다.", "정해 둔 환율로 묶인 것은 뺀다.", "환율을 언제 받았는지 쓴다."],
      specs: [{ value: "돈마다", label: "받을 것과 줄 것" }, { value: "하지 않음", label: "오를지 짐작" }],
      a11y: ["돈 이름을 말로 읽는다.", "막대와 같은 수를 글로 쓴다.", "바뀐 결과를 한 번 알린다."],
      prompt: "환율에 걸린 돈(Currency exposure): 돈마다 받을 것·줄 것·차이, 줄 날, 정해 둔 환율, 1%·5% 바뀔 때, 환율을 받은 때. 상태는 default, receive-more, pay-more, balanced, what-if, partly-fixed, stale-rate, offline, error. 셈만 보인다.",
      source: 'mobile/FxExposure.tsx',
      Demo: FxExposureDemo,
    },
    {
      id: "letter-of-credit",
      name: "신용장 맞추기",
      english: "Letter of credit check",
      description: "글자 하나로 돈이 늦지 않게 한다.",
      behavior: ["세 날(싣는 날·서류 낼 날·끝나는 날)을 차례로 쓴다.", "조건 글을 그대로 보이고 쉬운 말을 붙인다.", "다른 곳은 서류를 고칠지 조건을 고쳐 달라고 할지 고르게 한다.", "다 맞아도 은행이 받아 준다고 약속하지 않는다.", "안 본 조건이 있으면 내지 못한다."],
      specs: [{ value: "차례로", label: "지킬 세 날" }, { value: "은행", label: "받아 주는 곳" }],
      a11y: ["조건마다 라디오 묶음이다.", "원문은 그 말의 언어로 표시한다.", "안 본 조건으로 초점을 옮긴다."],
      prompt: "신용장 맞추기(Letter of credit check): 금액과 끝나는 날, 싣는 날과 서류 낼 날, 조건마다 맞음·다름·안 봄, 다른 곳, 고쳐 달라기, 내기. 상태는 default, discrepancy, unchecked, date-tight, expired, amend-asked, ready, sent, failed, offline. 조건의 글을 그대로 보인다.",
      source: 'mobile/LetterOfCredit.tsx',
      Demo: LetterOfCreditDemo,
    },
  ],
} satisfies KitGroup;
