import type { KitGroup } from '../types';
import { Demo as PaymentMethodDemo } from './PaymentMethod';
import { Demo as OrderSummaryDemo } from './OrderSummary';
import { Demo as SubscriptionCardDemo } from './SubscriptionCard';
import { Demo as CancelFlowDemo } from './CancelFlow';
import { Demo as BillingHistoryDemo } from './BillingHistory';
import { Demo as MemberInviteDemo } from './MemberInvite';
import { Demo as NotificationSettingsDemo } from './NotificationSettings';
import { Demo as DeviceSessionsDemo } from './DeviceSessions';

// WSDS 1.9.0 명세 예제.
export default {
  platform: 'mobile',
  group: '결제 · 구독 · 계정',
  order: 35,
  items: [
    {
      id: "payment-method",
      name: "결제 수단",
      english: "Payment method",
      description: "카드·계좌·간편 결제 가운데 이번에 쓸 것을 고르고 관리한다.",
      behavior: ["번호는 끝 네 자리만 보인다.", "기한이 지난 카드는 숨기지 않고 고치는 길을 준다.", "새 카드는 결제 회사가 주는 입력 화면에서 받고, 번호와 비밀번호를 앱이 직접 받거나 저장하지 않는다.", "정기 결제에 쓰는 수단을 지우려면 다른 것을 먼저 고르게 한다.", "지우기는 한 번 묻는다."],
      specs: [{ value: "4자리", label: "보이는 번호" }, { value: "1번", label: "지우기 확인" }],
      a11y: ["radiogroup이고 이름은 \"하늘카드, 끝 번호 1234, 2028년 5월까지, 기본\"이다.", "네 자리는 숫자 하나씩 읽게 한다.", "고치기·지우기 이름에 어느 카드인지 넣는다.", "로고에는 회사 이름을 글자로 함께 둔다."],
      prompt: "결제 수단(Payment method): 결제 수단 목록(종류·끝 네 자리·기한), 기본 표시, 못 쓰는 까닭, 새로 더하기, 기본으로 하기, 지우기. 상태는 default, selected, expired, expiring, failed, empty. 못 쓰는 까닭과 고치는 길을 준다.",
      source: 'mobile/PaymentMethod.tsx',
      Demo: PaymentMethodDemo,
    },
    {
      id: "order-summary",
      name: "결제 금액 요약",
      english: "Order summary",
      description: "상품·배송·할인·세금을 더하고 빼서 낼 돈을 결제 앞에 모두 보인다.",
      behavior: ["꼭 내야 하는 돈은 처음 보이는 합계부터 넣고 마지막에 새로 붙이지 않는다.", "결제 버튼에 금액을 쓴다(\"23,000원 내기\"). 할인 코드가 안 되면 까닭을 쓰고 쓴 코드는 남긴다.", "값이 바뀌면 앞뒤를 함께 보이고 다시 확인받는다.", "정기 결제면 다음 날짜와 금액을 합계 바로 아래에 쓴다.", "계산은 서버가 한다."],
      specs: [{ value: "금액", label: "버튼에 쓰기" }, { value: "처음부터", label: "모든 비용" }],
      a11y: ["dl이고 할인은 \"2,000원 할인\"으로 읽는다.", "합계가 바뀌면 새 합계만 한 번 알린다.", "결제하는 동안 버튼은 이름을 유지하고 두 번 눌리지 않는다."],
      prompt: "결제 금액 요약(Order summary): 항목 줄, 배송비, 할인(빼기), 세금 포함 여부, 낼 돈, 할인 코드 칸, 다음에 나갈 돈(정기), 결제 버튼. 상태는 default, updating, code-applied, code-rejected, price-changed, free. 버튼에 낼 돈을 쓴다.",
      source: 'mobile/OrderSummary.tsx',
      Demo: OrderSummaryDemo,
    },
    {
      id: "subscription-card",
      name: "구독 관리",
      english: "Subscription card",
      description: "지금 요금제, 다음 결제 날짜와 금액, 바꾸기·쉬기·해지를 한곳에서 하게 한다.",
      behavior: ["\"구독 중\"만 쓰지 않고 다음에 언제 얼마가 나가는지 쓴다.", "무료 체험이면 끝나는 날과 그 뒤 금액을 처음부터 보인다.", "값이 오르거나 유료로 바뀌면 따로 동의를 받는다.", "결제가 실패하면 언제까지 쓸 수 있는지와 고치는 길을 준다.", "해지는 바꾸기와 같은 자리에서 찾을 수 있게 한다."],
      specs: [{ value: "날짜·금액", label: "다음 결제" }, { value: "같은 자리", label: "바꾸기·해지" }],
      a11y: ["제목이 있는 section이고 상태를 글자로 쓴다.", "버튼 이름에 서비스를 넣는다(\"공부 플러스 해지\"). 상태가 바뀌면 한 번 알린다."],
      prompt: "구독 관리(Subscription card): 요금제 이름과 상태, 다음 결제(날짜·금액·수단), 쓰는 양(선택), 바꾸기, 쉬기, 해지, 문제와 고치는 길. 상태는 trial, active, paused, payment-failed, cancelling(끝나는 날까지), ended. 다음 결제 날짜와 금액을 쓴다.",
      source: 'mobile/SubscriptionCard.tsx',
      Demo: SubscriptionCardDemo,
    },
    {
      id: "cancel-flow",
      name: "해지하기",
      english: "Cancel flow",
      description: "해지하면 언제 끝나고 무엇이 남는지 알려 주고 막지 않고 끝낸다.",
      behavior: ["한 화면에서 끝낸다.", "가입보다 단계를 늘리지 않는다.", "다른 길은 한 번만 권하고 거절하면 다시 묻지 않는다.", "버튼은 \"해지하기\"와 \"그대로 두기\"로 쓰고 부끄럽게 하는 말을 쓰지 않는다.", "두 버튼의 크기를 같게 둔다."],
      specs: [{ value: "1화면", label: "해지 단계" }, { value: "1번", label: "다른 길 권하기" }],
      a11y: ["제목은 \"공부 플러스를 해지할까요?\"이고 열면 제목에 초점을 둔다.", "잃는 것과 남는 것은 제목이 있는 목록이다.", "끝나면 결과를 알리고 초점은 결과 제목으로 간다."],
      prompt: "해지하기(Cancel flow): 끝나는 날, 못 쓰게 되는 것, 남는 것(기록·환불), 다른 길 하나(쉬기), 까닭(선택), 해지·그대로 두기, 끝난 뒤 확인과 되돌리기. 상태는 review, submitting, cancelled, failed, undone. 끝나는 날과 남는 것을 쓴다.",
      source: 'mobile/CancelFlow.tsx',
      Demo: CancelFlowDemo,
    },
    {
      id: "billing-history",
      name: "청구 내역",
      english: "Billing history",
      description: "언제 무엇에 얼마를 냈는지 보고 청구서·영수증을 받는다.",
      behavior: ["최신이 위다.", "상태는 색과 함께 글자로 쓴다.", "실패한 줄에는 까닭과 다시 결제를 둔다.", "환불은 원래 줄을 지우지 않고 \"환불 9,900원\"을 붙인다.", "합계는 환불을 뺀 값이고 무엇을 뺐는지 쓴다."],
      specs: [{ value: "최신", label: "맨 위" }, { value: "제외", label: "합계에서 환불" }],
      a11y: ["표이고 줄 머리는 날짜다.", "받기 이름은 \"2026년 12월 영수증 받기\"다.", "해를 바꾸면 개수를 한 번 알린다.", "금액은 통화까지 읽는다."],
      prompt: "청구 내역(Billing history): 해 고르기, 결제 줄(날짜·내용·금액·상태), 영수증 받기, 다시 결제, 합계, 환불 표시. 상태는 default, paid, failed, refunded, pending, empty, loading. 환불을 원래 줄에 붙인다.",
      source: 'mobile/BillingHistory.tsx',
      Demo: BillingHistoryDemo,
    },
    {
      id: "member-invite",
      name: "구성원 초대",
      english: "Member invite",
      description: "팀에 사람을 부르고, 남은 자리와 늘어날 돈을 알고 보낸다.",
      behavior: ["쉼표·띄어쓰기·줄바꿈으로 여러 메일을 한 번에 넣는다.", "틀린 주소는 그 주소만 짚어 알리고 나머지는 남긴다.", "이미 있는 사람은 따로 알린다.", "처음 역할은 권한이 가장 적은 것이다.", "자리가 모자라면 보내기 앞에 늘어날 금액을 쓰고 동의를 받는다."],
      specs: [{ value: "5자리", label: "한도 예시" }, { value: "보기만", label: "처음 역할" }],
      a11y: ["넣은 주소는 목록이고 빼기 이름에 주소를 넣는다.", "틀린 주소의 까닭은 칸과 잇는다.", "보내면 \"2명에게 초대를 보냈어요\"를 알린다.", "기다리는 초대는 제목이 있는 목록이다."],
      prompt: "구성원 초대(Member invite): 메일 여러 개 넣기, 역할, 남은 자리와 더 내는 돈, 보내기, 기다리는 초대(다시 보내기·취소), 초대 링크. 상태는 empty, valid, invalid-address, already-member, no-seat, sent, expired. 권한이 가장 적은 역할을 처음 값으로 둔다.",
      source: 'mobile/MemberInvite.tsx',
      Demo: MemberInviteDemo,
    },
    {
      id: "notification-settings",
      name: "알림 설정",
      english: "Notification settings",
      description: "알림을 종류와 받는 곳마다 켜고 끄고, 쉬는 시간을 정한다.",
      behavior: ["켜고 끄면 바로 저장하고, 저장하지 못하면 앞 값으로 되돌리고 알린다.", "광고 알림은 처음에 꺼 두고 다른 알림과 섞지 않는다.", "보안 알림처럼 끌 수 없는 것은 까닭을 쓴다.", "기기에서 알림이 꺼져 있으면 맨 위에 알리고 기기 설정으로 보낸다.", "모두 끄기는 앞 값을 기억해 되돌릴 수 있게 한다."],
      specs: [{ value: "꺼짐", label: "광고 처음 값" }, { value: "바로", label: "저장" }],
      a11y: ["표의 체크 이름에 종류와 받는 곳을 넣는다(\"댓글, 메일로 받기\"). 좁은 화면은 종류마다 제목이 있는 묶음이다.", "저장 결과를 한 번 알린다.", "끌 수 없는 칸은 까닭을 함께 읽는다."],
      prompt: "알림 설정(Notification settings): 종류 묶음과 설명, 받는 곳(앱·메일·문자), 모두 끄기, 쉬는 시간, 끌 수 없는 알림과 까닭, 기기에서 꺼짐 안내. 상태는 default, all-off, quiet, required, device-blocked, saving, failed. 광고 알림을 따로 둔다.",
      source: 'mobile/NotificationSettings.tsx',
      Demo: NotificationSettingsDemo,
    },
    {
      id: "device-sessions",
      name: "로그인한 기기",
      english: "Device sessions",
      description: "내 계정이 어디에서 열려 있는지 알고 바로 로그아웃하게 한다.",
      behavior: ["지금 기기를 맨 위에 두고 \"이 기기\"라고 쓴다.", "곳은 인터넷 주소로 어림한 것이라 \"대략\"이라고 쓴다.", "로그아웃하면 줄에서 바로 결과를 보인다.", "모두 로그아웃은 이 기기를 빼고 개수를 쓰고 한 번 묻는다.", "모르는 기기면 비밀번호 바꾸기를 함께 권한다."],
      specs: [{ value: "맨 위", label: "이 기기" }, { value: "대략", label: "위치" }],
      a11y: ["목록이고 \"창가 노트북, 서울 근처, 어제 오후 3시\"로 읽는다.", "로그아웃 이름에 기기를 넣는다.", "끊은 뒤 결과를 알리고 초점은 다음 줄로 간다.", "낯선 기기는 색과 함께 \"처음 보는 곳\"을 쓴다."],
      prompt: "로그인한 기기(Device sessions): 기기 종류와 이름, 대략의 곳, 마지막에 쓴 때, 지금 이 기기 표시, 로그아웃, 다른 기기 모두 로그아웃, 내가 아닐 때 할 일. 상태는 current, active, idle, signing-out, signed-out, suspicious, failed. 지금 기기를 구분한다.",
      source: 'mobile/DeviceSessions.tsx',
      Demo: DeviceSessionsDemo,
    },
  ],
} satisfies KitGroup;
