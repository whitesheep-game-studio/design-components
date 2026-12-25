import type { KitGroup } from '../types';
import { Demo as DealPipelineDemo } from './DealPipeline';
import { Demo as DealRoomDemo } from './DealRoom';
import { Demo as LeadTriageDemo } from './LeadTriage';
import { Demo as VisitPlanDemo } from './VisitPlan';
import { Demo as VisitReportDemo } from './VisitReport';
import { Demo as DiscountRequestDemo } from './DiscountRequest';
import { Demo as SalesForecastDemo } from './SalesForecast';
import { Demo as OrderEntryDemo } from './OrderEntry';

// 영업 관리: WSDS 1.26.0 명세 예제.
export default {
  platform: 'mobile',
  group: '영업 관리',
  order: 85,
  items: [
    {
      id: "deal-pipeline",
      name: "거래 단계판",
      english: "Deal pipeline",
      description: "다음에 움직일 거래를 안다.",
      behavior: ["단계마다 건수와 금액을 쓴다.", "다음 할 일이 없는 거래를 알린다.", "옮기려면 채워야 할 것을 먼저 보이고 막지 않을 것은 나중에 채우게 한다.", "버튼으로도 옮긴다.", "진 거래는 까닭을 고르고 지우지 않는다.", "옮긴 것은 되돌린다."],
      specs: [{ value: "버튼으로도", label: "옮기기" }, { value: "건수와 금액", label: "단계마다" }],
      a11y: ["단계는 이름과 수가 있는 목록이다.", "끌지 않고 고르기로도 옮긴다.", "옮긴 뒤 어디로 갔는지 알린다."],
      prompt: "거래 단계판(Deal pipeline): 단계마다 건수와 금액, 거래 카드, 다음 할 일, 옮기기, 옮기기 전 빠진 것. 상태는 default, moving, missing, moved, stalled, lost, empty-stage, loading, offline, error. 다음 할 일이 없는 것을 알린다.",
      source: 'mobile/DealPipeline.tsx',
      Demo: DealPipelineDemo,
    },
    {
      id: "deal-room",
      name: "거래 한눈에",
      english: "Deal overview",
      description: "막힌 곳을 먼저 푼다.",
      behavior: ["다음 할 일과 막힌 것을 먼저 쓴다.", "누가 정하는지 모르면 모른다고 쓴다.", "맺을 날이 지났으면 새 날을 정하게 한다.", "이길 확률을 지어내지 않는다.", "금액은 세금이 들었는지 쓴다."],
      specs: [{ value: "맨 위", label: "다음 할 일과 막힌 것" }, { value: "모르면 모름", label: "정하는 사람" }],
      a11y: ["사람마다 하는 일을 이름과 함께 읽는다.", "막힌 것은 색과 말로 쓴다."],
      prompt: "거래 한눈에(Deal overview): 금액과 맺을 날, 다음 할 일, 정하는 사람들, 막힌 것, 서류, 바뀐 일. 상태는 default, blocked, no-decider, date-passed, won, lost, loading, offline, error. 모르는 것을 모른다고 쓴다.",
      source: 'mobile/DealRoom.tsx',
      Demo: DealRoomDemo,
    },
    {
      id: "lead-triage",
      name: "새 문의 나누기",
      english: "Lead triage",
      description: "오래 기다리게 하지 않는다.",
      behavior: ["한 건씩 보인다.", "기다린 때를 쓴다.", "이미 있는 고객이면 맡은 사람을 먼저 권한다.", "거절에는 까닭과 고객에게 갈 말을 함께 보인다.", "정한 것은 되돌린다.", "점수로 줄 세우면 무엇을 봤는지 쓴다."],
      specs: [{ value: "한 건씩", label: "보고 정하기" }, { value: "미리 보임", label: "거절할 때 갈 말" }],
      a11y: ["정한 뒤 다음 문의의 제목으로 초점을 옮긴다.", "남은 수를 알린다."],
      prompt: "새 문의 나누기(Lead triage): 온 때와 말, 바라는 것, 이미 있는 고객인지, 맡기기, 거절과 까닭, 다음 문의. 상태는 default, known-customer, waiting-long, assigned, declined, undone, empty, offline, failed. 고객에게 갈 말을 보여 준다.",
      source: 'mobile/LeadTriage.tsx',
      Demo: LeadTriageDemo,
    },
    {
      id: "visit-plan",
      name: "방문 계획",
      english: "Visit plan",
      description: "길에서 버리는 때를 줄인다.",
      behavior: ["떠날 때를 만날 때보다 크게 쓴다.", "가는 데 걸리는 때는 어림이라고 쓴다.", "겹치거나 늦을 것 같으면 어느 두 곳인지 쓴다.", "차례는 버튼으로도 바꾼다.", "고객과 정한 때는 저절로 바꾸지 않는다."],
      specs: [{ value: "크게", label: "떠날 때" }, { value: "그대로 둠", label: "고객과 정한 때" }],
      a11y: ["차례 목록이고 위로·아래로 버튼 이름에 곳을 넣는다.", "바꾼 뒤 몇 번째인지 알린다."],
      prompt: "방문 계획(Visit plan): 곳마다 때와 주소, 가는 때, 겹침과 늦음, 차례 바꾸기, 빼기, 가는 길 열기. 상태는 default, tight, conflict, reordered, removed, started, closed-day, offline, failed. 어림이라고 쓴다.",
      source: 'mobile/VisitPlan.tsx',
      Demo: VisitPlanDemo,
    },
    {
      id: "visit-report",
      name: "방문 기록",
      english: "Visit report",
      description: "돌아가는 길에 끝낸다.",
      behavior: ["들은 것과 내 생각을 가른다.", "약속은 누가 언제까지인지 적는다.", "못 만났으면 그것만 적고 끝낸다.", "쓰다 만 글은 기기에 남긴다.", "명함이나 서류를 찍기 전에 물어보라고 알린다.", "있던 곳을 저절로 적지 않는다."],
      specs: [{ value: "따로", label: "들은 것과 내 생각" }, { value: "기기에 남음", label: "쓰다 만 글" }],
      a11y: ["칸마다 이름이 있다.", "빠진 칸으로 초점을 옮긴다.", "저장한 뒤 다음 할 일을 알린다."],
      prompt: "방문 기록(Visit report): 만난 사람, 들은 것, 우리가 약속한 것, 다음 날, 사진, 저장. 상태는 default, draft, invalid, saving, saved, no-one-met, failed, offline. 들은 것과 생각을 가른다.",
      source: 'mobile/VisitReport.tsx',
      Demo: VisitReportDemo,
    },
    {
      id: "discount-request",
      name: "할인 요청",
      english: "Discount request",
      description: "남는 것을 알고 깎는다.",
      behavior: ["퍼센트와 금액을 함께 쓴다.", "남는 이익을 바로 보인다.", "혼자 정할 수 있는 만큼과 넘으면 누가 허락하는지 쓴다.", "들인 값보다 낮으면 그렇다고 쓴다.", "고객에게 약속하기 전에 답을 받으라고 쓴다.", "언제까지 쓸 수 있는 값인지 정한다."],
      specs: [{ value: "바로 보임", label: "남는 이익" }, { value: "답을 받은 뒤", label: "고객에게 약속" }],
      a11y: ["밀대와 칸으로 모두 넣는다.", "남는 이익이 바뀌면 멈춘 뒤 한 번 알린다."],
      prompt: "할인 요청(Discount request): 처음 값과 깎은 값, 남는 이익, 까닭, 허락할 사람, 대신 줄 수 있는 것, 답. 상태는 default, within-limit, needs-approval, below-cost, invalid, sent, approved, declined, failed, offline. 허락받을 사람을 쓴다.",
      source: 'mobile/DiscountRequest.tsx',
      Demo: DiscountRequestDemo,
    },
    {
      id: "sales-forecast",
      name: "매출 어림",
      english: "Sales forecast",
      description: "모자랄 것을 미리 안다.",
      behavior: ["확실·될 듯·모름을 가르고 더해서 한 수로만 쓰지 않는다.", "어떻게 셈했는지 보인다.", "내가 고친 것은 고쳤다고 쓴다.", "지난달 어림이 얼마나 달랐는지 함께 보인다.", "사람마다 견줘 줄 세우지 않는다."],
      specs: [{ value: "셋으로", label: "확실·될 듯·모름" }, { value: "함께 보임", label: "지난 어림의 차이" }],
      a11y: ["막대와 같은 수를 표로도 준다.", "색만으로 가르지 않는다.", "고치면 바뀐 합을 알린다."],
      prompt: "매출 어림(Sales forecast): 확실한 것·될 듯한 것·모르는 것, 목표와 차이, 거래마다 넣고 빼기, 어림한 셈, 지난 어림. 상태는 default, below-goal, above-goal, adjusted, submitted, loading, no-data, offline, error. 셋으로 가른다.",
      source: 'mobile/SalesForecast.tsx',
      Demo: SalesForecastDemo,
    },
    {
      id: "order-entry",
      name: "수주 넣기",
      english: "Sales order entry",
      description: "못 지킬 날을 약속하지 않는다.",
      behavior: ["줄마다 언제 보낼 수 있는지 쓴다.", "모자라면 나눠 보내기와 한 번에 보내기를 고르게 한다.", "외상 한도를 넘으면 얼마가 넘는지와 누구에게 물을지 쓴다.", "전과 값이 다르면 알린다.", "넣은 뒤 번호를 준다."],
      specs: [{ value: "줄마다", label: "보낼 수 있는 날" }, { value: "고르게 함", label: "나눠 보내기" }],
      a11y: ["줄은 표이고 칸마다 물건 이름을 읽는다.", "합계가 바뀌면 멈춘 뒤 알린다.", "첫 잘못으로 초점을 옮긴다."],
      prompt: "수주 넣기(Sales order entry): 고객과 보낼 곳, 물건과 수, 보낼 수 있는 날, 모자란 것과 나눠 보내기, 외상 한도, 합계, 넣기. 상태는 default, short-stock, split, over-credit, price-changed, invalid, sending, saved, failed, offline. 보낼 수 있는 날을 쓴다.",
      source: 'mobile/OrderEntry.tsx',
      Demo: OrderEntryDemo,
    },
  ],
} satisfies KitGroup;
