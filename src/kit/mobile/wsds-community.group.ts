import type { KitGroup } from '../types';
import { Demo as ReportFormDemo } from './ReportForm';
import { Demo as ReportQueueDemo } from './ReportQueue';
import { Demo as CaseReviewDemo } from './CaseReview';
import { Demo as SanctionNoticeDemo } from './SanctionNotice';
import { Demo as AppealFormDemo } from './AppealForm';
import { Demo as CommunityRulesDemo } from './CommunityRules';
import { Demo as BlockedUsersDemo } from './BlockedUsers';
import { Demo as ContentCoverDemo } from './ContentCover';

// WSDS 1.12.0 명세 예제.
export default {
  platform: 'mobile',
  group: '커뮤니티 운영',
  order: 45,
  items: [
    {
      id: "report-form",
      name: "신고하기",
      english: "Report form",
      description: "무엇이 문제인지 골라 빨리 알리고 다음에 일어날 일을 안다.",
      behavior: ["까닭은 규칙의 이름이 아니라 겪은 일로 쓴다(\"나를 괴롭혀요\"). 신고한 사람이 누구인지 상대에게 알리지 않는다고 먼저 쓴다.", "보낸 뒤 접수 번호와 언제 답이 오는지 쓰고, 숨기기와 차단을 바로 준다.", "스스로를 해치거나 위험한 일이면 도움받을 곳을 먼저 보인다.", "같은 글을 다시 신고하면 앞의 상태를 보인다."],
      specs: [{ value: "알리지 않음", label: "누가 신고했는지" }, { value: "바로", label: "가리기·차단" }],
      a11y: ["까닭은 라디오 묶음이고 뜻을 설명으로 잇는다.", "신고할 글은 인용으로 읽는다.", "보낸 뒤 초점은 결과 제목으로 간다."],
      prompt: "신고하기(Report form): 신고할 글 보기, 까닭 고르기와 뜻, 더 할 말(안 써도 됨), 누가 알게 되는지, 보내기, 바로 할 수 있는 것(숨기기·차단), 급할 때 연락할 곳. 상태는 choosing, need-detail, duplicate, submitted, urgent, failed, offline. 신고한 사람을 알리지 않는다고 먼저 쓴다.",
      source: 'mobile/ReportForm.tsx',
      Demo: ReportFormDemo,
    },
    {
      id: "report-queue",
      name: "신고 목록",
      english: "Report queue",
      description: "먼저 볼 것을 고르고 같은 일을 둘이 하지 않는다.",
      behavior: ["급한 것이 위이고 왜 급한지 쓴다.", "신고 수가 많다고 저절로 벌을 주지 않는다.", "한 글에 들어온 신고는 한 줄로 묶는다.", "심한 내용은 가려 두고 눌러서 본다.", "새 신고는 개수로만 알리고 줄을 밀지 않는다."],
      specs: [{ value: "왜 급한지", label: "글로" }, { value: "저절로 없음", label: "신고 수로 벌" }],
      a11y: ["줄은 \"급함, 괴롭힘, 신고 4건, 12분 기다림\"으로 읽는다.", "가린 글은 가려졌다고 읽고 여는 버튼을 준다.", "맡으면 알린다."],
      prompt: "신고 목록(Report queue): 급한 정도와 까닭, 신고된 글 한 줄(가려서), 신고 수와 종류, 기다린 시간, 누가 보는지, 맡기, 여러 개 고르기. 상태는 default, urgent, taken, someone-viewing, sensitive-hidden, empty, loading, failed, paused. 왜 급한지 글로 쓴다.",
      source: 'mobile/ReportQueue.tsx',
      Demo: ReportQueueDemo,
    },
    {
      id: "case-review",
      name: "신고 판단",
      english: "Case review",
      description: "규칙에 비춰 가장 가벼운 알맞은 조치를 고르고 까닭을 남긴다.",
      behavior: ["규칙을 고르기 전에는 조치를 할 수 없다.", "앞뒤 글을 먼저 보인다.", "기계가 고른 의견이 있으면 그렇게 쓰고 미리 고르지 않는다.", "쓴 사람에게 갈 글을 그대로 보이고 나서 정한다.", "오래 멈추거나 내보내는 조치는 다른 사람이 한 번 더 본다."],
      specs: [{ value: "규칙 먼저", label: "조치는 그 뒤" }, { value: "두 사람", label: "내보낼 때" }],
      a11y: ["신고된 글은 인용과 \"신고된 글\"로 읽는다.", "규칙과 조치는 라디오다.", "정한 뒤 무엇을 했는지와 되돌리기를 알린다.", "단축키를 쓰면 바꾸거나 끌 수 있다."],
      prompt: "신고 판단(Case review): 신고된 글과 앞뒤 글, 신고 까닭, 쓴 사람의 지난 조치, 맞는 규칙, 조치(그대로·가리기·지우기·쓰기 멈춤), 기간, 쓴 사람에게 갈 글 미리 보기, 다른 사람에게 넘기기. 상태는 default, sensitive-hidden, rule-needed, reason-needed, needs-second-look, decided, undone, failed. 쓴 사람이 받을 글을 먼저 본다.",
      source: 'mobile/CaseReview.tsx',
      Demo: CaseReviewDemo,
    },
    {
      id: "sanction-notice",
      name: "조치 안내",
      english: "Sanction notice",
      description: "무엇이 왜 막혔고 언제 풀리는지 알고 다툴 수 있게 한다.",
      behavior: ["첫 줄에 무엇이 막혔고 언제 풀리는지 쓴다.", "문제가 된 글을 그대로 보이고 규칙 하나를 짚는다.", "신고한 사람이 누구인지 쓰지 않는다.", "할 수 있는 것도 함께 쓴다.", "다시 봐 달라고 하는 버튼과 마감을 숨기지 않는다."],
      specs: [{ value: "언제 풀리는지", label: "첫 줄에" }, { value: "다시 볼 길", label: "마감과 함께" }],
      a11y: ["상태와 풀리는 때를 제목 다음에 읽는다.", "문제가 된 글은 인용이다.", "할 수 있는 것과 없는 것은 두 목록이다.", "색만으로 심한 정도를 나누지 않는다."],
      prompt: "조치 안내(Sanction notice): 무슨 조치인지, 언제 풀리는지, 문제가 된 글, 어긴 규칙과 쉬운 말, 사람이 봤는지 기계가 봤는지, 할 수 있는 것과 없는 것, 다시 봐 달라고 하기와 마감. 상태는 active, ending-soon, ended, appealed, reversed, cannot-appeal. 다시 볼 길과 마감을 함께 쓴다.",
      source: 'mobile/SanctionNotice.tsx',
      Demo: SanctionNoticeDemo,
    },
    {
      id: "appeal-form",
      name: "다시 봐 달라고 하기",
      english: "Appeal form",
      description: "하고 싶은 말을 쓰고 누가 언제 다시 보는지 안다.",
      behavior: ["처음 판단한 사람이 아닌 다른 사람이 본다고 쓴다.", "다시 봐 달라고 했다고 벌이 무거워지지 않는다고 쓴다.", "쓰던 글은 저장한다.", "보낸 뒤 단계를 보이고 늦어지면 알린다.", "결과에는 까닭을 쓰고, 그대로면 더 갈 곳을 알린다."],
      specs: [{ value: "다른 사람", label: "다시 볼 때" }, { value: "3단계", label: "지금 어디" }],
      a11y: ["남은 날은 글로 쓴다.", "까닭은 라디오, 글 칸은 남은 글자 수를 이어 읽는다.", "단계가 바뀌면 알린다."],
      prompt: "다시 봐 달라고 하기(Appeal form): 다시 볼 조치, 마감까지 남은 날, 까닭 고르기, 하고 싶은 말, 더 보일 자료, 보내기, 단계(받음·다시 보는 중·결과), 결과와 까닭. 상태는 editing, submitted, reviewing, upheld, reversed, partly-reversed, expired, failed. 다른 사람이 본다고 쓴다.",
      source: 'mobile/AppealForm.tsx',
      Demo: AppealFormDemo,
    },
    {
      id: "community-rules",
      name: "함께 지킬 규칙",
      english: "Community rules",
      description: "되는 것과 안 되는 것을 예로 알고 글을 쓴다.",
      behavior: ["규칙은 하지 말 것보다 할 것을 먼저 쓴다.", "규칙마다 괜찮은 예와 안 되는 예를 하나씩 둔다.", "어기면 생기는 일은 단계로 쓴다.", "바뀌면 바뀐 곳만 먼저 보인다.", "처음 온 사람에게는 세 개만 보이고 나머지는 연다."],
      specs: [{ value: "예 두 개", label: "규칙마다" }, { value: "바뀐 것", label: "글로 표시" }],
      a11y: ["규칙은 제목이 있는 목록이다.", "예는 \"괜찮은 예\", \"안 되는 예\"라고 먼저 읽는다.", "펼치면 상태를 읽는다.", "바뀐 곳은 글로도 표시한다."],
      prompt: "함께 지킬 규칙(Community rules): 규칙 이름과 한 줄 뜻, 괜찮은 예와 안 되는 예, 어기면 생기는 일, 바뀐 때와 바뀐 곳, 찾기, 읽었어요. 상태는 default, updated, first-visit, accepted, search-empty, loading. 괜찮은 예를 함께 보인다.",
      source: 'mobile/CommunityRules.tsx',
      Demo: CommunityRulesDemo,
    },
    {
      id: "blocked-users",
      name: "차단 관리",
      english: "Blocked users",
      description: "보고 싶지 않은 것을 스스로 줄이고 언제든 되돌린다.",
      behavior: ["차단과 숨기기가 어떻게 다른지 고르기 전에 쓴다.", "상대에게는 알리지 않는다고 쓴다.", "풀면 바로 되돌릴 수 있다.", "낱말은 띄어쓰기와 비슷한 꼴을 어떻게 다루는지 쓴다.", "함께 있는 방에서는 어떻게 보이는지 쓴다."],
      specs: [{ value: "차이 먼저", label: "차단과 숨김" }, { value: "되돌리기", label: "풀고 바로" }],
      a11y: ["줄은 \"노을, 차단함, 12월 3일부터\"로 읽는다.", "풀기 버튼 이름에 사람을 넣는다.", "풀거나 더하면 알린다.", "초점은 다음 줄로 간다."],
      prompt: "차단 관리(Blocked users): 차단한 사람과 때, 숨긴 사람(글만), 가릴 낱말, 차단하면 달라지는 것, 풀기와 되돌리기, 찾기. 상태는 default, just-unblocked, word-added, duplicate, empty, search-empty, failed. 상대에게 알리지 않는다고 쓴다.",
      source: 'mobile/BlockedUsers.tsx',
      Demo: BlockedUsersDemo,
    },
    {
      id: "content-cover",
      name: "가린 내용",
      english: "Content cover",
      description: "무엇이 가려졌는지 알고 스스로 볼지 정한다.",
      behavior: ["까닭은 \"다친 모습이 있어요\"처럼 구체로 쓴다.", "가린 채로는 흐린 그림이 내용을 드러내지 않게 하고 소리와 자동 재생을 멈춘다.", "보기를 누르면 그것만 열리고 다시 가릴 수 있다.", "결말을 가린 것(스포일러)은 어디까지의 이야기인지 쓴다.", "볼 수 없는 것은 보기 버튼 대신 까닭을 쓴다."],
      specs: [{ value: "구체로", label: "가린 까닭" }, { value: "숨김", label: "보조기술에서도" }],
      a11y: ["가린 내용은 보조기술에서도 숨기고 까닭과 버튼만 읽는다.", "열면 내용으로 초점이 간다.", "버튼 이름은 \"다친 모습이 있는 사진 보기\"다."],
      prompt: "가린 내용(Content cover): 가린 까닭, 내용의 종류, 보기, 다시 가리기, 늘 이렇게 하기 설정, 도움받을 곳(필요할 때), 볼 수 없는 까닭. 상태는 covered, shown, always-show, blocked-by-age, removed, loading. 무엇이 가려졌는지 쓴다.",
      source: 'mobile/ContentCover.tsx',
      Demo: ContentCoverDemo,
    },
  ],
} satisfies KitGroup;
