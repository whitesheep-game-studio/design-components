import type { KitGroup } from '../types';
import { Demo as PartnerCheckDemo } from './PartnerCheck';
import { Demo as ClipFirstDemo } from './ClipFirst';
import { Demo as MatClearDemo } from './MatClear';
import { Demo as HoldSpinDemo } from './HoldSpin';
import { Demo as RopeFeelDemo } from './RopeFeel';
import { Demo as FirstClimbDemo } from './FirstClimb';
import { Demo as AnkleStillDemo } from './AnkleStill';
import { Demo as TopFreezeDemo } from './TopFreeze';

// 실내 클라이밍장: WSDS 1.86.0 명세 예제.
export default {
  platform: 'mobile',
  group: '실내 클라이밍장',
  order: 160,
  items: [
    {
      id: "partner-check",
      name: "오르기 전 서로 보기",
      english: "Partner check",
      description: "매듭을 묶다 말았거나 카라비너를 안 잠근 채 오르는 일을 막는다.",
      behavior: ["볼 것을 오를 분의 것과 줄을 잡을 분의 것으로 나누어 하나씩 본 표시를 한다.", "본인이 아니라 상대가 본다.", "안 본 것은 안 봄으로 둔다.", "고칠 것이 있으면 오르지 않고, 고친 다음에는 이미 본 것도 처음부터 다시 본다.", "오른 뒤에 이상한 것이 보이면 줄에 앉거나 매달리지 말고 홀드를 꼭 잡게 하고, 직원이 다른 줄로 올라가게 한다.", "내려온 다음이나 줄을 바꿔 잡으면 처음부터 다시 본다.", "볼 것은 앱이 넘긴다."],
      specs: [{ value: "고쳤으면", label: "모두 처음부터 다시 봄" }, { value: "오른 뒤에 이상하면", label: "줄에 매달리지 않게 함" }],
      a11y: ["본 것과 안 본 것의 수, 오르는 중인지를 이어 읽는다."],
      prompt: "오르기 전 서로 보기(Partner check): 오를 분, 줄을 잡을 분, 허리띠 버클, 매듭, 확보기, 카라비너, 서로 본 것. 상태는 default, unseen, looking, fault-found, ready, climbing, fault-above, down, offline. 상대의 매듭을 손으로 만져 본다.",
      source: 'mobile/PartnerCheck.tsx',
      Demo: PartnerCheckDemo,
    },
    {
      id: "clip-first",
      name: "자동 확보기 걸기",
      english: "Clip first",
      description: "자동 확보기를 걸지 않은 채 꼭대기에서 손을 놓는 일을 막는다.",
      behavior: ["걸기, 잠금 보기, 당겨 보기를 모두 한 다음에만 막대를 치우게 한다.", "당겼는데 줄이 안 감기면 그 줄을 쓰지 않고 막아 둔다.", "고친 사람이 시험해 본 다음에야 다시 연다.", "안 걸고 올라간 분이 있다는 단추를 모든 단계에 둔다.", "누르면 손을 놓지 말라고 먼저 말하게 하고, 홀드를 잡고 내려올 수 있는지 묻는다.", "못 내려오거나 모르겠으면 직원이 다른 줄로 올라간다.", "오르다 줄이 늘어졌을 때도 같은 길로 간다.", "내려오면 줄을 막대에 다시 걸게 한다."],
      specs: [{ value: "줄이 안 감기면", label: "막아 두고 쓰지 않음" }, { value: "안 걸고 올랐으면", label: "손을 놓지 말라고 먼저 말함" }],
      a11y: ["막대가 닫혔는지, 한 일의 수, 안 걸고 오른 분이 있는지를 이어 읽는다."],
      prompt: "자동 확보기 걸기(Clip first): 자동 확보기, 줄, 카라비너, 길을 막는 막대, 오르는 분, 안 걸고 오른 분. 상태는 default, barred, clipping, ready, climbing, not-clipped, loose-line, out-of-use, offline. 걸고 나서 한 번 당겨 본다.",
      source: 'mobile/ClipFirst.tsx',
      Demo: ClipFirstDemo,
    },
    {
      id: "mat-clear",
      name: "매트 비우기",
      english: "Mat clear",
      description: "매트 위의 사람이나 물건 위로 떨어지는 일을 막는다.",
      behavior: ["자리를 하나씩 보고 비었는지, 사람이 있는지, 물건이 있는지, 매트가 벌어졌는지 고른다.", "비우거나 붙인 자리는 다시 본다.", "안 본 자리는 비었다고 하지 않는다.", "모두 비어야 오르게 한다.", "오르는 동안 누가 매트에 들어왔다는 단추를 크게 둔다.", "누르면 오르던 분께 홀드를 잡고 기다리라고 먼저 말하고, 비켜난 다음에 이어 오르게 한다.", "자리의 이름은 앱이 넘긴다."],
      specs: [{ value: "치운 자리는", label: "다시 봄" }, { value: "누가 들어오면", label: "오르던 분을 먼저 멈춤" }],
      a11y: ["본 자리와 안 본 자리의 수, 비우지 못한 자리를 이어 읽는다."],
      prompt: "매트 비우기(Mat clear): 매트 자리, 지나가는 사람, 물병과 솔, 벌어진 틈, 오르는 분. 상태는 default, unseen, looking, thing-found, person-found, gap-found, ready, climbing, someone-in, offline. 물병과 솔을 매트 밖에 둔다.",
      source: 'mobile/MatClear.tsx',
      Demo: MatClearDemo,
    },
    {
      id: "hold-spin",
      name: "돌아가는 홀드",
      english: "Hold spin",
      description: "돌아가는 홀드를 잡고 갑자기 떨어지는 일을 막는다.",
      behavior: ["맨 먼저 그 길을 막는다.", "누가 오르고 있으면 내려올 때까지 기다린 다음에 막는다.", "금이 갔으면 조이지 않고 떼게 한다.", "조인 다음에는 손으로 당기고 돌려 봐야 열 수 있다.", "정한 횟수를 조여도 돌면 더 조이지 않고 떼게 한다.", "뗀 길은 그 홀드 없이 오를 수 있는지 보고 표지를 고친 다음에 연다.", "조인 횟수는 사람이 조였다고 누른 것만 센다.", "정한 횟수는 앱이 넘긴다."],
      specs: [{ value: "금이 갔으면", label: "조이지 않고 뗌" }, { value: "정한 횟수를 조여도 돌면", label: "떼어 냄" }],
      a11y: ["길이 막혔는지, 조인 횟수와 정한 횟수, 홀드를 뗐는지를 이어 읽는다."],
      prompt: "돌아가는 홀드(Hold spin): 홀드, 가운데 볼트, 금, 막는 표지, 그 길에 있는 분, 조인 횟수, 빈 구멍. 상태는 default, climber-on, closed, cracked, tightening, testing, still-turns, taken-off, open, offline. 길부터 막는다.",
      source: 'mobile/HoldSpin.tsx',
      Demo: HoldSpinDemo,
    },
    {
      id: "rope-feel",
      name: "로프 손으로 훑기",
      english: "Rope feel",
      description: "속이 상한 로프를 겉만 보고 다시 거는 일을 막는다.",
      behavior: ["처음 쓴 날을 모르거나 정한 기간이 지났거나 약품이 묻었거나 크게 떨어진 적이 있으면 훑지 않고 빼게 한다.", "모른다는 답은 나쁜 쪽으로 본다.", "훑은 길이는 0에서 시작하고, 끝까지 훑은 다음에만 다시 걸게 한다.", "납작하거나 딱딱하거나 부풀거나 속이 보이면 빼게 한다.", "뺀 로프는 잘라 버렸다고 누른 다음에만 버린 것으로 적는다.", "자르기 전에는 잘못 눌렀다고 되돌아갈 수 있다.", "다 훑어도 이상이 없다고 하지 않고 이상한 데를 못 찾았다고 말한다.", "길이와 기간은 앱이 넘긴다."],
      specs: [{ value: "처음 쓴 날을 모르면", label: "쓰지 않음" }, { value: "끝까지 안 훑었으면", label: "다시 걸지 않음" }],
      a11y: ["훑은 길이와 온 길이, 뺀 까닭을 이어 읽는다."],
      prompt: "로프 손으로 훑기(Rope feel): 로프, 훑은 길이, 온 길이, 처음 쓴 날, 이상한 데, 자르는 가위. 상태는 default, asking, unfelt, feeling, found, out-of-use, cut, felt-all, offline. 끝에서 끝까지 손으로 훑는다.",
      source: 'mobile/RopeFeel.tsx',
      Demo: RopeFeelDemo,
    },
    {
      id: "first-climb",
      name: "처음 온 분 안내",
      english: "First climb",
      description: "팔을 뒤로 짚거나 높은 데서 뛰어내려 다치는 일을 막는다.",
      behavior: ["술을 마셨거나 다친 데가 있는지 먼저 묻고, 그러면 오늘은 벽에 보내지 않는다.", "아이면 보호자가 올 때까지 기다린다.", "알려 드린 것을 하나씩 표시하고, 모두 알린 다음 낮은 데서 떨어져 보게 한다.", "팔을 뒤로 짚었으면 그것을 다시 알리고 다시 해 보게 한다.", "몇 번 했는지는 세어 보이지 않고 나무라지 않는다.", "해 본 다음에만 벽에 보낸다.", "동의서에 이름을 적는 것으로 안내를 대신하지 않는다.", "알려 드릴 것은 앱이 넘긴다."],
      specs: [{ value: "팔을 뒤로 짚었으면", label: "다시 알리고 다시 해 봄" }, { value: "아이 혼자면", label: "보호자를 기다림" }],
      a11y: ["알려 드린 것과 남은 것의 수, 해 봤는지를 이어 읽는다."],
      prompt: "처음 온 분 안내(First climb): 처음 온 분, 보호자, 알려 드릴 것, 낮은 벽, 떨어지는 모습. 상태는 default, asking, not-today, waiting-guardian, telling, trying, trying-again, sent, offline. 낮은 데서 직접 해 보게 한다.",
      source: 'mobile/FirstClimb.tsx',
      Demo: FirstClimbDemo,
    },
    {
      id: "ankle-still",
      name: "떨어져 다쳤을 때",
      english: "Ankle still",
      description: "다친 분을 일으켜 세워 걸어 보게 하는 일을 막는다.",
      behavior: ["먼저 위에 있는 분을 멈추고 매트를 비우게 한다.", "목이나 등이 아픈지 묻고, 그렇거나 모르겠으면 움직이지 않고 구급차를 부른다.", "아니면 발끝이 차갑거나 저린지 묻고, 그렇거나 모르겠으면 구급차를 부른다.", "그다음 아픈 데를 그대로 받치고 병원으로 가게 한다.", "서 보라고 하거나 뼈를 맞추는 길은 두지 않는다.", "받친 뒤에도 발끝이 차가워졌다는 단추를 둔다.", "대답이 없다는 단추를 맡길 때까지 늘 둔다.", "누르면 숨을 쉬는지 묻고, 모르겠다는 답은 안 쉬는 것으로 본다.", "다시 숨을 쉬면 목을 다친 것으로 보고 안 한 차례부터 잇는다."],
      specs: [{ value: "목이 아프거나 모르면", label: "움직이지 않고 119" }, { value: "발끝이 차가우면", label: "바로 119" }],
      a11y: ["지금 할 일과 매트를 비웠는지, 목을 다친 것으로 보는지를 이어 읽는다."],
      prompt: "떨어져 다쳤을 때(Ankle still): 다친 분, 매트, 위에 있는 분, 목과 등, 발끝, 받치는 것, 구급차. 상태는 default, clearing, asking-neck, neck-hurt, asking-toes, toes-cold, propped, handed-over, silent, pressing, offline. 그 자리에서 그대로 받친다.",
      source: 'mobile/AnkleStill.tsx',
      Demo: AnkleStillDemo,
    },
    {
      id: "top-freeze",
      name: "위에서 굳은 분 내리기",
      english: "Top freeze",
      description: "줄이 안 걸린 분께 손을 놓으라고 하는 일을 막는다.",
      behavior: ["맨 먼저 줄이 걸려 있는지 눈으로 보게 한다.", "안 걸렸거나 모르겠으면 손을 놓으라는 말을 어디에도 보이지 않고, 직원이 다른 줄로 올라가게 한다.", "걸려 있으면 숨 쉬기, 발 딛기, 줄에 앉기의 차례로 말을 건다.", "앞의 것을 안 했으면 다음 것을 열지 않는다.", "버틴 시간이 정한 시간이 되거나 손에 힘이 빠진다고 하면 더 달래지 않고 직원이 올라간다.", "재촉하거나 놀리는 말은 두지 않는다.", "지난 시간은 앱이 시계로 세어 넘기고, 더하고 빼는 단추는 고칠 때만 쓴다.", "정한 시간은 앱이 넘긴다."],
      specs: [{ value: "줄이 안 걸렸거나 모르면", label: "손을 놓으라고 하지 않음" }, { value: "정한 시간이 되면", label: "직원이 올라감" }],
      a11y: ["줄이 걸렸는지, 버틴 시간과 정한 시간, 한 것의 수를 이어 읽는다."],
      prompt: "위에서 굳은 분 내리기(Top freeze): 벽 위의 분, 걸린 줄, 말 걸 차례, 버틴 시간, 정한 시간, 올라가는 직원. 상태는 default, unseen-line, no-line, talking, ready-to-sit, lowering, time-up, staff-going, down, offline. 줄이 걸렸는지부터 본다.",
      source: 'mobile/TopFreeze.tsx',
      Demo: TopFreezeDemo,
    },
  ],
} satisfies KitGroup;
