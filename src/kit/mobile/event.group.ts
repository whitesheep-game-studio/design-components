import type { KitGroup } from '../types';
import { Demo as RsvpFormDemo } from './RsvpForm';
import { Demo as TicketTypesDemo } from './TicketTypes';
import { Demo as WaitingRoomDemo } from './WaitingRoom';
import { Demo as SeatHoldDemo } from './SeatHold';
import { Demo as TicketTransferDemo } from './TicketTransfer';
import { Demo as TicketRefundDemo } from './TicketRefund';
import { Demo as SessionPlannerDemo } from './SessionPlanner';
import { Demo as GateScanDemo } from './GateScan';

// 행사·티켓: WSDS 1.16.0 명세 예제.
export default {
  platform: 'mobile',
  group: '행사·티켓',
  order: 57,
  items: [
    {
      id: "rsvp-form",
      name: "초대에 답하기",
      english: "RSVP form",
      description: "초대에 갈지 답하고 함께 갈 사람과 못 먹는 것을 알린다.",
      behavior: ["갈게요를 고를 때만 사람 수와 못 먹는 것을 묻는다.", "아직 모른다고 답할 수 있고 언제 다시 물어볼지 쓴다.", "못 가는 까닭은 묻지 않는다.", "언제까지 바꿀 수 있는지 쓴다.", "답할 날이 지나면 양식을 닫고 바로 말하게 한다."],
      specs: [{ value: "세 가지", label: "답" }, { value: "갈 때만", label: "더 묻는 것" }],
      a11y: ["답은 라디오다.", "보내면 제목으로 초점을 옮긴다.", "사람 수 칸에 가장 많은 수를 쓴다."],
      prompt: "초대에 답하기(RSVP form): 누가 언제 어디로 초대했는지, 갈게요·아직 몰라요·못 가요, 함께 오는 사람, 못 먹는 것, 바꿀 수 있는 날, 답 바꾸기. 상태는 not-answered, going, maybe, not-going, sent, late, loading, offline, error. 답을 바꿀 수 있는 날을 쓴다.",
      source: 'mobile/RsvpForm.tsx',
      Demo: RsvpFormDemo,
    },
    {
      id: "ticket-types",
      name: "표 종류 고르기",
      english: "Ticket types",
      description: "수수료를 넣은 값을 보고 표 종류와 수를 고른다.",
      behavior: ["값에는 처음부터 수수료를 넣고 얼마인지 따로 쓴다.", "살 수 있는 수는 모든 종류를 합해 센다.", "학생증처럼 들어갈 때 필요한 것을 고르기 전에 쓴다.", "휠체어 자리를 다른 표와 같은 목록에 둔다.", "아직 안 파는 표는 언제부터인지 쓰고 알림을 둔다."],
      specs: [{ value: "처음부터 넣음", label: "수수료" }, { value: "모두 합해", label: "살 수 있는 수" }],
      a11y: ["표마다 제목이 있고 수 칸 이름에 표 이름을 넣는다.", "합한 돈이 바뀌면 조용히 읽는다."],
      prompt: "표 종류 고르기(Ticket types): 한 사람이 살 수 있는 수, 표 이름과 수수료를 넣은 값, 조건, 남은 수, 다 팔림, 팔기 시작하는 때와 알림, 모두 합한 돈. 상태는 none-picked, picked, limit-reached, few-left, sold-out, not-yet, loading, offline, error. 수수료를 넣은 값을 처음부터 쓴다.",
      source: 'mobile/TicketTypes.tsx',
      Demo: TicketTypesDemo,
    },
    {
      id: "waiting-room",
      name: "예매 대기 줄",
      english: "Waiting room",
      description: "많은 사람이 몰릴 때 차례를 잃지 않고 기다린다.",
      behavior: ["앞에 몇 명인지 쓰고 걸릴 시간은 범위로 쓴다.", "새로 고쳐도 차례가 그대로라고 쓴다.", "끊기면 언제까지 이어지면 되는지 쓴다.", "나가면 맨 뒤부터라고 말하고 묻는다.", "내 차례에는 언제까지 들어가야 하는지 쓴다.", "다 팔리면 바로 알려 헛되이 기다리지 않게 한다."],
      specs: [{ value: "범위로", label: "걸릴 시간" }, { value: "그대로", label: "새로 고쳐도" }],
      a11y: ["막대에 이름이 있다.", "사람 수가 바뀔 때마다 읽지 않고 내 차례와 다 팔림만 알린다."],
      prompt: "예매 대기 줄(Waiting room): 앞에 있는 사람 수, 줄이 줄어든 만큼, 걸릴 시간의 범위, 새로 고쳐도 된다는 안내, 소리 알림, 줄에서 나가기 확인, 내 차례, 다 팔림. 상태는 waiting, reconnecting, my-turn, left, confirming-leave, sold-out, offline. 차례가 그대로라고 쓴다.",
      source: 'mobile/WaitingRoom.tsx',
      Demo: WaitingRoomDemo,
    },
    {
      id: "seat-hold",
      name: "잡아 둔 자리",
      english: "Seat hold",
      description: "남은 시간을 알고, 모자라면 늘려서 결제한다.",
      behavior: ["남은 시간을 늘 보인다.", "1분이 남으면 한 번 알리고 늘릴 수 있게 한다.", "몇 번 더 늘릴 수 있는지 쓴다.", "끝나면 돈이 나가지 않았다고 쓰고 같은 자리를 다시 잡게 한다.", "끊긴 동안에도 시간이 간다고 쓴다."],
      specs: [{ value: "1분 앞서", label: "알리는 때" }, { value: "늘릴 수 있음", label: "시간" }],
      a11y: ["시간은 timer이고 초마다 읽지 않는다.", "1분 남음은 바로 알린다.", "끝나면 제목으로 초점을 옮긴다."],
      prompt: "잡아 둔 자리(Seat hold): 잡은 자리와 돈, 남은 시간, 늘리기와 남은 번, 1분 남음 알림, 시간이 끝남, 같은 자리 다시 잡기, 결제. 상태는 holding, almost-over, extended, no-more-extends, expired, paid, offline. 끝나기 전에 늘릴 수 있게 한다.",
      source: 'mobile/SeatHold.tsx',
      Demo: SeatHoldDemo,
    },
    {
      id: "ticket-transfer",
      name: "표 넘기기",
      english: "Ticket transfer",
      description: "못 가는 표를 다른 사람에게 안전하게 넘긴다.",
      behavior: ["받는 사람이 받아야 넘어간다고 쓰고 그 전에는 거둘 수 있다.", "안 받으면 언제 돌아오는지 쓴다.", "넘어간 뒤에는 내 코드로 들어갈 수 없다고 쓴다.", "산 값보다 비싸게 넘기는 칸을 만들지 않는다.", "보내기 전에 받는 사람 이름을 다시 보인다."],
      specs: [{ value: "받아야 넘어감", label: "넘어가는 때" }, { value: "산 값까지", label: "돈" }],
      a11y: ["단계가 바뀌면 제목으로 초점을 옮긴다.", "이름이 비면 그 칸으로 옮긴다."],
      prompt: "표 넘기기(Ticket transfer): 넘길 표, 받는 사람, 보내기 전 확인, 받기를 기다림, 거두기, 넘어간 뒤 안내, 되팔기 안내. 상태는 choosing, missing-name, checking, waiting, accepted, taken-back, loading, empty, offline, error. 받기 전에는 거둘 수 있게 한다.",
      source: 'mobile/TicketTransfer.tsx',
      Demo: TicketTransferDemo,
    },
    {
      id: "ticket-refund",
      name: "표 취소하기",
      english: "Ticket refund",
      description: "지금 취소하면 얼마를 돌려받는지 알고 취소한다.",
      behavior: ["돌려받는 돈을 가장 크게 쓰고 셈을 한 줄씩 보인다.", "날이 지나면 얼마나 더 떼는지 표로 보이고 오늘을 표시한다.", "한 번 더 물을 때 돌려받는 돈을 다시 쓴다.", "되돌릴 수 없으면 그렇게 쓴다.", "취소할 수 없으면 넘기기를 알린다.", "떼는 만큼은 파는 곳의 규칙을 넣는다."],
      specs: [{ value: "가장 크게", label: "돌려받는 돈" }, { value: "표로", label: "날마다 떼는 만큼" }],
      a11y: ["셈은 이름과 값의 목록이고 날은 표다.", "오늘은 색과 글로 함께 표시한다.", "단계가 바뀌면 제목으로 초점을 옮긴다."],
      prompt: "표 취소하기(Ticket refund): 취소할 수, 표 값, 떼는 돈, 살 때 낸 수수료, 돌려받는 돈, 날마다 떼는 만큼과 오늘, 확인, 돌아오는 날, 취소할 수 없을 때. 상태는 free, with-fee, confirming, done, past-deadline, loading, offline, error. 돌려받는 돈을 먼저 쓴다.",
      source: 'mobile/TicketRefund.tsx',
      Demo: TicketRefundDemo,
    },
    {
      id: "session-planner",
      name: "발표 골라 담기",
      english: "Session planner",
      description: "여러 방에서 열리는 발표를 골라 내 시간표를 만든다.",
      behavior: ["겹쳐도 담게 두고 무엇과 겹치는지 두 쪽에 모두 쓴다.", "다른 방까지 걷는 시간이 모자라면 알린다.", "자리가 없으면 다른 길이 있는지 쓴다.", "담은 것만 때 차례로 볼 수 있다.", "끊겨도 담은 것은 남는다."],
      specs: [{ value: "이름을 쓰기", label: "겹치는 것" }, { value: "걷는 시간", label: "방 옮기기" }],
      a11y: ["발표마다 제목이 있다.", "담기는 눌림 상태가 있는 버튼이고 이름에 발표 이름을 넣는다.", "겹침은 색만으로 알리지 않는다."],
      prompt: "발표 골라 담기(Session planner): 때와 길이, 발표 이름과 말하는 사람과 방, 담기, 겹침, 방 옮기는 시간, 자리 없음, 모두와 내가 담은 것. 상태는 default, added, clash, tight-move, full, mine-empty, loading, offline, error. 무엇과 겹치는지 이름을 쓴다.",
      source: 'mobile/SessionPlanner.tsx',
      Demo: SessionPlannerDemo,
    },
    {
      id: "gate-scan",
      name: "입장 표 확인하기",
      english: "Gate scan",
      description: "문에서 표를 보고 들어가도 되는지 바로 안다.",
      behavior: ["결과를 멀리서 보이게 크게 쓰고 색, 그림, 말을 함께 쓴다.", "이미 쓴 표는 언제 어느 문에서 썼는지 쓴다.", "끊기면 받아 둔 목록으로 확인하고 다른 문의 일은 모를 수 있다고 쓴다.", "목록에 없으면 가짜라고 하지 않고 도움 자리로 안내한다.", "못 읽으면 번호로 찾는다."],
      specs: [{ value: "색·그림·말", label: "결과" }, { value: "번호로 찾기", label: "못 읽으면" }],
      a11y: ["결과는 바로 읽는다.", "번호 칸에 이름이 있고 확인한 뒤 초점이 칸에 남는다.", "소리나 떨림은 결과마다 다르게 하고 글과 함께 쓴다."],
      prompt: "입장 표 확인하기(Gate scan): 문 이름과 들어간 수, 큰 결과, 자리와 까닭, 번호로 찾기, 방금 것 되돌리기, 끊긴 때 안내. 상태는 ready, valid, already-used, wrong-day, not-found, cannot-tell, undone, loading, offline, error. 이미 쓴 때와 문을 쓴다.",
      source: 'mobile/GateScan.tsx',
      Demo: GateScanDemo,
    },
  ],
} satisfies KitGroup;
