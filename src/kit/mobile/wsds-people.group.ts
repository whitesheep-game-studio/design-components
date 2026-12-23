import type { KitGroup } from '../types';
import { Demo as ClockInDemo } from './ClockIn';
import { Demo as LeaveRequestDemo } from './LeaveRequest';
import { Demo as LeaveCalendarDemo } from './LeaveCalendar';
import { Demo as ShiftScheduleDemo } from './ShiftSchedule';
import { Demo as PayslipDemo } from './Payslip';
import { Demo as EmployeeCardDemo } from './EmployeeCard';
import { Demo as OnboardingChecklistDemo } from './OnboardingChecklist';
import { Demo as PerformanceReviewDemo } from './PerformanceReview';

// WSDS 1.11.0 명세 예제.
export default {
  platform: 'mobile',
  group: '인사·근태',
  order: 38,
  items: [
    {
      id: "clock-in",
      name: "출퇴근 찍기",
      english: "Clock in",
      description: "지금 상태와 다음에 할 일을 하나로 보이고 실수로 찍은 것을 바로잡게 한다.",
      behavior: ["버튼은 지금 할 수 있는 일 하나만 크게 둔다.", "찍은 시각은 서버 시각이고, 인터넷이 끊기면 기기에 적고 나중에 보냈다고 쓴다.", "퇴근을 찍으면 일한 시간을 보이고 잠깐 되돌릴 수 있다.", "어제 퇴근을 안 찍었으면 고침 요청을 먼저 준다.", "고친 기록은 원래 값과 까닭을 남긴다."],
      specs: [{ value: "하나", label: "지금 할 일" }, { value: "되돌리기", label: "잘못 찍었을 때" }],
      a11y: ["버튼 이름은 \"퇴근 찍기\"처럼 할 일이다.", "찍으면 시각을 한 번 알린다.", "흐르는 시간은 초마다 알리지 않는다.", "상태는 색과 함께 글자로 쓴다."],
      prompt: "출퇴근 찍기(Clock in): 지금 상태, 찍은 시각, 일한 시간과 쉰 시간, 큰 버튼 하나, 쉬기, 오늘 기록, 고침 요청. 상태는 before, working, on-break, done, forgot, offline-saved, place-unknown, failed. 지금 할 일 하나만 크게 보인다.",
      source: 'mobile/ClockIn.tsx',
      Demo: ClockInDemo,
    },
    {
      id: "leave-request",
      name: "휴가 신청",
      english: "Leave request",
      description: "며칠을 쓰고 며칠이 남는지 보고 신청하게 한다.",
      behavior: ["날짜를 고르면 주말과 쉬는 날을 빼고 쓰는 날을 바로 센다.", "신청 뒤에 남는 날을 함께 쓴다.", "까닭은 꼭 쓰게 하지 않는다.", "겹치는 사람이 있으면 알리되 신청을 막지 않는다.", "회사가 날짜를 바꿔 달라고 하면 까닭과 다른 날짜를 보인다."],
      specs: [{ value: "며칠", label: "버튼에 쓰기" }, { value: "뺀 날", label: "주말·쉬는 날 알림" }],
      a11y: ["날짜 칸의 이름과 오류를 잇는다.", "쓰는 날과 남는 날은 바뀔 때 한 번 알린다.", "모자라면 며칠이 모자라는지 말한다."],
      prompt: "휴가 신청(Leave request): 휴가 종류와 남은 날, 시작·끝 날짜, 하루·반나절, 쓰는 날 계산, 같은 때 쉬는 사람 수, 보탤 말, 신청. 상태는 editing, not-enough, overlap, holiday-skipped, submitted, approved, changed, cancelled. 신청 뒤에 남는 날을 보인다.",
      source: 'mobile/LeaveRequest.tsx',
      Demo: LeaveRequestDemo,
    },
    {
      id: "leave-calendar",
      name: "팀 휴가 달력",
      english: "Leave calendar",
      description: "같은 때 쉬는 사람을 보고 자리가 비는 날을 미리 안다.",
      behavior: ["휴가의 종류와 까닭은 본인과 승인하는 사람에게만 보이고 다른 사람에게는 쉼이라고만 보인다.", "기다리는 신청은 점선과 글자로 구분한다.", "정한 사람 수보다 적은 날은 날짜 줄에서 알린다.", "좁은 화면에서는 날짜마다 쉬는 사람을 목록으로 바꾼다."],
      specs: [{ value: "까닭", label: "보이지 않음" }, { value: "있는 사람", label: "날마다 세기" }],
      a11y: ["표의 머리글로 사람과 날짜를 잇는다.", "칸은 \"김하늘, 24일, 오전 쉼, 기다리는 중\"으로 읽는다.", "있는 사람 수는 숫자로 쓴다."],
      prompt: "팀 휴가 달력(Leave calendar): 주·달, 사람 줄, 쉬는 날 표시(하루·반나절), 기다리는 신청, 날마다 있는 사람 수, 모자란 날 알림. 상태는 default, pending, short-day, holiday, empty, no-permission. 자리가 모자란 날을 먼저 보인다.",
      source: 'mobile/LeaveCalendar.tsx',
      Demo: LeaveCalendarDemo,
    },
    {
      id: "shift-schedule",
      name: "근무 교대표",
      english: "Shift schedule",
      description: "내가 언제 일하는지 알고, 못 나갈 때 바꿀 사람을 찾는다.",
      behavior: ["바꾸기는 근무를 고르고 받을 사람을 고른 뒤 상대가 받아들여야 바뀐다.", "그 전까지는 내 근무로 남는다고 쓴다.", "쉬는 시간이 모자라거나 겹치는 사람은 고를 수 없고 까닭을 쓴다.", "표가 바뀌면 앞 시간과 새 시간을 함께 보인다.", "비어 있는 근무는 먼저 받은 사람에게 간다고 미리 쓴다."],
      specs: [{ value: "받아들이면", label: "근무가 넘어감" }, { value: "까닭", label: "못 고르는 사람" }],
      a11y: ["근무 줄은 \"24일 목요일, 오전 9시부터 오후 6시, 계산대\"로 읽는다.", "고를 수 없는 사람의 까닭을 설명으로 잇는다.", "요청 결과를 알린다."],
      prompt: "근무 교대표(Shift schedule): 내 근무 줄(날짜·시간·자리), 다음 근무, 바꾸기 요청, 받을 수 있는 사람, 비어 있는 근무 받기, 규칙 어김 알림. 상태는 default, today, swap-asked, swap-accepted, open-shift, rule-conflict, published, changed. 받아들이기 전까지 누구의 근무인지 쓴다.",
      source: 'mobile/ShiftSchedule.tsx',
      Demo: ShiftScheduleDemo,
    },
    {
      id: "payslip",
      name: "급여 명세서",
      english: "Payslip",
      description: "받은 돈에서 거꾸로 짚어 더한 것과 뺀 것을 알게 한다.",
      behavior: ["첫 줄은 통장에 들어온 돈이다.", "시간에 따라 달라지는 항목은 \"12시간 × 15,000원 × 1.5\"처럼 계산을 붙인다.", "지난달과 크게 달라진 항목은 까닭을 쓴다.", "처음에는 금액을 가려 두고 눌러서 연다.", "고친 명세서는 앞의 것을 남기고 바뀐 곳을 쓴다."],
      specs: [{ value: "가림", label: "처음 보일 때" }, { value: "시간×단가", label: "계산 방법" }],
      a11y: ["준 돈과 뺀 돈은 제목이 있는 목록이다.", "가렸을 때는 \"금액 가림\"으로 읽는다.", "뺀 돈은 부호와 말로 알린다."],
      prompt: "급여 명세서(Payslip): 받은 돈과 준 날, 준 돈 항목, 뺀 돈 항목, 계산 방법, 지난달과 다른 까닭, 금액 가리기, 내려받기, 물어보기. 상태는 default, hidden, first-pay, corrected, not-ready, failed. 계산 방법을 항목 옆에 쓴다.",
      source: 'mobile/Payslip.tsx',
      Demo: PayslipDemo,
    },
    {
      id: "employee-card",
      name: "직원 카드",
      english: "Employee card",
      description: "맡은 일과 연락할 방법, 지금 상태를 한 장에서 안다.",
      behavior: ["상태는 점 하나가 아니라 글자로 쓴다.", "쉬는 중이면 언제 돌아오고 누가 대신하는지 쓴다.", "까닭은 보이지 않는다.", "시간대가 다르면 그곳의 지금 시각을 쓴다.", "개인 전화번호와 생일은 본인이 켠 때만 보인다."],
      specs: [{ value: "글로", label: "지금 상태" }, { value: "대신할 사람", label: "쉬는 동안" }],
      a11y: ["이름이 제목이다.", "연락 버튼 이름에 사람을 넣는다.", "사진은 이름과 겹치므로 읽지 않는다."],
      prompt: "직원 카드(Employee card): 사진이나 첫 글자, 이름과 부르는 말, 팀·맡은 일, 지금 상태와 돌아오는 때, 일하는 시간과 시간대, 연락 방법, 위아래 사람. 상태는 available, busy, away, on-leave, other-timezone, left. 대신할 사람을 함께 보인다.",
      source: 'mobile/EmployeeCard.tsx',
      Demo: EmployeeCardDemo,
    },
    {
      id: "onboarding-checklist",
      name: "입사 할 일",
      english: "Onboarding checklist",
      description: "첫날부터 무엇을 누구와 해야 하는지 알고 막히면 물어본다.",
      behavior: ["내가 할 일과 남이 해 줄 일을 나눈다.", "남이 할 일은 누가 하는지와 언제 되는지를 쓴다.", "막힘을 누르면 도와줄 사람에게 무엇이 막혔는지 보낸다.", "늦었다고 탓하지 않고 다시 정할 수 있게 한다.", "꼭 할 일과 골라 할 일을 나눈다."],
      specs: [{ value: "내 일만", label: "남은 수" }, { value: "막혔어요", label: "할 일마다" }],
      a11y: ["묶음은 제목이고 할 일은 체크 상자다.", "남은 개수를 바뀔 때 한 번 알린다.", "남이 할 일은 체크 상자가 아니라 상태 글자다."],
      prompt: "입사 할 일(Onboarding checklist): 언제까지 묶음(첫날·첫 주·첫 달), 할 일과 걸리는 시간, 누가 하는 일인지, 끝남, 막힘 알리기, 도와줄 사람. 상태는 todo, done, waiting-other, blocked, optional, overdue, all-done. 누가 할 일인지 쓴다.",
      source: 'mobile/OnboardingChecklist.tsx',
      Demo: OnboardingChecklistDemo,
    },
    {
      id: "performance-review",
      name: "평가 적기",
      english: "Performance review",
      description: "느낌이 아니라 목표와 한 일을 근거로 평가를 적는다.",
      behavior: ["단계마다 무슨 뜻인지 글로 쓰고 숫자만 두지 않는다.", "한 일을 먼저 적고 단계를 고르게 한다.", "쓰는 동안 저장하고 언제 저장했는지 쓴다.", "보내기 전에 누가 보게 되는지 알린다.", "상대의 평가는 서로 보낸 뒤에 열린다."],
      specs: [{ value: "3단계", label: "뜻과 함께" }, { value: "먼저 쓰기", label: "근거 뒤에 단계" }],
      a11y: ["단계는 라디오 묶음이고 설명을 잇는다.", "빠진 곳이 있으면 그 목표로 초점을 옮긴다.", "저장은 조용히 알린다."],
      prompt: "평가 적기(Performance review): 기간, 목표, 내가 적은 한 일, 근거 링크, 단계 고르기와 단계 설명, 상대의 글, 저장됨, 보내기. 상태는 editing, saved, incomplete, submitted, shared, disagreed. 단계의 뜻을 글로 쓴다.",
      source: 'mobile/PerformanceReview.tsx',
      Demo: PerformanceReviewDemo,
    },
  ],
} satisfies KitGroup;
