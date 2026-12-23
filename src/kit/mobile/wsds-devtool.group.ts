import type { KitGroup } from '../types';
import { Demo as LogViewerDemo } from './LogViewer';
import { Demo as DiffReviewDemo } from './DiffReview';
import { Demo as PipelineRunDemo } from './PipelineRun';
import { Demo as DeployPanelDemo } from './DeployPanel';
import { Demo as ApiTesterDemo } from './ApiTester';
import { Demo as JsonViewerDemo } from './JsonViewer';
import { Demo as ErrorGroupDemo } from './ErrorGroup';
import { Demo as FeatureFlagDemo } from './FeatureFlag';

// WSDS 1.13.0 명세 예제.
export default {
  platform: 'mobile',
  group: '개발자 도구',
  order: 49,
  items: [
    {
      id: "log-viewer",
      name: "기록 보기",
      english: "Log viewer",
      description: "새 기록을 보면서도 읽던 자리를 잃지 않고 찾는다.",
      behavior: ["위로 올리면 따라가기를 멈추고 \"새 기록 12개\" 버튼을 보인다.", "단계는 색과 글로 함께 쓴다.", "비밀번호·열쇠·토큰은 보이기 전에 가리고, 가렸다고 쓴다.", "때는 시간대를 함께 쓴다.", "연결이 끊기면 빠진 때를 줄 사이에 표시한다."],
      specs: [{ value: "멈춤", label: "올려 읽으면" }, { value: "가림", label: "비밀 값" }],
      a11y: ["role=log이지만 새 줄마다 읽지 않고 오류만 모아 알린다.", "줄은 \"오후 3시 2분 11초, 오류, 결제 서버가 답하지 않음\"으로 읽는다.", "화살표로 줄을 옮긴다."],
      prompt: "기록 보기(Log viewer): 찾기, 단계 거르기(정보·주의·오류)와 수, 때, 기록 글, 펼쳐 보기, 따라가기·멈추기, 새 기록 수, 줄 바꿈, 복사, 가린 값 표시. 상태는 following, paused, new-lines, filtered, no-match, masked, disconnected, loading, error. 올려 읽으면 따라가기를 멈춘다.",
      source: 'mobile/LogViewer.tsx',
      Demo: LogViewerDemo,
    },
    {
      id: "diff-review",
      name: "코드 검토",
      english: "Diff review",
      description: "무엇이 바뀌었는지 보고 고칠 것을 그 줄에 적는다.",
      behavior: ["더한 줄과 뺀 줄은 색과 함께 +와 -로 쓴다.", "좁은 화면은 한 단으로 보이고 줄을 접거나 옆으로 민다.", "본 파일은 접히고 다시 바뀌면 풀린다.", "코드가 바뀌어 자리를 잃은 말은 지우지 않고 \"지난 코드\"라고 쓴다.", "풀지 않은 말이 있으면 통과를 누를 때 알린다."],
      specs: [{ value: "+ -", label: "글자로도" }, { value: "남은 말", label: "통과할 때 알림" }],
      a11y: ["줄은 \"더한 줄 14, 내용\"으로 읽는다.", "말 남기기 버튼 이름에 줄 번호를 넣는다.", "다음 바뀐 곳으로 건너뛰는 버튼이 있다."],
      prompt: "코드 검토(Diff review): 파일 목록과 더한·뺀 줄 수, 줄 번호, 더함·뺌 표시, 앞뒤 줄 펼치기, 줄에 말 남기기, 본 파일 표시, 남은 말, 통과·고쳐 주세요. 상태는 default, line-selected, commenting, resolved, viewed, outdated, too-large, approved, loading, error. +와 -를 글자로 쓴다.",
      source: 'mobile/DiffReview.tsx',
      Demo: DiffReviewDemo,
    },
    {
      id: "pipeline-run",
      name: "자동 검사",
      english: "Pipeline run",
      description: "무엇이 실패했고 어디를 보면 되는지 바로 안다.",
      behavior: ["실패하면 그 단계를 펼치고 까닭 한 줄과 기록 끝을 바로 보인다.", "다시 하기는 실패한 것만과 모두를 나눈다.", "건너뛴 단계는 통과로 세지 않고 까닭을 쓴다.", "두 번째에 통과한 것은 \"두 번째에 통과\"라고 쓴다.", "걸린 시간을 보통 때와 견준다."],
      specs: [{ value: "까닭 먼저", label: "실패한 곳" }, { value: "안 셈", label: "건너뛴 것" }],
      a11y: ["단계는 순서 있는 목록이다.", "\"시험, 실패, 2분 10초\"로 읽는다.", "끝나면 한 번 알린다.", "도는 그림은 움직임을 줄이면 멈춘다."],
      prompt: "자동 검사(Pipeline run): 실행 이름과 누가 언제, 단계와 상태, 걸린 시간, 실패한 단계의 까닭과 마지막 줄, 다시 하기, 멈추기, 건너뜀 까닭. 상태는 queued, running, passed, failed, skipped, cancelled, retried, loading. 실패한 까닭을 먼저 보인다.",
      source: 'mobile/PipelineRun.tsx',
      Demo: PipelineRunDemo,
    },
    {
      id: "deploy-panel",
      name: "새 판 올리기",
      english: "Deploy panel",
      description: "지금 나간 판을 알고, 확인한 뒤 올리거나 되돌린다.",
      behavior: ["실제로 쓰는 곳에 올릴 때는 곳의 이름과 바뀐 것을 다시 보이고 한 번 더 묻는다.", "통과하지 않은 검사가 있으면 올릴 수 없고 무엇인지 쓴다.", "나누어 올리면 비율과 살펴볼 값을 함께 보인다.", "되돌리기는 늘 보이고 어느 판으로 가는지 쓴다.", "자료 모양이 바뀌어 되돌릴 수 없으면 올리기 전에 쓴다."],
      specs: [{ value: "10%", label: "먼저" }, { value: "되돌릴 판", label: "버튼에" }],
      a11y: ["곳마다 제목이 있고 \"실제, 2.4.1판, 어제 오후 3시부터\"로 읽는다.", "비율이 바뀌면 알린다.", "위험한 버튼 이름에 곳과 판을 넣는다."],
      prompt: "새 판 올리기(Deploy panel): 곳(시험·실제)별 지금 판과 때, 올릴 판과 바뀐 것, 확인할 것, 올리기, 나누어 올리는 비율, 살펴볼 값, 되돌리기, 막힌 까닭. 상태는 up-to-date, behind, checking, rolling-out, paused, live, failed, rolled-back, locked. 되돌릴 판을 이름에 쓴다.",
      source: 'mobile/DeployPanel.tsx',
      Demo: DeployPanelDemo,
    },
    {
      id: "api-tester",
      name: "요청 보내 보기",
      english: "API tester",
      description: "요청을 만들어 보내고 답이 맞는지 바로 확인한다.",
      behavior: ["답의 상태는 숫자와 뜻을 함께 쓴다(\"404 찾는 것이 없음\"). 실제로 쓰는 곳에서 지우거나 고치는 요청은 보내기 전에 한 번 더 묻는다.", "열쇠는 이름으로 고르고 값은 보이지 않으며 저장한 요청과 나눔에 넣지 않는다.", "오래 걸리면 멈출 수 있다.", "보낼 글이 틀리면 줄을 짚는다."],
      specs: [{ value: "숫자와 뜻", label: "답의 상태" }, { value: "이름만", label: "열쇠" }],
      a11y: ["방법과 주소에 이름이 있다.", "답이 오면 상태와 시간을 알리고 초점은 옮기지 않는다.", "답의 글은 이름이 있는 영역이고 키보드로 밀 수 있다."],
      prompt: "요청 보내 보기(API tester): 방법과 주소, 곳 고르기, 값·머리말·보낼 글, 열쇠 고르기(가림), 보내기, 답의 상태·시간·크기, 답 글, 지난 요청, 저장. 상태는 idle, invalid, sending, success, client-error, server-error, timeout, cancelled, offline. 상태 숫자의 뜻을 쓴다.",
      source: 'mobile/ApiTester.tsx',
      Demo: ApiTesterDemo,
    },
    {
      id: "json-viewer",
      name: "자료 펼쳐 보기",
      english: "JSON viewer",
      description: "큰 자료에서 볼 값을 찾고 그 길을 복사한다.",
      behavior: ["처음에는 두 겹만 편다.", "접힌 것은 \"항목 12개\"처럼 수를 쓴다.", "글과 숫자, 비어 있음을 색과 모양으로 함께 구분하고 \"12\"와 12가 다르게 보인다.", "찾으면 접힌 것을 펴고 몇 번째인지 쓴다.", "틀린 자료는 몇 번째 줄인지와 원래 글을 보인다."],
      specs: [{ value: "개수", label: "접힌 것" }, { value: "\"12\"와 12", label: "다르게" }],
      a11y: ["role=tree이고 화살표로 펴고 접고 옮긴다.", "\"price, 숫자, 12000\"으로 읽는다.", "복사하면 무엇을 복사했는지 알린다."],
      prompt: "자료 펼쳐 보기(JSON viewer): 펼치고 접기, 이름과 값, 값의 종류, 개수, 찾기와 다음, 지금 길, 값·길 복사, 모두 접기, 원래 글. 상태는 default, expanded, selected, match, no-match, too-large, invalid, loading. 접힌 것의 수를 쓴다.",
      source: 'mobile/JsonViewer.tsx',
      Demo: JsonViewerDemo,
    },
    {
      id: "error-group",
      name: "오류 묶음",
      english: "Error group",
      description: "몇 사람이 겪는지와 언제부터인지 보고 고를 일을 정한다.",
      behavior: ["줄은 횟수가 아니라 겪은 사람 수로 먼저 세운다.", "풀었다고 한 오류가 다시 나면 \"다시 나타남\"으로 맨 위에 둔다.", "미루면 언제 다시 보일지 쓴다.", "겪은 사람의 이름이나 쓴 글은 보이지 않는다.", "처음 난 판을 써서 무엇이 바뀐 뒤인지 알게 한다."],
      specs: [{ value: "사람 수", label: "줄 세우기" }, { value: "맨 위", label: "다시 난 것" }],
      a11y: ["오류마다 제목이 있고 \"결제 서버가 답하지 않음, 128명, 새로 나타남\"으로 읽는다.", "흐름 막대에는 한 줄 요약이 있다.", "상태를 바꾸면 알린다."],
      prompt: "오류 묶음(Error group): 오류 이름과 난 곳, 횟수와 겪은 사람 수, 처음·마지막 때, 처음 난 판, 흐름 막대, 맡은 사람, 풀림·미룸, 겪기 앞의 일, 코드 자리. 상태는 new, ongoing, spiking, assigned, resolved, came-back, snoozed, empty, loading, error. 겪은 사람 수로 줄을 세운다.",
      source: 'mobile/ErrorGroup.tsx',
      Demo: ErrorGroupDemo,
    },
    {
      id: "feature-flag",
      name: "기능 켜고 끄기",
      english: "Feature flag",
      description: "코드를 다시 올리지 않고 조금씩 켜고 바로 끈다.",
      behavior: ["실제로 쓰는 곳에서 바꾸면 몇 사람이 달라지는지 보이고 한 번 더 묻는다.", "끄기는 묻지 않고 바로 되고 되돌릴 수 있다.", "비율을 늘려도 이미 켜진 사람은 그대로다.", "끝낼 날이 지난 기능은 \"치울 때가 됐어요\"라고 쓴다.", "누가 언제 왜 바꾸었는지 남긴다."],
      specs: [{ value: "몇 사람", label: "켜기 전에" }, { value: "바로", label: "끄기" }],
      a11y: ["스위치 이름에 기능과 곳을 넣는다.", "비율은 slider이고 \"10%, 약 1,200명\"으로 읽는다.", "저장되면 알린다."],
      prompt: "기능 켜고 끄기(Feature flag): 기능 이름과 하는 일, 곳별 켜짐, 켤 사람(비율·무리), 바뀔 사람 수, 맡은 사람, 끝낼 날, 바꾼 기록, 바로 끄기. 상태는 off, on-for-all, partial, scheduled, stale, confirm, saving, failed, locked. 달라질 사람 수를 먼저 보인다.",
      source: 'mobile/FeatureFlag.tsx',
      Demo: FeatureFlagDemo,
    },
  ],
} satisfies KitGroup;
