import type { KitGroup } from '../types';
import { Demo as RollCallDemo } from './RollCall';
import { Demo as SeatChartDemo } from './SeatChart';
import { Demo as GroupMakerDemo } from './GroupMaker';
import { Demo as HandQueueDemo } from './HandQueue';
import { Demo as LiveQuizDemo } from './LiveQuiz';
import { Demo as HomeworkBoardDemo } from './HomeworkBoard';
import { Demo as GradingRubricDemo } from './GradingRubric';
import { Demo as GradeBookDemo } from './GradeBook';

// 수업·교실: WSDS 1.23.0 명세 예제.
export default {
  platform: 'mobile',
  group: '수업·교실',
  order: 74,
  items: [
    {
      id: "roll-call",
      name: "출석 부르기",
      english: "Roll call",
      description: "한 사람도 빠뜨리지 않고 짧게 끝낸다.",
      behavior: ["모두 왔음으로 채운 뒤 안 온 사람만 바꿀 수 있다.", "안 적은 사람이 있으면 저장 전에 누구인지 보인다.", "안 온 까닭은 \"아직 몰라요\"로 남길 수 있다.", "저장한 뒤에 고치면 누가 언제 고쳤는지 남긴다.", "까닭은 교사에게만 보인다."],
      specs: [{ value: "모두 왔음", label: "한 번에 채우기" }, { value: "남김", label: "고친 기록" }],
      a11y: ["학생마다 묶음이고 이름을 읽는다.", "왔음과 늦음은 글과 그림으로 함께 쓴다.", "저장되면 모인 수를 알린다."],
      prompt: "출석 부르기(Roll call): 모인 수, 학생마다 왔음·늦음·안 옴·일찍 감, 까닭, 안 적은 사람, 저장, 고친 기록. 상태는 default, unmarked, all-here, late, absent, reason-needed, saving, saved, failed, locked, loading, offline. 안 적은 사람을 알린다.",
      source: 'mobile/RollCall.tsx',
      Demo: RollCallDemo,
    },
    {
      id: "seat-chart",
      name: "자리 배치",
      english: "Seat chart",
      description: "이름을 빨리 익히고 알맞게 앉힌다.",
      behavior: ["두 자리를 차례로 누르면 바뀐다.", "끌기만으로 바꾸게 하지 않는다.", "칠판이 어느 쪽인지 늘 쓴다.", "앞자리가 필요한 사람은 섞어도 앞에 남고, 까닭은 교사 화면에만 보인다.", "섞은 뒤 되돌릴 수 있다."],
      specs: [{ value: "두 번 눌러", label: "바꾸기" }, { value: "교사에게만", label: "앞자리 까닭" }],
      a11y: ["자리는 \"둘째 줄 셋째 자리, 김하늘\"로 읽는다.", "화살표로 옮긴다.", "바꾸면 두 사람의 이름을 알린다."],
      prompt: "자리 배치(Seat chart): 칠판 쪽, 자리마다 이름, 빈자리, 둘 바꾸기, 앞자리가 필요한 사람, 섞기와 되돌리기, 뒤집어 보기. 상태는 default, selected, swapped, shuffled, needs-front, empty-seat, saving, failed, loading, offline. 칠판 쪽을 쓴다.",
      source: 'mobile/SeatChart.tsx',
      Demo: SeatChartDemo,
    },
    {
      id: "group-maker",
      name: "모둠 나누기",
      english: "Group maker",
      description: "고르게 나누고 마음 상하지 않는다.",
      behavior: ["나누기 전에 몇 명씩 되는지 쓴다.", "남는 사람은 혼자 두지 않고 다른 모둠에 더한다.", "함께 할 수 없는 조건이면 무엇이 부딪치는지 쓴다.", "조건은 교사에게만 보인다.", "다시 나누기 전의 모둠으로 되돌릴 수 있다."],
      specs: [{ value: "먼저", label: "몇 명씩인지" }, { value: "교사에게만", label: "조건" }],
      a11y: ["모둠마다 이름과 사람 수가 있는 목록이다.", "나눈 뒤 결과 제목으로 초점을 옮긴다.", "옮기기 이름에 사람을 넣는다."],
      prompt: "모둠 나누기(Group maker): 모둠 수나 한 모둠 사람 수, 함께·따로 할 사람, 나누기, 모둠 목록, 한 사람 옮기기, 다시 나누기. 상태는 default, uneven, impossible, made, moved, sharing, shared, failed, offline. 몇 명씩인지 먼저 쓴다.",
      source: 'mobile/GroupMaker.tsx',
      Demo: GroupMakerDemo,
    },
    {
      id: "hand-queue",
      name: "손들기 차례",
      english: "Hand queue",
      description: "먼저 든 사람이 잊히지 않는다.",
      behavior: ["든 차례대로 두고, 아직 말하지 않은 사람을 표시만 한다.", "순서를 바꾸면 바꿨다고 보인다.", "내 차례가 몇째인지 쓴다.", "말을 못 하는 사람을 위해 글로 묻는 길을 둔다.", "손을 내려도 된다고 쓴다."],
      specs: [{ value: "든 차례", label: "순서" }, { value: "글로도", label: "묻는 길" }],
      a11y: ["새 손은 수만 알리고 초점을 뺏지 않는다.", "내 차례가 되면 바로 알린다.", "버튼은 눌림 상태를 알린다."],
      prompt: "손들기 차례(Hand queue): 지금 말하는 사람, 기다리는 차례와 때, 질문·의견·도움, 내 손 들기와 내리기, 다음 부르기. 상태는 no-hands, waiting, my-hand-up, speaking, lowered, called, offline, error. 몇째인지 쓴다.",
      source: 'mobile/HandQueue.tsx',
      Demo: HandQueueDemo,
    },
    {
      id: "live-quiz",
      name: "함께 푸는 퀴즈",
      english: "Live quiz",
      description: "누가 모르는지 말고 무엇을 모르는지 안다.",
      behavior: ["답을 열기 전에는 무엇이 많은지 보이지 않는다.", "빨리 낸 사람에게 점수를 더 주지 않는 것이 처음 값이다.", "틀린 사람의 이름을 모두에게 보이지 않는다.", "끊겨도 낸 답은 남는다.", "많이 틀린 보기에는 왜 헷갈리는지 쓴다."],
      specs: [{ value: "답을 연 뒤", label: "고른 수 보이기" }, { value: "더하지 않음", label: "빠른 점수" }],
      a11y: ["남은 때를 초마다 읽지 않는다.", "답을 열면 맞는 답을 알린다.", "보기는 색과 그림, 글로 나눈다."],
      prompt: "함께 푸는 퀴즈(Live quiz): 문제, 보기, 낸 수, 답 열기, 보기마다 고른 수, 풀이, 다음 문제. 상태는 waiting, open, answered, closed, revealed, reconnecting, late-join, finished, offline. 보기마다 고른 수를 보인다.",
      source: 'mobile/LiveQuiz.tsx',
      Demo: LiveQuizDemo,
    },
    {
      id: "homework-board",
      name: "과제 모아 보기",
      english: "Homework board",
      description: "늦지 않게 내고 돌려받은 말을 읽는다.",
      behavior: ["내는 때가 가까운 차례로 둔다.", "늦어도 낼 수 있는지와 어떻게 되는지 쓴다.", "냈으면 무엇을 언제 냈는지 보인다.", "돌려받은 말은 점수보다 먼저 보인다.", "내기 전에 무엇을 내는지 보이고 낸 뒤에도 내는 때까지 바꿀 수 있다."],
      specs: [{ value: "가까운 차례", label: "내는 때" }, { value: "점수보다 먼저", label: "돌려받은 말" }],
      a11y: ["상태는 글로 쓴다.", "내기 버튼 이름에 과제를 넣는다.", "보낸 뒤 상태를 알린다."],
      prompt: "과제 모아 보기(Homework board): 오늘 할 것, 과제마다 과목·내는 때·상태, 내기, 다시 내기, 돌려받은 말, 늦게 내기. 상태는 default, due-today, late, submitted, returned, redo, sending, failed, blocked, empty, loading, offline, error. 늦으면 어떻게 되는지 쓴다.",
      source: 'mobile/HomeworkBoard.tsx',
      Demo: HomeworkBoardDemo,
    },
    {
      id: "grading-rubric",
      name: "채점 기준표",
      english: "Grading rubric",
      description: "누가 매겨도 같고 왜 그 점수인지 안다.",
      behavior: ["단계마다 점수보다 설명을 먼저 쓴다.", "다 매기기 전에는 합계를 \"아직\"이라고 쓴다.", "돌려주기 전에는 학생에게 안 보인다고 쓴다.", "AI가 먼저 골랐으면 표시하고 사람이 정한다.", "돌려준 뒤 고치면 학생에게 알린다."],
      specs: [{ value: "점수보다 먼저", label: "설명" }, { value: "다 매긴 뒤", label: "합계" }],
      a11y: ["기준마다 라디오 묶음이다.", "단계 이름과 점수, 설명을 함께 읽는다.", "합계가 바뀌면 알린다."],
      prompt: "채점 기준표(Grading rubric): 기준마다 단계와 설명, 고른 단계, 합계, 기준마다 한마디, 안 매긴 것, 돌려주기. 상태는 default, partly-graded, complete, commented, returning, returned, failed, read-only, offline. 설명을 먼저 쓴다.",
      source: 'mobile/GradingRubric.tsx',
      Demo: GradingRubricDemo,
    },
    {
      id: "grade-book",
      name: "성적부",
      english: "Grade book",
      description: "빠진 점수와 도움이 필요한 학생을 찾는다.",
      behavior: ["안 냄과 0점, 면제를 다르게 쓴다.", "평균에 무엇이 들어갔는지 쓴다.", "고친 칸은 저장될 때까지 표시하고 실패하면 쓴 값을 지키며 다시 저장한다.", "줄 세우기와 등수는 처음에 보이지 않는다.", "만점을 넘으면 저장하지 않는다."],
      specs: [{ value: "다르게", label: "안 냄·0점·면제" }, { value: "처음엔 안 보임", label: "등수" }],
      a11y: ["줄과 칸 제목이 있는 표다.", "화살표로 칸을 옮기고 Enter로 고친다.", "좁은 화면은 학생마다 목록이다."],
      prompt: "성적부(Grade book): 학생 줄과 과제 칸, 점수·안 냄·면제, 평균과 셈법, 안 매긴 것만 보기, 칸 고치기. 상태는 default, editing, invalid, missing, excused, saving, failed, conflict, filtered, loading, empty, offline. 0점과 안 냄을 나눈다.",
      source: 'mobile/GradeBook.tsx',
      Demo: GradeBookDemo,
    },
  ],
} satisfies KitGroup;
