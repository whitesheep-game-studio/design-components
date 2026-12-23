import type { KitGroup } from '../types';
import { Demo as MockExamDemo } from './MockExam';
import { Demo as AnswerSheetDemo } from './AnswerSheet';
import { Demo as ScoreReportDemo } from './ScoreReport';
import { Demo as MistakeNoteDemo } from './MistakeNote';
import { Demo as ReviewScheduleDemo } from './ReviewSchedule';
import { Demo as StudyPlanDemo } from './StudyPlan';
import { Demo as ExamScheduleDemo } from './ExamSchedule';
import { Demo as WorkedSolutionDemo } from './WorkedSolution';

// WSDS 1.10.0 명세 예제.
export default {
  platform: 'mobile',
  group: '시험 · 자격증 학습',
  order: 37,
  items: [
    {
      id: "mock-exam",
      name: "모의고사",
      english: "Mock exam",
      description: "진짜 시험과 같은 순서와 시간으로 풀고 스스로 끝낸다.",
      behavior: ["시작 앞에 문제 수·시간·쉬는 시간·멈출 수 있는지를 쓴다.", "답은 고를 때마다 기기에 저장하고 앱이 꺼져도 이어 간다.", "푸는 동안 맞고 틀림을 알리지 않는다.", "남은 시간은 숨길 수 있고 5분 남으면 한 번 알린다.", "끝내기 앞에 안 푼 문제와 표시한 문제 수를 쓴다."],
      specs: [{ value: "고를 때마다", label: "답 저장" }, { value: "5분·1분", label: "시간 알림" }],
      a11y: ["보기는 radiogroup이고 숫자 키로도 고른다.", "남은 시간은 초마다 읽지 않고 10분·5분·1분에만 알린다.", "문제가 바뀌면 번호 제목으로 초점이 간다.", "시간 늘리기는 시작 앞에 고른다."],
      prompt: "모의고사(Mock exam): 시험과 과목 이름, 남은 시간과 숨기기, 문제 번호, 문제와 보기, 앞·뒤 문제, 표시해 두기, 저장됨 표시, 끝내기 확인. 상태는 ready, running, five-minutes-left, paused, offline, submitting, time-up, submitted. 답을 고를 때마다 저장한다.",
      source: 'mobile/MockExam.tsx',
      Demo: MockExamDemo,
    },
    {
      id: "answer-sheet",
      name: "답안 표",
      english: "Answer sheet",
      description: "어떤 문제를 비웠고 다시 볼지 한눈에 보고 옮겨 간다.",
      behavior: ["번호를 누르면 그 문제로 간다.", "답한 칸은 고른 보기를 함께 쓰고, 표시한 칸은 깃발 모양을 붙인다.", "개수를 누르면 그 상태만 남는다.", "답안지에 바로 표시하기는 문제마다 보기 줄을 보인다.", "채점 뒤에는 맞음·틀림 모양을 바꾸고 고른 답과 맞은 답을 함께 준다."],
      specs: [{ value: "60px", label: "번호 칸" }, { value: "글자와 모양", label: "상태 구분" }],
      a11y: ["과목마다 제목이 있는 목록이다.", "칸 이름은 \"12번, 3번 고름, 표시함\"처럼 상태를 모두 말한다.", "지금 문제는 aria-current다.", "화살표 키로 칸을 옮긴다."],
      prompt: "답안 표(Answer sheet): 과목 묶음, 번호 칸(답함·비움·표시함·지금), 상태 개수, 비운 문제만 보기, 설명. 상태는 unanswered, answered, flagged, current, correct, wrong, disabled. 비운 문제 수를 늘 보인다.",
      source: 'mobile/AnswerSheet.tsx',
      Demo: AnswerSheetDemo,
    },
    {
      id: "score-report",
      name: "성적표",
      english: "Score report",
      description: "시험 결과가 기준을 넘었는지, 어디를 더 공부할지 보인다.",
      behavior: ["합격·불합격과 까닭을 첫 줄에 쓴다.", "총점이 넘어도 과락이 있으면 그 과목을 먼저 쓴다.", "과목마다 과락 선을 막대 위에 긋는다.", "앞 시험과의 차이는 점수로 쓴다.", "다음 할 일은 약한 단원 하나를 여는 버튼이다."],
      specs: [{ value: "첫 줄", label: "결과와 까닭" }, { value: "40점", label: "과락 예시" }],
      a11y: ["첫 줄이 제목이고 결과를 색 말고 말로 쓴다.", "과목 점수는 \"재무회계 55점, 과락 40점 넘음\"으로 읽는다.", "막대는 장식이고 값은 글자다."],
      prompt: "성적표(Score report): 결과 한 줄, 총점과 합격 기준, 과목마다 점수와 과락 선, 앞 시험과 견주기, 약한 단원, 걸린 시간, 다음 할 일. 상태는 pass, fail, subject-fail, ungraded, first-attempt. 까닭과 다음 할 일을 함께 준다.",
      source: 'mobile/ScoreReport.tsx',
      Demo: ScoreReportDemo,
    },
    {
      id: "mistake-note",
      name: "오답 노트",
      english: "Mistake note",
      description: "왜 틀렸는지 적어 두고 맞힐 때까지 다시 푼다.",
      behavior: ["틀린 문제는 저절로 모이고 까닭은 나중에 골라도 된다.", "까닭은 \"몰랐다\", \"헷갈렸다\", \"잘못 읽었다\", \"계산 실수\"로 짧게 둔다.", "다시 풀 때는 앞에 고른 답과 맞은 답을 가린다.", "한 번 맞혀도 바로 빼지 않고 며칠 뒤 다시 낸다.", "다 알게 됨은 사용자가 누르고 되돌릴 수 있다."],
      specs: [{ value: "4가지", label: "틀린 까닭" }, { value: "가림", label: "다시 풀 때 답" }],
      a11y: ["카드는 제목이 있는 article이다.", "고른 답과 맞은 답은 색 말고 말로 나눈다.", "까닭은 고르기 묶음이다.", "가린 답은 읽히지 않는다."],
      prompt: "오답 노트(Mistake note): 문제, 내가 고른 답과 맞은 답, 틀린 까닭 고르기, 내 메모, 다시 풀기, 틀린 횟수와 날짜, 다 알게 됨. 상태는 new, reason-set, retrying, solved-once, mastered, archived. 다시 풀 때 답을 가린다.",
      source: 'mobile/MistakeNote.tsx',
      Demo: MistakeNoteDemo,
    },
    {
      id: "review-schedule",
      name: "복습 주기",
      english: "Review schedule",
      description: "잊기 전에 다시 보도록 날짜를 나누고 오늘 할 양을 알린다.",
      behavior: ["떠올린 정도 버튼마다 다음에 볼 날을 미리 쓴다.", "시험 날짜가 있으면 그 앞에 끝나게 간격을 줄인다.", "밀린 것이 많으면 한꺼번에 내지 않고 며칠로 나누자고 권한다.", "오늘 몫을 다 하면 더 하라고 재촉하지 않는다.", "간격은 기기 날짜로 세고, 날짜를 바꿔도 기록은 지우지 않는다."],
      specs: [{ value: "날짜", label: "버튼마다" }, { value: "4일", label: "밀린 것 나누기" }],
      a11y: ["오늘 할 양을 제목으로 읽는다.", "정도 버튼은 \"어려웠어요, 내일 다시\"처럼 날짜까지 말한다.", "날마다의 막대는 \"목요일 12개\"로 읽는다.", "다음 것으로 바뀌면 남은 개수를 알린다."],
      prompt: "복습 주기(Review schedule): 오늘 볼 것 수와 걸리는 시간, 다음 날들의 양, 떠올린 정도 고르기와 다음 날짜, 밀린 것 나누기, 하루 한도. 상태는 due, done-today, overdue, new, empty, limit-reached. 버튼에 다음 날짜를 쓴다.",
      source: 'mobile/ReviewSchedule.tsx',
      Demo: ReviewScheduleDemo,
    },
    {
      id: "study-plan",
      name: "공부 계획",
      english: "Study plan",
      description: "남은 날과 남은 양으로 하루 몫을 정하고, 못 지켜도 이어 가게 한다.",
      behavior: ["시험 날짜와 쉬는 요일을 고르면 하루 몫이 바로 바뀐다.", "밀리면 탓하지 않고 다시 나눈 하루 몫을 앞뒤로 보이고 물어본 뒤 바꾼다.", "날짜 안에 다 못 하면 그렇다고 쓰고 뺄 단원을 고르게 한다.", "다시 짜도 끝낸 것은 그대로 둔다.", "하루 몫에는 걸리는 시간을 함께 쓴다."],
      specs: [{ value: "앞뒤", label: "다시 짠 하루 몫" }, { value: "쉬는 요일", label: "직접 고르기" }],
      a11y: ["남은 날은 날짜와 함께 읽는다.", "단원은 순서 목록이고 오늘 단원은 aria-current=\"date\"다.", "체크 이름에 할 일을 넣는다.", "다시 짠 결과를 한 번 알린다."],
      prompt: "공부 계획(Study plan): 시험까지 남은 날, 단원 줄과 진행, 오늘 할 일, 쉬는 날, 하루 몫, 밀림과 다시 짜기. 상태는 on-track, behind, ahead, rest-day, replanned, finished, no-exam-date. 밀리면 다시 나눈 양을 보인다.",
      source: 'mobile/StudyPlan.tsx',
      Demo: StudyPlanDemo,
    },
    {
      id: "exam-schedule",
      name: "시험 일정",
      english: "Exam schedule",
      description: "시험 한 회의 접수·시험·발표 날짜를 보이고 지금 할 일을 알린다.",
      behavior: ["지금 할 일을 맨 앞에 쓴다(\"접수가 3일 뒤에 끝나요\"). 끝나는 때는 날짜와 시각까지 쓴다.", "정해지지 않은 날짜는 \"아직 안 나왔어요\"로 두고 지어내지 않는다.", "날짜를 확인한 날과 공식 안내를 늘 함께 둔다.", "접수는 공식 사이트에서 하고 앱이 대신 접수했다고 쓰지 않는다.", "알림은 며칠 앞에 받을지 고른다."],
      specs: [{ value: "확인한 날", label: "늘 보임" }, { value: "빈칸", label: "안 나온 날짜" }],
      a11y: ["단계는 순서 목록이고 지금 단계는 aria-current=\"step\"이다.", "날짜에 요일을 넣어 읽는다.", "알림 버튼에 시험 이름과 눌림 상태가 있다.", "지난 단계는 색 말고 \"지났어요\"로 쓴다."],
      prompt: "시험 일정(Exam schedule): 시험 이름과 회차, 지금 단계와 남은 날, 접수·시험·발표 날짜, 알림 받기, 공식 안내로 가기, 확인한 날짜. 상태는 before-apply, apply-open, apply-closing, applied, exam-day, waiting-result, announced, date-unconfirmed. 확인한 날짜와 공식 안내를 둔다.",
      source: 'mobile/ExamSchedule.tsx',
      Demo: ExamScheduleDemo,
    },
    {
      id: "worked-solution",
      name: "단계별 풀이",
      english: "Worked solution",
      description: "답을 바로 보지 않고 막힌 곳까지만 도움을 받는다.",
      behavior: ["처음에는 힌트만 연다.", "단계를 열면 그 단계만 더 보이고 앞 단계는 남는다.", "단계마다 왜 그렇게 하는지를 쓴다.", "모두 보기는 늘 둔다.", "식이 길면 옆으로 밀지 않고 줄을 바꾼다."],
      specs: [{ value: "1단계씩", label: "열기" }, { value: "까닭", label: "단계마다" }],
      a11y: ["단계는 순서 목록이고 새로 연 단계로 초점이 간다.", "식은 읽는 말을 함께 준다.", "버튼은 \"3단계 가운데 2단계 보기\"처럼 어디까지인지 말한다.", "답은 열기 전에 읽히지 않는다."],
      prompt: "단계별 풀이(Worked solution): 문제, 힌트, 단계(할 일·계산·까닭), 다음 단계 보기, 답, 쓴 공식이나 규정, 이해됐는지 고르기. 상태는 hidden, hint, partial, full, understood, still-unclear. 단계마다 까닭을 쓴다.",
      source: 'mobile/WorkedSolution.tsx',
      Demo: WorkedSolutionDemo,
    },
  ],
} satisfies KitGroup;
