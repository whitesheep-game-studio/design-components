import type { KitGroup } from '../types';
import { Demo as AirportPlanDemo } from './AirportPlan';
import { Demo as FlightStatusDemo } from './FlightStatus';
import { Demo as OnlineCheckinDemo } from './OnlineCheckin';
import { Demo as BagRulesDemo } from './BagRules';
import { Demo as BoardingGateDemo } from './BoardingGate';
import { Demo as ConnectionPlanDemo } from './ConnectionPlan';
import { Demo as FlightDisruptionDemo } from './FlightDisruption';
import { Demo as BagClaimDemo } from './BagClaim';

// 공항: WSDS 1.25.0 명세 예제.
export default {
  platform: 'mobile',
  group: '공항',
  order: 82,
  items: [
    {
      id: "airport-plan",
      name: "공항 가는 때",
      english: "Airport plan",
      description: "서두르거나 놓치지 않는다.",
      behavior: ["집에서 나설 때를 가장 크게 쓴다.", "단계마다 몇 분을 잡았는지 보이고 바꿀 수 있다.", "비행기가 뜨는 때와 탑승이 끝나는 때를 가른다.", "늦어진 비행기라도 짐 맡기는 때가 그대로일 수 있다고 쓴다.", "빠듯하면 먼저 할 일을 쓴다.", "시간대가 다르면 어디 시간인지 쓴다."],
      specs: [{ value: "거꾸로 셈", label: "나설 때" }, { value: "바꿀 수 있음", label: "단계마다 분" }],
      a11y: ["단계는 순서 있는 목록이다.", "나설 때가 바뀌면 한 번 알린다.", "때에는 날을 함께 읽는다."],
      prompt: "공항 가는 때(Airport plan): 집에서 나설 때, 가는 길, 짐 맡기기, 보안 검색, 탑승구까지, 닫히는 때, 바꾸기. 상태는 plenty, leave-soon, leave-now, tight, too-late, flight-delayed, no-bag, old-data, loading, offline, error. 나설 때를 먼저 쓴다.",
      source: 'mobile/AirportPlan.tsx',
      Demo: AirportPlanDemo,
    },
    {
      id: "flight-status",
      name: "비행기 상황",
      english: "Flight status",
      description: "바뀐 것을 놓치지 않는다.",
      behavior: ["무엇이 바뀌었는지 맨 위에 쓴다.", "새 때를 크게, 전 때를 곁에 쓴다.", "상태는 색과 글을 함께 쓴다.", "언제 받은 정보인지 쓴다.", "까닭을 모르면 모른다고 쓴다.", "취소되면 다음에 할 일로 바로 잇는다."],
      specs: [{ value: "맨 위", label: "바뀐 것" }, { value: "함께", label: "새 때와 전 때" }],
      a11y: ["바뀐 것만 알린다.", "편명은 한 글자씩 읽힌다.", "전 때는 \"전에는\"을 붙여 읽는다."],
      prompt: "비행기 상황(Flight status): 지금 상태, 새 때와 전 때, 탑승구, 바뀐 것, 까닭, 받은 때, 알림. 상태는 on-time, delayed, gate-changed, boarding, departed, landed, canceled, diverted, old-data, loading, offline, error. 바뀐 것을 먼저 쓴다.",
      source: 'mobile/FlightStatus.tsx',
      Demo: FlightStatusDemo,
    },
    {
      id: "online-checkin",
      name: "탑승 수속",
      english: "Online check-in",
      description: "줄 서지 않고 타러 간다.",
      behavior: ["언제 열리고 닫히는지 쓴다.", "이름은 여권과 똑같이 쓰게 하고 다르면 막는다.", "여권이 곧 끝나면 나라마다 다르다고 쓰고 확인할 곳을 준다.", "돈이 드는 자리는 값을 쓰고 안 골라도 된다고 쓴다.", "여럿이면 누가 끝났는지 따로 쓴다.", "여권 번호는 뒤를 가린다."],
      specs: [{ value: "사람마다", label: "끝난 것" }, { value: "뒤를 가림", label: "여권 번호" }],
      a11y: ["사람마다 이름이 있는 묶음이다.", "틀린 칸으로 초점을 옮긴다.", "끝나면 제목을 알린다."],
      prompt: "탑승 수속(Online check-in): 열리는 때, 함께 가는 사람, 여권 이름과 날, 자리, 맡길 짐, 다짐, 탑승권. 상태는 not-open, open, invalid, passport-expiring, seat-later, sending, done, partly-done, closed, failed, offline. 안 골라도 된다고 쓴다.",
      source: 'mobile/OnlineCheckin.tsx',
      Demo: OnlineCheckinDemo,
    },
    {
      id: "bag-rules",
      name: "짐에 넣어도 되나",
      english: "Bag rules",
      description: "검색대에서 버리는 일을 줄인다.",
      behavior: ["들고 타기와 맡기기를 따로 답한다.", "조건은 양과 크기로 쓴다.", "보조배터리처럼 맡기면 안 되는 것을 뚜렷이 쓴다.", "국제선과 국내선이 다르면 먼저 고르게 한다.", "모르는 물건은 비슷한 답을 주지 않고 물을 곳을 준다.", "언제 확인한 규칙인지 쓴다."],
      specs: [{ value: "따로", label: "들고 타기와 맡기기" }, { value: "양과 크기", label: "조건" }],
      a11y: ["답은 색, 그림, 글로 쓴다.", "찾은 수를 알린다.", "담은 것의 버튼 이름에 물건을 넣는다."],
      prompt: "짐에 넣어도 되나(Bag rules): 물건 찾기, 들고 타기와 맡기기 답, 까닭과 조건, 담은 것, 국제선과 국내선, 확인할 곳. 상태는 default, both-ok, carry-only, checked-only, conditional, forbidden, not-found, list, loading, offline, error. 두 답을 따로 쓴다.",
      source: 'mobile/BagRules.tsx',
      Demo: BagRulesDemo,
    },
    {
      id: "boarding-gate",
      name: "탑승구 가기",
      english: "Boarding gate",
      description: "서서 오래 기다리거나 못 찾는 일을 막는다.",
      behavior: ["탑승구를 가장 크게 쓴다.", "바뀌면 전 것을 함께 쓰고 다시 걷는 때를 센다.", "지금 부르는 묶음과 내 묶음을 나란히 쓴다.", "닫히는 때를 쓴다.", "탑승구가 안 정해졌으면 언제쯤 정해지는지 쓴다.", "걷기 어려우면 도움 받는 길을 준다."],
      specs: [{ value: "가장 크게", label: "탑승구" }, { value: "세 번만", label: "알림" }],
      a11y: ["탑승구가 바뀜, 내 차례, 마지막 부름만 알린다.", "걷는 때는 분으로 읽는다."],
      prompt: "탑승구 가기(Boarding gate): 탑승구, 걷는 때, 내 묶음과 지금 부르는 묶음, 닫히는 때, 바뀐 탑승구, 도움 받기. 상태는 waiting, walk-now, gate-changed, boarding-other, boarding-mine, last-call, closed, not-assigned, offline. 걷는 때를 쓴다.",
      source: 'mobile/BoardingGate.tsx',
      Demo: BoardingGateDemo,
    },
    {
      id: "connection-plan",
      name: "갈아타기",
      english: "Connection plan",
      description: "짐과 입국 심사 때문에 놓치지 않는다.",
      behavior: ["짐을 찾아 다시 맡겨야 하는지 먼저 쓴다.", "차례마다 걸리는 때를 어림으로 쓴다.", "표를 따로 샀으면 놓쳤을 때 항공사가 바꿔 주지 않을 수 있다고 쓴다.", "앞 비행기가 늦으면 남는 때를 다시 센다.", "두 나라의 시간을 섞지 않는다."],
      specs: [{ value: "먼저", label: "짐을 다시 찾는지" }, { value: "도시마다", label: "다른 시간" }],
      a11y: ["차례는 순서 있는 목록이다.", "남는 때가 바뀌면 알린다.", "때마다 어느 도시 시간인지 읽는다."],
      prompt: "갈아타기(Connection plan): 갈아탈 때까지 시간, 하는 차례, 짐을 다시 찾는지, 터미널, 빠듯함, 놓치면 할 일. 상태는 default, tight, delayed, terminal-change, recheck-bags, missed, rebooked, loading, offline, error. 짐을 먼저 쓴다.",
      source: 'mobile/ConnectionPlan.tsx',
      Demo: ConnectionPlanDemo,
    },
    {
      id: "flight-disruption",
      name: "비행기가 취소됐을 때",
      english: "Flight disruption",
      description: "급히 눌러 손해 보지 않는다.",
      behavior: ["다른 비행기와 돌려받기를 같은 무게로 보인다.", "고르면 무엇을 못 하게 되는지 쓴다.", "더 드는 돈이 있는지 쓴다.", "까닭에 따라 받을 수 있는 것이 다르다고 쓰고 정해 주지 않는다.", "영수증을 모으라고 쓴다.", "정하는 동안 자리가 잡혀 있는지 쓴다."],
      specs: [{ value: "같은 무게", label: "바꾸기와 돌려받기" }, { value: "고르기 전", label: "못 하게 되는 것" }],
      a11y: ["고르기는 라디오이고 때와 값을 함께 읽는다.", "정한 뒤 제목으로 초점을 옮긴다."],
      prompt: "비행기가 취소됐을 때(Flight disruption): 무슨 일인지, 다른 비행기, 돌려받기, 묵을 곳과 밥, 고르기, 더 받을 수 있는 것, 영수증 모으기. 상태는 canceled, long-delay, choosing, no-seats, confirming, rebooked, refund-asked, failed, offline. 돌려받기도 똑같이 보인다.",
      source: 'mobile/FlightDisruption.tsx',
      Demo: FlightDisruptionDemo,
    },
    {
      id: "bag-claim",
      name: "짐 찾기",
      english: "Bag claim",
      description: "공항을 떠나기 전에 할 일을 한다.",
      behavior: ["수취대 번호를 가장 크게 쓴다.", "안 나왔거나 상했으면 공항을 나가기 전에 알리라고 쓴다.", "짐표 번호로 어디까지 왔는지 보인다.", "알린 뒤에는 접수 번호와 다음 소식이 언제인지 쓴다.", "찾았다고 확인되기 전에는 찾았다고 하지 않는다."],
      specs: [{ value: "나가기 전", label: "알리기" }, { value: "접수 번호", label: "알린 뒤" }],
      a11y: ["짐마다 이름과 상태를 읽는다.", "접수 번호는 한 글자씩 읽힌다.", "알린 뒤 제목으로 초점을 옮긴다."],
      prompt: "짐 찾기(Bag claim): 수취대, 짐마다 어디 있는지, 내 짐의 생김새, 다 찾았어요, 안 나왔어요, 접수 번호, 상했어요. 상태는 waiting, coming-out, all-found, missing, damaged, invalid, reporting, reported, located, failed, offline. 나가기 전에 알리라고 쓴다.",
      source: 'mobile/BagClaim.tsx',
      Demo: BagClaimDemo,
    },
  ],
} satisfies KitGroup;
