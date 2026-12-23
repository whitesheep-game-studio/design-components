import type { KitGroup } from '../types';
import { Demo as TicketQueueDemo } from './TicketQueue';
import { Demo as TicketDetailDemo } from './TicketDetail';
import { Demo as SlaTimerDemo } from './SlaTimer';
import { Demo as CannedRepliesDemo } from './CannedReplies';
import { Demo as HelpCenterDemo } from './HelpCenter';
import { Demo as ContactFormDemo } from './ContactForm';
import { Demo as SatisfactionSurveyDemo } from './SatisfactionSurvey';
import { Demo as AgentStatusDemo } from './AgentStatus';

// WSDS 1.11.0 명세 예제.
export default {
  platform: 'mobile',
  group: '고객 상담',
  order: 40,
  items: [
    {
      id: "ticket-queue",
      name: "문의함",
      english: "Ticket queue",
      description: "무엇을 먼저 봐야 하는지 까닭과 함께 안다.",
      behavior: ["기한이 가까운 것이 위에 오고 왜 위에 있는지 줄에 쓴다.", "맡으면 다른 사람 화면에서 바로 빠진다.", "다른 사람이 보고 있으면 이름을 보인다.", "새 문의는 읽던 줄을 밀지 않고 위에 개수로 알린다.", "여러 개를 고르면 할 수 있는 일만 보인다."],
      specs: [{ value: "늦은 것", label: "맨 위" }, { value: "개수로", label: "새 문의" }],
      a11y: ["줄은 제목이 있는 버튼이고 상태와 남은 시간을 설명으로 읽는다.", "새 문의 수는 조용히 알린다.", "맡으면 다음 줄로 초점이 간다."],
      prompt: "문의함(Ticket queue): 보기(내 것·아무도 안 맡음·모두), 문의 줄(제목·손님·온 길·기다린 시간·답할 때까지 남은 시간), 정렬 까닭, 맡기, 여러 개 고르기. 상태는 unassigned, mine, waiting-customer, due-soon, overdue, resolved, new-arrived, empty. 왜 먼저인지 쓴다.",
      source: 'mobile/TicketQueue.tsx',
      Demo: TicketQueueDemo,
    },
    {
      id: "ticket-detail",
      name: "문의 처리",
      english: "Ticket detail",
      description: "손님이 겪은 일과 지금까지 한 일을 보며 답한다.",
      behavior: ["손님에게 가는 답과 팀만 보는 메모는 칸의 색·글자·버튼 이름을 모두 다르게 한다.", "버튼은 \"답 보내고 기다리기\"처럼 보낸 뒤 상태를 말한다.", "쓰는 동안 저장한다.", "넘길 때는 지금까지를 한 줄로 적게 한다.", "끝낸 문의에 손님이 답하면 다시 열린다."],
      specs: [{ value: "점선 칸", label: "팀 메모" }, { value: "다음 상태", label: "버튼 이름" }],
      a11y: ["글마다 누가 언제 썼고 누구에게 보이는지 읽는다.", "답과 메모를 바꾸면 지금 어느 쪽인지 알린다.", "보낸 결과를 알린다."],
      prompt: "문의 처리(Ticket detail): 제목·번호·상태, 손님 정보와 지난 문의 수, 주고받은 글, 팀만 보는 메모, 답 쓰기, 보낸 뒤 상태, 넘기기. 상태는 open, waiting-customer, solved, reopened, handed-over, draft-saved, send-failed. 누구에게 보이는 글인지 쓴다.",
      source: 'mobile/TicketDetail.tsx',
      Demo: TicketDetailDemo,
    },
    {
      id: "sla-timer",
      name: "답변 기한",
      english: "SLA timer",
      description: "약속한 답변 시각을 지키게 하고, 왜 멈췄는지 알게 한다.",
      behavior: ["남은 시간과 끝나는 시각을 함께 쓴다.", "일하는 시간만 셀 때는 그렇다고 쓰고 내일 몇 시인지 보인다.", "손님의 답을 기다리면 멈추고 까닭을 쓴다.", "늦으면 얼마나 늦었는지와 할 일을 보인다.", "깜박이거나 빨간색만 키우지 않는다."],
      specs: [{ value: "끝나는 시각", label: "남은 시간 옆" }, { value: "멈춤", label: "까닭과 함께" }],
      a11y: ["글로 \"첫 답까지 25분, 오후 3시 30분까지\"라고 읽는다.", "초마다 알리지 않고 정한 때와 늦었을 때만 알린다."],
      prompt: "답변 기한(SLA timer): 약속(첫 답·해결), 남은 시간과 끝나는 시각, 막대, 멈춤과 까닭, 늦음, 약속의 뜻. 상태는 on-time, soon, overdue, paused, met, missed, off-hours. 끝나는 시각도 쓴다.",
      source: 'mobile/SlaTimer.tsx',
      Demo: SlaTimerDemo,
    },
    {
      id: "canned-replies",
      name: "자주 쓰는 답변",
      english: "Canned replies",
      description: "되풀이하는 답을 빠르게 쓰되 엉뚱한 말이 나가지 않게 한다.",
      behavior: ["고르면 손님 이름과 주문 번호를 채운 글을 미리 보인다.", "채우지 못한 자리는 표시하고 넣기 전에 알린다.", "넣은 뒤에는 답 쓰기 칸에서 고칠 수 있고 저절로 보내지 않는다.", "오래 고치지 않은 답은 고친 날을 쓴다.", "많이 쓰는 것과 최근 쓴 것이 먼저 온다."],
      specs: [{ value: "미리 보기", label: "넣기 전" }, { value: "빈 자리", label: "채워야 넣기" }],
      a11y: ["찾기 칸과 목록을 화살표로 오간다.", "못 채운 자리를 \"주문 번호 비어 있음\"으로 읽는다.", "넣으면 답 쓰기 칸으로 초점이 간다."],
      prompt: "자주 쓰는 답변(Canned replies): 찾기, 답 목록(이름·첫 줄·쓴 횟수), 미리 보기, 채울 자리와 채운 값, 넣기, 고친 날. 상태는 default, searching, no-result, missing-value, outdated, inserted. 넣기 전에 채운 글을 보인다.",
      source: 'mobile/CannedReplies.tsx',
      Demo: CannedRepliesDemo,
    },
    {
      id: "help-center",
      name: "도움말 찾기",
      english: "Help center",
      description: "쓰는 말로 찾아 바로 풀고, 막히면 물어볼 길을 준다.",
      behavior: ["제목은 손님이 묻는 말로 쓴다.", "비슷한 말로도 찾는다.", "찾지 못하면 찾은 말을 들고 문의하기로 간다.", "글에는 고친 날과 맞는 앱 버전을 쓴다.", "도움이 안 됐다고 하면 무엇이 빠졌는지 고르게 하고 바로 물어볼 수 있게 한다."],
      specs: [{ value: "묻는 말", label: "글 제목" }, { value: "늘 보임", label: "사람에게 묻기" }],
      a11y: ["찾은 개수를 알린다.", "글을 열면 제목으로 초점이 가고 돌아오면 고른 줄로 간다.", "풀이는 순서 목록이다."],
      prompt: "도움말 찾기(Help center): 찾기, 자주 찾는 글, 주제 묶음, 글(순서 있는 풀이·고친 날), 도움이 됐는지, 물어보기. 상태는 default, searching, no-result, article, helped, not-helped. 물어볼 길을 늘 보인다.",
      source: 'mobile/HelpCenter.tsx',
      Demo: HelpCenterDemo,
    },
    {
      id: "contact-form",
      name: "문의하기",
      english: "Contact form",
      description: "한 번에 필요한 것을 모아 보내고 기다리는 동안 불안하지 않게 한다.",
      behavior: ["보내기 전에 답이 언제 올지와 상담 시간을 쓴다.", "주제를 고르면 그에 맞는 물음만 보인다.", "함께 보내는 기기 정보는 무엇인지 펼쳐 볼 수 있고 뺄 수 있다.", "비밀번호와 카드 번호는 쓰지 말라고 알린다.", "보내면 접수 번호와 다음에 일어날 일을 보인다."],
      specs: [{ value: "답할 때", label: "보내기 전" }, { value: "접수 번호", label: "보낸 뒤" }],
      a11y: ["칸마다 이름과 오류를 잇고 첫 오류로 초점을 옮긴다.", "보낸 뒤에는 접수 제목으로 초점이 간다.", "접수 번호는 복사할 수 있다."],
      prompt: "문의하기(Contact form): 주제 고르기, 주제에 맞는 물음, 내용, 사진 붙이기, 답 받을 곳, 함께 보낼 기기 정보, 답 올 때, 접수 번호와 다음 일. 상태는 editing, invalid, sending, sent, offline-saved, closed-hours. 답이 언제 올지 먼저 쓴다.",
      source: 'mobile/ContactForm.tsx',
      Demo: ContactFormDemo,
    },
    {
      id: "satisfaction-survey",
      name: "상담 평가",
      english: "Satisfaction survey",
      description: "한 번 눌러 답하고, 불편했으면 말할 수 있게 한다.",
      behavior: ["한 번 누르면 바로 저장하고 까닭은 골라서 더 쓰게 한다.", "단계마다 글을 붙이고 표정만 두지 않는다.", "낮게 고르면 다시 연락 받을지 묻는다.", "누가 보는지 쓴다.", "건너뛰기는 같은 크기로 두고 같은 상담을 다시 묻지 않는다."],
      specs: [{ value: "5단계", label: "글과 표정" }, { value: "같은 크기", label: "건너뛰기" }],
      a11y: ["단계는 라디오 묶음이고 \"5단계 가운데 2, 별로였어요\"로 읽는다.", "저장했다고 알린다.", "저절로 닫지 않는다."],
      prompt: "상담 평가(Satisfaction survey): 물음 하나, 다섯 단계와 글, 까닭 고르기, 한마디, 다시 연락 받기, 건너뛰기, 고마움. 상태는 asking, rated, with-reason, sent, skipped, expired. 단계에 글을 붙인다.",
      source: 'mobile/SatisfactionSurvey.tsx',
      Demo: SatisfactionSurveyDemo,
    },
    {
      id: "agent-status",
      name: "상담원 상태",
      english: "Agent status",
      description: "받을 사람과 기다리는 손님의 수를 맞춘다.",
      behavior: ["쉬기로 바꾸면 새 문의만 멈추고 맡은 문의는 남는다고 쓴다.", "맡은 것이 있으면 넘길지 묻는다.", "돌아올 때를 정하면 저절로 바뀌지 않고 물어본다.", "팀 줄은 맡은 수로 여유를 보이고 사람끼리 등수를 매기지 않는다.", "쉬는 까닭은 팀에 보이지 않는다."],
      specs: [{ value: "새 문의만", label: "쉬면 멈춤" }, { value: "등수 없음", label: "팀 목록" }],
      a11y: ["상태는 라디오 묶음이나 메뉴이고 바뀌면 알린다.", "여유는 \"3개 가운데 2개 맡음\"으로 읽는다.", "색과 글자를 함께 쓴다."],
      prompt: "상담원 상태(Agent status): 내 상태 고르기, 돌아올 때, 지금 맡은 수와 가장 많이 맡을 수, 팀 줄, 기다리는 손님 수, 가장 오래 기다린 시간. 상태는 available, full, busy, break, offline, after-call, short-staffed. 남은 일이 어떻게 되는지 쓴다.",
      source: 'mobile/AgentStatus.tsx',
      Demo: AgentStatusDemo,
    },
  ],
} satisfies KitGroup;
