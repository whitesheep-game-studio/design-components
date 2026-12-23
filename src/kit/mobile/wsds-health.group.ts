import type { KitGroup } from '../types';
import { Demo as ActivitySummaryDemo } from './ActivitySummary';
import { Demo as WorkoutLogDemo } from './WorkoutLog';
import { Demo as IntervalTimerDemo } from './IntervalTimer';
import { Demo as VitalsChartDemo } from './VitalsChart';
import { Demo as MedicationScheduleDemo } from './MedicationSchedule';
import { Demo as MealLogDemo } from './MealLog';
import { Demo as SleepReportDemo } from './SleepReport';
import { Demo as MoodJournalDemo } from './MoodJournal';

// WSDS 1.11.0 명세 예제.
export default {
  platform: 'mobile',
  group: '건강·운동',
  order: 41,
  items: [
    {
      id: "activity-summary",
      name: "오늘 활동",
      english: "Activity summary",
      description: "오늘 한 만큼을 알고 무리 없이 다음 할 일을 정한다.",
      behavior: ["값마다 단위와 남은 만큼을 글로 쓴다.", "기록이 없는 것과 0을 구분한다.", "어느 기기에서 언제 온 값인지 쓴다.", "쉬는 날을 정하면 이어 온 날이 끊기지 않는다.", "목표를 못 채웠다고 탓하지 않는다."],
      specs: [{ value: "남은 만큼", label: "글로" }, { value: "기록 없음", label: "0과 다름" }],
      a11y: ["값은 \"걸음 6,200보, 목표까지 1,800보\"로 읽는다.", "원이나 막대는 그림이고 글이 이름이다.", "목표를 채우면 한 번 알린다."],
      prompt: "오늘 활동(Activity summary): 걸음·움직인 시간·일어선 횟수, 목표와 남은 만큼, 지난 7일, 어디서 온 값인지와 때, 목표 고치기, 쉬는 날. 상태는 no-data, in-progress, reached, rest-day, stale, no-permission. 남은 만큼을 글로 쓴다.",
      source: 'mobile/ActivitySummary.tsx',
      Demo: ActivitySummaryDemo,
    },
    {
      id: "workout-log",
      name: "운동 기록",
      english: "Workout log",
      description: "땀 흘리는 손으로도 무게와 횟수를 빨리 남긴다.",
      behavior: ["지난번 값을 미리 채워 두고 바꾼 것만 고치게 한다.", "세트를 끝내면 쉬는 시간이 저절로 시작하고 건너뛸 수 있다.", "버튼은 크게 두고 숫자는 눌러서 바로 쓸 수도 있다.", "쓰는 대로 저장해 앱이 꺼져도 이어 한다.", "아프면 멈추라는 말은 두되 진단하지 않는다."],
      specs: [{ value: "지난번 값", label: "미리 채움" }, { value: "1분", label: "저절로 쉬기" }],
      a11y: ["칸 이름에 세트 번호와 단위를 넣는다.", "끝남을 누르면 \"2세트 끝, 90초 쉬기\"로 알린다.", "버튼은 끌지 않고 누르기로 된다."],
      prompt: "운동 기록(Workout log): 운동 이름, 지난번 기록, 세트 줄(무게·횟수·끝남), 더하기·빼기, 쉬는 시간, 세트 더하기, 메모, 끝내기. 상태는 planned, active, done-set, resting, skipped, finished, offline-saved. 지난번 값을 채워 둔다.",
      source: 'mobile/WorkoutLog.tsx',
      Demo: WorkoutLogDemo,
    },
    {
      id: "interval-timer",
      name: "간격 타이머",
      english: "Interval timer",
      description: "화면을 안 보고도 지금 무엇을 하고 다음이 무엇인지 안다.",
      behavior: ["움직이기와 쉬기는 색과 함께 큰 글자로 나눈다.", "바뀌기 3초 앞에 소리나 진동으로 알리고 끌 수 있다.", "시작 전에 준비 시간을 준다.", "멈추면 그 자리에서 이어 한다.", "화면이 꺼지거나 다른 앱에 가도 끝나는 시각으로 계산한다."],
      specs: [{ value: "3초", label: "미리 알림" }, { value: "88px", label: "남은 초" }],
      a11y: ["할 일이 바뀔 때만 \"쉬기, 15초\"로 알리고 초마다 읽지 않는다.", "멈춤 버튼은 가장 크고 상태에 따라 이름이 바뀐다.", "소리 말고 글과 진동도 쓴다."],
      prompt: "간격 타이머(Interval timer): 지금 할 일과 남은 시간, 다음 할 일, 바퀴 수, 멈춤·건너뛰기·처음부터, 소리·진동 고르기, 전체 남은 시간. 상태는 ready, counting-in, work, rest, paused, last-round, finished. 다음 할 일을 미리 보인다.",
      source: 'mobile/IntervalTimer.tsx',
      Demo: IntervalTimerDemo,
    },
    {
      id: "vitals-chart",
      name: "건강 수치",
      english: "Vitals chart",
      description: "잰 값과 때를 모아 보고 진료 때 보이게 한다.",
      behavior: ["범위는 사용자나 진료하는 사람이 정한 값이고 누가 정했는지 쓴다.", "앱이 병을 말하지 않는다.", "범위를 벗어나면 다시 재 보고 걱정되면 진료를 받으라고 쓴다.", "잰 때가 비면 선을 잇지 않는다.", "손으로 쓴 값과 기기가 잰 값을 나눈다."],
      specs: [{ value: "누가", label: "범위를 정했나" }, { value: "빈 날", label: "선을 잇지 않음" }],
      a11y: ["그림의 이름에 기간과 마지막 값, 가장 높고 낮은 값을 쓴다.", "같은 값의 표를 둔다.", "벗어난 점은 모양도 다르게 한다."],
      prompt: "건강 수치(Vitals chart): 고른 수치와 단위, 마지막 값과 잰 때, 점과 선, 기준으로 정한 범위와 누가 정했는지, 기간, 값의 표, 새로 적기. 상태는 no-data, one-value, in-range, out-of-range, gap, manual, device. 누가 정한 범위인지 쓴다.",
      source: 'mobile/VitalsChart.tsx',
      Demo: VitalsChartDemo,
    },
    {
      id: "medication-schedule",
      name: "약 먹기",
      english: "Medication schedule",
      description: "먹었는지 헷갈리지 않게 하고 두 번 먹는 일을 막는다.",
      behavior: ["먹었다고 누르면 시각을 남기고 되돌릴 수 있다.", "이미 먹은 약을 다시 누르면 언제 먹었는지 보이고 또 적지 않는다.", "놓친 약은 두 배로 먹지 말고 약의 설명서를 보거나 약사에게 물으라고 쓴다.", "앱이 먹는 양을 바꾸지 않는다.", "알림에는 약 이름을 숨길 수 있다."],
      specs: [{ value: "한 번만", label: "먹음 적기" }, { value: "두 배 금지", label: "놓친 약" }],
      a11y: ["줄은 \"흰 알약 1알, 아침 8시, 아직 안 먹음\"으로 읽는다.", "먹음을 누르면 시각을 알린다.", "상태는 모양과 글자로 나눈다."],
      prompt: "약 먹기(Medication schedule): 때(아침·점심·저녁), 약 이름과 양, 먹는 방법, 먹음·건너뜀과 시각, 놓친 약의 안내, 남은 양, 알림. 상태는 upcoming, due, taken, skipped, missed, running-low, stopped. 언제 먹었는지 남긴다.",
      source: 'mobile/MedicationSchedule.tsx',
      Demo: MedicationScheduleDemo,
    },
    {
      id: "meal-log",
      name: "식사 기록",
      english: "Meal log",
      description: "정확한 숫자보다 꾸준히 적게 돕고 스스로 돌아보게 한다.",
      behavior: ["숫자는 처음에 숨기고 본인이 켜게 한다.", "자주 먹는 것은 한 번에 더한다.", "찾는 음식이 없으면 이름만으로도 적는다.", "음식을 좋고 나쁨으로 나누거나 색으로 벌주지 않는다.", "안 적은 끼니를 굶었다고 세지 않는다."],
      specs: [{ value: "숨김", label: "숫자의 처음 값" }, { value: "이름만", label: "적어도 됨" }],
      a11y: ["끼니는 제목이고 더하면 \"점심에 김밥 더함\"으로 알린다.", "빼기 버튼 이름에 음식을 넣는다.", "물은 더하기 버튼과 지금 양으로 읽는다."],
      prompt: "식사 기록(Meal log): 끼니(아침·점심·저녁·간식), 먹은 것과 양, 자주 먹는 것, 찾기, 물, 느낌, 숫자 보이기 고르기. 상태는 empty, logged, searching, no-result, repeated, numbers-hidden. 이름만으로도 적게 한다.",
      source: 'mobile/MealLog.tsx',
      Demo: MealLogDemo,
    },
    {
      id: "sleep-report",
      name: "수면 기록",
      english: "Sleep report",
      description: "잠든 때와 일어난 때를 보고 스스로 버릇을 고친다.",
      behavior: ["잔 시간을 점수로 바꾸지 않는다.", "띠는 같은 시각 눈금에 두어 잠든 때를 견주게 한다.", "자정을 넘긴 잠은 일어난 날에 적는다고 쓴다.", "기기가 어림한 단계는 어림이라고 쓴다.", "틀리면 고칠 수 있고 고친 값이라고 남긴다."],
      specs: [{ value: "같은 눈금", label: "날마다" }, { value: "점수 없음", label: "시간으로만" }],
      a11y: ["띠마다 \"화요일, 밤 11시 40분부터 아침 6시 50분, 7시간 10분\"으로 읽는다.", "평균은 며칠 치인지 함께 말한다.", "고치기는 시각 칸으로 한다."],
      prompt: "수면 기록(Sleep report): 잔 시간, 잠든 때·일어난 때, 깬 때, 지난 7일의 띠, 평소와 다른 점, 어디서 온 값인지, 고치기. 상태는 no-data, recorded, edited, nap, partial, estimated. 잠든 때와 일어난 때를 함께 보인다.",
      source: 'mobile/SleepReport.tsx',
      Demo: SleepReportDemo,
    },
    {
      id: "mood-journal",
      name: "기분 기록",
      english: "Mood journal",
      description: "스스로를 돌아보고 필요할 때 도움을 찾게 한다.",
      behavior: ["기분만 골라도 저장된다.", "기분을 좋고 나쁜 점수로 세지 않는다.", "누가 볼 수 있는지 늘 보이고 처음에는 나만 본다.", "지난 기록은 언제든 고치고 지운다.", "힘든 기분이 이어지면 조용히 도움 받을 곳을 보이고 닫을 수 있게 한다."],
      specs: [{ value: "나만", label: "처음 값" }, { value: "기분만", label: "골라도 저장" }],
      a11y: ["기분은 라디오 묶음이고 글로 읽는다.", "저장하면 알린다.", "지우기 앞에는 한 번 묻고 되돌리기를 준다.", "도움말은 초점을 빼앗지 않는다."],
      prompt: "기분 기록(Mood journal): 기분 고르기(글과 모양), 있었던 일 고르기, 한마디, 지난 기록, 나만 보기, 지우기, 도움 받을 곳. 상태는 empty, picked, saved, edited, locked, help-shown. 누가 보는지 늘 쓴다.",
      source: 'mobile/MoodJournal.tsx',
      Demo: MoodJournalDemo,
    },
  ],
} satisfies KitGroup;
