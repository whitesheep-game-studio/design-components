import type { KitGroup } from '../types';
import { Demo as MeetingAgendaDemo } from './MeetingAgenda';
import { Demo as MeetingNotesDemo } from './MeetingNotes';
import { Demo as DecisionLogDemo } from './DecisionLog';
import { Demo as RiskRegisterDemo } from './RiskRegister';
import { Demo as GoalTrackerDemo } from './GoalTracker';
import { Demo as WorkloadViewDemo } from './WorkloadView';
import { Demo as TaskDependencyDemo } from './TaskDependency';
import { Demo as StatusUpdateDemo } from './StatusUpdate';

// 회의·프로젝트: WSDS 1.29.0 명세 예제.
export default {
  platform: 'mobile',
  group: '회의·프로젝트',
  order: 95,
  items: [
    {
      id: "meeting-agenda",
      name: "회의 차례",
      english: "Meeting agenda",
      description: "정한 때에 끝나고 정할 것을 정한다.",
      behavior: ["차례마다 이야기인지 정하기인지 알리기인지 쓴다.", "시간이 넘으면 소리를 내지 않고 몇 분 넘었는지 글로 쓴다.", "5분을 더 쓰면 끝나는 때가 어떻게 바뀌는지 먼저 보인다.", "나중에 말하기로 한 것은 회의록으로 넘어간다.", "시간이 다 돼도 저절로 다음으로 넘기지 않는다."],
      specs: [{ value: "지금 차례", label: "가장 크게" }, { value: "5분 더", label: "끝나는 때를 함께" }],
      a11y: ["남은 때는 1분마다가 아니라 넘을 때만 읽는다.", "지금 차례를 글로도 쓴다.", "다음으로 넘기면 새 차례의 제목으로 초점을 옮긴다."],
      prompt: "회의 차례(Meeting agenda): 끝나는 때, 지금 이야기와 남은 분, 차례마다 맡은 사람·분·바라는 끝, 다음으로, 5분 더, 나중에 말하기. 상태는 default, not-started, running, item-over, meeting-over, extended, parked, finished, loading, offline. 정할 것인지 알릴 것인지 쓴다.",
      source: 'mobile/MeetingAgenda.tsx',
      Demo: MeetingAgendaDemo,
    },
    {
      id: "meeting-notes",
      name: "회의록",
      english: "Meeting notes",
      description: "회의가 끝난 뒤 누가 무엇을 할지 안다.",
      behavior: ["정한 것, 할 일, 못 정한 것을 가른다.", "맡은 사람이나 날이 빈 할 일은 \"아직\"이라고 쓰고 나누기 전에 묻는다.", "AI가 받아 적은 것이면 그렇게 쓰고 사람이 본 뒤에 나눈다.", "나눈 뒤 고치면 무엇을 고쳤는지 함께 보낸다.", "말한 사람의 말을 그대로 옮긴 것처럼 꾸미지 않는다."],
      specs: [{ value: "셋으로", label: "정함·할 일·아직" }, { value: "빈 칸은", label: "나누기 전에 물음" }],
      a11y: ["할 일마다 맡은 사람과 날을 이름에 넣는다.", "빈 첫 칸으로 초점을 옮긴다."],
      prompt: "회의록(Meeting notes): 정한 것, 할 일과 맡은 사람과 날, 아직 못 정한 것, 함께한 사람, 고치기, 나누기. 상태는 default, no-owner, no-date, sharing, shared, corrected, empty, failed, offline. 할 일에 사람과 날을 둔다.",
      source: 'mobile/MeetingNotes.tsx',
      Demo: MeetingNotesDemo,
    },
    {
      id: "decision-log",
      name: "정한 일 기록",
      english: "Decision log",
      description: "같은 이야기를 다시 하지 않는다.",
      behavior: ["정한 것을 한 줄로 쓰고 까닭을 꼭 함께 쓴다.", "바꾸면 지우지 않고 새로 정한 것이 옛것을 가리킨다.", "버린 길과 그 까닭도 남긴다.", "다시 볼 날이 되면 알린다.", "정한 사람을 탓하는 말을 두지 않는다."],
      specs: [{ value: "까닭", label: "꼭 함께" }, { value: "바뀌면", label: "지우지 않고 이음" }],
      a11y: ["바뀐 것은 줄을 긋는 데 그치지 않고 \"바뀜\"이라고 읽는다.", "찾은 수를 알린다."],
      prompt: "정한 일 기록(Decision log): 정한 것 한 줄, 까닭, 견준 다른 길, 정한 사람과 날, 다시 볼 날, 바뀜 표시, 찾기. 상태는 default, filtered, no-match, adding, invalid, replaced, review-due, empty, loading, failed, offline. 까닭을 함께 쓴다.",
      source: 'mobile/DecisionLog.tsx',
      Demo: DecisionLogDemo,
    },
    {
      id: "risk-register",
      name: "걱정거리 살피기",
      english: "Risk register",
      description: "일이 터지기 전에 손을 쓴다.",
      behavior: ["생길 만한지와 얼마나 큰지를 낮음·보통·높음으로 고르고, 둘 다 높은 것을 위에 둔다.", "셈한 점수를 소수로 보이지 않는다.", "맡은 사람과 미리 할 일이 없으면 위로 올린다.", "일어나면 할 일로 바꾼다.", "오래 안 본 것은 다시 볼 때라고 쓴다."],
      specs: [{ value: "두 물음", label: "생길까, 클까" }, { value: "맡은 사람", label: "없으면 위로" }],
      a11y: ["높고 낮음을 색과 글로 함께 쓴다.", "고른 뒤 차례가 바뀌면 어디로 갔는지 알린다."],
      prompt: "걱정거리 살피기(Risk register): 걱정거리, 생길 만한가, 생기면 얼마나 큰가, 맡은 사람, 미리 할 일, 다시 볼 날, 일어났어요, 끝났어요. 상태는 default, no-owner, review-due, happened, closed, adding, invalid, empty, loading, failed, offline. 미리 할 일을 쓴다.",
      source: 'mobile/RiskRegister.tsx',
      Demo: RiskRegisterDemo,
    },
    {
      id: "goal-tracker",
      name: "목표와 결과",
      english: "Goal tracker",
      description: "바쁜 일이 아니라 바라는 결과를 본다.",
      behavior: ["처음 수와 지금 수와 바라는 수를 함께 쓴다.", "줄이는 목표도 바르게 셈한다.", "될 것 같은지는 사람이 고르고 까닭을 한 줄 쓴다.", "오래 안 잰 수는 언제 것인지 쓴다.", "넘어도 100%보다 크게 그리지 않고 수로 쓴다.", "사람을 견주거나 줄 세우지 않는다."],
      specs: [{ value: "세 수", label: "처음·지금·바람" }, { value: "까닭", label: "한 줄 함께" }],
      a11y: ["막대는 숨기고 \"처음 40, 지금 52, 바라는 60\"으로 읽는다.", "될 것 같은지는 글로 쓴다."],
      prompt: "목표와 결과(Goal tracker): 목표, 결과마다 처음·지금·바라는 수, 잰 날, 될 것 같은지, 까닭, 새로 재기. 상태는 default, on-track, at-risk, off-track, stale, updating, invalid, reached, loading, failed, offline. 잰 날을 쓴다.",
      source: 'mobile/GoalTracker.tsx',
      Demo: GoalTrackerDemo,
    },
    {
      id: "workload-view",
      name: "맡은 일의 양",
      english: "Workload view",
      description: "한 사람에게 일이 몰리지 않는다.",
      behavior: ["쓸 수 있는 시간에서 쉬는 날과 회의를 뺀다.", "넘친 것은 몇 시간인지 쓴다.", "일을 옮기면 두 사람이 어떻게 바뀌는지 먼저 보이고 받을 사람에게 묻는다.", "얼마 걸릴지 안 적은 일은 0시간으로 세지 않고 따로 쓴다.", "적게 맡은 사람을 게으르다고 읽히게 쓰지 않는다.", "쉬는 까닭을 보이지 않는다."],
      specs: [{ value: "쉬는 날", label: "빼고 셈함" }, { value: "옮기기 전", label: "두 사람의 뒤" }],
      a11y: ["막대 곁에 \"40시간 가운데 46시간, 6시간 넘침\"을 쓴다.", "끌지 않고도 옮길 수 있다."],
      prompt: "맡은 일의 양(Workload view): 사람마다 쓸 수 있는 시간과 맡은 시간, 쉬는 날, 넘친 시간, 옮길 일, 받을 사람, 되돌리기. 상태는 default, over, light, away, moving, asked, undone, no-estimate, loading, failed, offline. 옮긴 뒤를 먼저 보인다.",
      source: 'mobile/WorkloadView.tsx',
      Demo: WorkloadViewDemo,
    },
    {
      id: "task-dependency",
      name: "기다리는 일",
      english: "Task dependency",
      description: "막힌 까닭과 물어볼 사람을 바로 안다.",
      behavior: ["할 수 있는지를 먼저 쓴다.", "막혔으면 무엇 때문인지와 누구에게 물어볼지 쓴다.", "앞일이 늦으면 이 일이 며칠 밀리는지 셈한다.", "서로 기다리게 이으면 잇지 못하게 하고 어디서 도는지 쓴다.", "끊은 것은 되돌릴 수 있다."],
      specs: [{ value: "먼저", label: "할 수 있는지" }, { value: "서로 기다림", label: "잇지 못하게" }],
      a11y: ["선과 화살표만 두지 않고 \"앞서 끝나야 할 일\" 목록으로도 준다."],
      prompt: "기다리는 일(Task dependency): 지금 할 일, 앞서 끝나야 할 일과 맡은 사람과 날, 이 일을 기다리는 일, 늦으면 밀리는 날, 물어보기, 잇기, 끊기. 상태는 default, ready, blocked, late-before, linking, circular, unlinked, loading, failed, offline. 누구에게 물어볼지 쓴다.",
      source: 'mobile/TaskDependency.tsx',
      Demo: TaskDependencyDemo,
    },
    {
      id: "status-update",
      name: "이번 주 소식",
      english: "Status update",
      description: "물어보지 않아도 서로 안다.",
      behavior: ["잘 가요·걱정돼요·막혔어요를 사람이 고른다.", "걱정되거나 막히면 무엇이 필요한지 꼭 쓰게 한다.", "끝낸 일은 일 목록에서 가져오되 뺄 수 있다.", "지난주에 하기로 한 것이 어떻게 됐는지 함께 보인다.", "누가 받는지 보내기 전에 쓴다."],
      specs: [{ value: "셋 가운데", label: "하나 고름" }, { value: "막히면", label: "필요한 것을 꼭" }],
      a11y: ["고르기는 라디오 묶음이다.", "빠진 첫 칸으로 초점을 옮긴다."],
      prompt: "이번 주 소식(Status update): 되어 가는지 셋 가운데 하나, 한 줄, 끝낸 것, 다음 할 것, 도와줄 것, 받을 사람, 보내기. 상태는 default, choosing, invalid, at-risk, off-track, sent, edited, late, empty, failed, offline. 도와줄 것을 쓴다.",
      source: 'mobile/StatusUpdate.tsx',
      Demo: StatusUpdateDemo,
    },
  ],
} satisfies KitGroup;
