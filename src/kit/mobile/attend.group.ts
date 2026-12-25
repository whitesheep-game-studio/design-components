import type { KitGroup } from '../types';
import { Demo as TimeCorrectionDemo } from './TimeCorrection';
import { Demo as OvertimeRequestDemo } from './OvertimeRequest';
import { Demo as WeekHoursDemo } from './WeekHours';
import { Demo as LeaveBalanceDemo } from './LeaveBalance';
import { Demo as FlexibleHoursDemo } from './FlexibleHours';
import { Demo as WorkAwayDemo } from './WorkAway';
import { Demo as AttendanceCloseDemo } from './AttendanceClose';
import { Demo as LongLeaveDemo } from './LongLeave';

// 근태 관리: WSDS 1.28.0 명세 예제.
export default {
  platform: 'mobile',
  group: '근태 관리',
  order: 93,
  items: [
    {
      id: "time-correction",
      name: "출퇴근 고치기",
      english: "Time correction",
      description: "일한 만큼 맞게 적힌다.",
      behavior: ["찍힌 때와 고칠 때를 나란히 두고 일한 시간이 얼마나 바뀌는지 쓴다.", "찍힌 기록은 지우지 않는다.", "퇴근이 출근보다 이르면 다음 날인지 묻는다.", "까닭은 고르거나 한 줄로 쓴다.", "이미 닫은 달이면 다음 달에 더해진다고 쓴다.", "거짓말을 의심하는 말을 쓰지 않는다."],
      specs: [{ value: "나란히", label: "찍힌 때와 고칠 때" }, { value: "지우지 않음", label: "전 기록" }],
      a11y: ["두 때를 \"찍힌 때, 고칠 때\"로 읽는다.", "바뀐 시간은 멈춘 뒤 알린다."],
      prompt: "출퇴근 고치기(Time correction): 날, 찍힌 때, 고칠 때, 바뀌는 일한 시간, 까닭, 보낼 사람, 전 기록, 돌아온 까닭. 상태는 default, missing-out, invalid, overlap, asked, approved, sent-back, closed-month, failed, offline. 찍힌 때를 남긴다.",
      source: 'mobile/TimeCorrection.tsx',
      Demo: TimeCorrectionDemo,
    },
    {
      id: "overtime-request",
      name: "더 일하기 부탁",
      english: "Overtime request",
      description: "모르는 사이에 너무 오래 일하지 않는다.",
      behavior: ["이번 주에 일한 시간에 더하면 얼마인지 먼저 보인다.", "넘으면 보내지 못하고 얼마나 넘는지와 다른 길을 쓴다.", "돈으로 받을지 쉬는 때로 받을지 고른다.", "회사가 부탁한 것이면 안 해도 된다고 쓰고 거절해도 까닭을 묻지 않는다.", "밤 늦게까지면 다음 날 언제부터 일하는지 쓴다."],
      specs: [{ value: "먼저", label: "묻고 정하기" }, { value: "안 해도 됨", label: "거절할 때" }],
      a11y: ["막대는 \"52시간 가운데 44시간\"으로 읽는다.", "넘은 까닭은 시간 칸의 설명으로 잇는다."],
      prompt: "더 일하기 부탁(Overtime request): 날과 때, 할 일, 이번 주 일한 시간과 남은 시간, 돈이나 쉬는 때로, 부탁하기, 본인이 정함. 상태는 default, invalid, near-limit, over-limit, asked, approved, declined, needs-rest, failed, offline. 먼저 묻는다.",
      source: 'mobile/OvertimeRequest.tsx',
      Demo: OvertimeRequestDemo,
    },
    {
      id: "week-hours",
      name: "한 주 일한 시간",
      english: "Week hours",
      description: "쉬어야 할 때를 놓치지 않는다.",
      behavior: ["정한 시간과 더 일한 시간을 가른다.", "이번 주에 앞으로 정해진 근무까지 더하면 얼마인지 쓴다.", "넘을 것 같으면 어느 날이 문제인지 쓴다.", "기록이 빠진 날은 0으로 치지 않고 모른다고 쓴다.", "많이 일한 것을 칭찬하거나 사람끼리 견주지 않는다.", "한 주가 언제 시작하는지 쓴다."],
      specs: [{ value: "둘로", label: "정한 시간과 더 일한 시간" }, { value: "앞으로도", label: "정해진 근무까지" }],
      a11y: ["막대와 같은 수를 표로 준다.", "날마다 \"화요일 9시간, 더 일한 1시간\"으로 읽는다."],
      prompt: "한 주 일한 시간(Week hours): 모두 일한 시간, 정한 시간과 더 일한 시간, 남은 시간, 날마다 막대, 쉰 때, 빠진 기록. 상태는 default, near-limit, over-limit, missing-record, short-rest, holiday-week, loading, offline, error. 앞으로 정해진 근무도 더한다.",
      source: 'mobile/WeekHours.tsx',
      Demo: WeekHoursDemo,
    },
    {
      id: "leave-balance",
      name: "남은 휴가",
      english: "Leave balance",
      description: "쉴 날을 버리지 않는다.",
      behavior: ["쓸 수 있는 날을 크게 쓰고 받은 날에서 쓴 날과 잡아 둔 날을 뺀 셈을 보인다.", "곧 없어지는 날은 며칠이 언제까지인지 쓴다.", "반나절은 0.5일로 쓴다.", "못 쓴 날이 돈이 되는지는 회사가 넘긴 말만 쓴다.", "남은 날이 적다고 덜 쉬라고 하지 않는다.", "다음에 생기는 날을 쓴다."],
      specs: [{ value: "셈까지", label: "받은 날 − 쓴 날 − 잡아 둔 날" }, { value: "미리", label: "없어지는 날" }],
      a11y: ["\"15일 가운데 6.5일 남음\"으로 읽는다.", "셈은 목록으로 준다."],
      prompt: "남은 휴가(Leave balance): 남은 날, 받은 날·쓴 날·잡아 둔 날, 없어지는 날, 어떻게 생겼는지, 휴가 내기, 못 쓰면. 상태는 default, expiring, pending, new-joiner, negative, empty, loading, offline, error. 없어지는 날을 미리 쓴다.",
      source: 'mobile/LeaveBalance.tsx',
      Demo: LeaveBalanceDemo,
    },
    {
      id: "flexible-hours",
      name: "일하는 때 정하기",
      english: "Flexible hours",
      description: "아이를 데려다주고도 제때 일한다.",
      behavior: ["모두 있어야 하는 때를 먼저 보이고 벗어나면 어느 요일인지 쓴다.", "쉬는 때를 뺀 한 주 합계와 정한 시간의 차이를 쓴다.", "하루를 정하고 다른 날에 같게 할 수 있다.", "왜 바꾸는지 묻지 않는다.", "언제부터 바뀌는지와 그때까지는 지금 시간이라고 쓴다."],
      specs: [{ value: "먼저 보임", label: "모두 있는 때" }, { value: "같게 하기", label: "다른 요일" }],
      a11y: ["요일마다 묶음 이름이 있다.", "끌지 않고 때를 골라 바꾼다.", "합계는 멈춘 뒤 읽는다."],
      prompt: "일하는 때 정하기(Flexible hours): 요일마다 시작과 끝, 모두 있는 때, 쉬는 때, 한 주 합계, 모자람과 넘침, 언제부터, 같게 하기, 보내기. 상태는 default, core-missed, short-week, long-day, changed, asked, approved, failed, offline. 모두 있는 때를 먼저 보인다.",
      source: 'mobile/FlexibleHours.tsx',
      Demo: FlexibleHoursDemo,
    },
    {
      id: "work-away",
      name: "밖에서 일하기",
      english: "Work away",
      description: "어디 있는지 서로 찾지 않는다.",
      behavior: ["집·다른 사무실·밖 가운데 고르고 집 주소를 묻지 않는다.", "그날 꼭 와야 하는 일이 있으면 무엇인지 쓴다.", "다른 나라에서 일하려면 따로 허락이 필요하다고 쓴다.", "닿는 길 하나만 정한다.", "화면을 찍거나 마우스를 세는 일을 하지 않는다고 쓴다.", "급한 일이 생기면 그날 바꿀 수 있다."],
      specs: [{ value: "곳만", label: "집 주소는 묻지 않음" }, { value: "하나", label: "닿는 길" }],
      a11y: ["곳은 라디오 묶음이다.", "겹치는 일은 날 칸의 설명으로 잇는다."],
      prompt: "밖에서 일하기(Work away): 날과 곳, 닿는 길, 회사에 꼭 와야 하는 일, 이번 달 남은 날, 갖고 갈 것, 보내기, 오늘 바꾸기. 상태는 default, on-site-day, no-days-left, abroad, asked, approved, changed-today, failed, offline. 닿는 길을 하나 정한다.",
      source: 'mobile/WorkAway.tsx',
      Demo: WorkAwayDemo,
    },
    {
      id: "attendance-close",
      name: "한 달 근태 맞추기",
      english: "Attendance close",
      description: "급여에 틀린 시간이 넘어가지 않는다.",
      behavior: ["맞는 날은 수만 쓰고 살필 날만 보인다.", "관리자가 때를 짐작해 채우지 못하고 본인에게 묻는다.", "그대로 두려면 까닭을 남긴다.", "휴가의 까닭은 쉼이라고만 쓴다.", "답이 없는 것이 있으면 닫지 못하고 누구에게 다시 물을지 쓴다.", "닫은 뒤 고친 것은 다음 달에 더한다."],
      specs: [{ value: "살필 날만", label: "보임" }, { value: "본인에게", label: "묻고 채움" }],
      a11y: ["줄마다 버튼 이름에 사람과 날을 넣는다.", "남은 수를 알린다."],
      prompt: "한 달 근태 맞추기(Attendance close): 남은 수, 사람과 날과 무엇이 빠졌는지, 본인에게 묻기, 그대로 두기와 까닭, 닫기, 닫는 날. 상태는 default, to-check, asked, answered, kept, all-clear, closed, loading, failed, offline. 본인에게 묻는다.",
      source: 'mobile/AttendanceClose.tsx',
      Demo: AttendanceCloseDemo,
    },
    {
      id: "long-leave",
      name: "길게 쉬기",
      english: "Long leave",
      description: "쉬는 동안 돈과 자리를 걱정하지 않는다.",
      behavior: ["시작과 끝을 고르면 며칠인지와 돌아오는 날을 쓴다.", "돈은 누가 얼마를 주는지 가르고, 모르면 물어볼 곳을 쓴다.", "나눠 쓰면 때마다 줄로 보인다.", "쉬는 동안 연락을 받을지 본인이 고르고 처음은 안 받기이다.", "병 이름을 묻지 않는다.", "돌아오는 날 전에 할 일을 미리 보인다.", "눈치 주는 말을 쓰지 않는다."],
      specs: [{ value: "안 받기", label: "쉬는 동안 연락" }, { value: "누가 주는지", label: "받는 돈" }],
      a11y: ["때마다 묶음 이름이 있다.", "날 수는 멈춘 뒤 읽는다."],
      prompt: "길게 쉬기(Long leave): 종류, 시작과 끝, 나눠 쓰기, 받는 돈과 주는 곳, 넘길 일, 쉬는 동안 연락, 돌아오는 날. 상태는 default, invalid, split, too-soon, asked, approved, on-leave, coming-back, failed, offline. 처음은 연락 안 받기로 둔다.",
      source: 'mobile/LongLeave.tsx',
      Demo: LongLeaveDemo,
    },
  ],
} satisfies KitGroup;
