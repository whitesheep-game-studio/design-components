import type { KitGroup } from '../types';
import { Demo as ExerciseScreenDemo } from './ExerciseScreen';
import { Demo as SessionCountDemo } from './SessionCount';
import { Demo as MembershipPauseDemo } from './MembershipPause';
import { Demo as MembershipRefundDemo } from './MembershipRefund';
import { Demo as MachineOutDemo } from './MachineOut';
import { Demo as BodyCompareDemo } from './BodyCompare';
import { Demo as EffortCheckDemo } from './EffortCheck';
import { Demo as LockerClearDemo } from './LockerClear';

// 헬스장 운영: WSDS 1.46.0 명세 예제.
export default {
  platform: 'mobile',
  group: '헬스장 운영',
  order: 120,
  items: [
    {
      id: "exercise-screen",
      name: "운동 전 여쭙기",
      english: "Exercise screen",
      description: "아픈 곳을 모르고 힘든 운동부터 시키지 않는다.",
      behavior: ["물음마다 네와 아니요를 같은 크기로 두고 미리 골라 두지 않는다.", "다 답하기 전에는 결과를 말하지 않는다.", "하나라도 네이면 운동하지 말라고 하지 않고 의사께 먼저 여쭙자고 하며 그동안 할 수 있는 것을 함께 쓴다.", "오늘만 아픈 것은 따로 여쭙고 나은 뒤에 오게 한다.", "가르치는 사람에게는 무엇에 네라고 했는지 넘기지 않고 의사께 여쭤야 하는지만 넘긴다.", "정한 때가 지나거나 몸이 달라지면 다시 여쭙는다.", "병 이름을 말하지 않는다.", "물음은 센터가 넘긴다."],
      specs: [{ value: "네가 하나라도", label: "의사께 먼저" }, { value: "넘기는 것", label: "결과만" }],
      a11y: ["물음과 고른 답을 이어 읽는다.", "다 답하면 결과를 바로 읽는다."],
      prompt: "운동 전 여쭙기(Exercise screen): 센터가 정한 물음, 네와 아니요, 오늘 몸 상태, 의사께 먼저 여쭐지, 그동안 할 수 있는 것, 다시 여쭐 때. 상태는 default, part, all-no, ask-doctor, unwell-today, expired, sent, failed, offline. 그동안 할 수 있는 것을 쓴다.",
      source: 'mobile/ExerciseScreen.tsx',
      Demo: ExerciseScreenDemo,
    },
    {
      id: "session-count",
      name: "수업 횟수 같이 적기",
      english: "Session count",
      description: "모르는 사이에 남은 횟수가 줄지 않는다.",
      behavior: ["횟수는 회원이 확인해야 빠진다.", "가르친 사람이 먼저 적어도 숫자는 그대로 두고 확인을 기다린다고 쓴다.", "회원은 맞아요와 아니에요를 같은 크기로 보고, 아니라고 하면 빼지 않은 채 적어 두고 누가 틀렸는지 말하지 않는다.", "늦게 취소한 날은 약속한 규칙과 취소한 때를 함께 보이고 회원이 고른 뒤에 뺀다.", "센터가 취소한 날은 빼지 않는다.", "얼마 안 남았어도 더 사라고 재촉하지 않는다.", "규칙과 횟수는 센터가 넘긴다."],
      specs: [{ value: "빠지는 때", label: "회원이 확인하면" }, { value: "아니라고 하면", label: "빼지 않음" }],
      a11y: ["남은 횟수와 전체 횟수, 기다리는 확인을 이어 읽는다.", "빠지면 바뀐 숫자를 읽는다."],
      prompt: "수업 횟수 같이 적기(Session count): 남은 횟수와 쓴 횟수, 오늘 수업, 두 사람의 확인, 아니라고 하기, 늦게 취소한 날, 센터가 취소한 날, 빼기 전과 뒤. 상태는 default, both, disputed, late-cancel, gym-cancel, few-left, failed, offline. 회원이 확인한 뒤에 뺀다.",
      source: 'mobile/SessionCount.tsx',
      Demo: SessionCountDemo,
    },
    {
      id: "membership-pause",
      name: "쉬어 가기",
      english: "Membership pause",
      description: "쉬는 동안 회원권이 그냥 지나가지 않는다.",
      behavior: ["쉬는 길이를 고르면 끝나는 날이 며칠에서 며칠로 바뀌는지 글과 띠로 함께 보인다.", "까닭은 묻지 않는다.", "쉴 수 있는 날을 넘으면 넘은 날수와 고를 수 있는 길이를 쓰고, 아프거나 군대에 가는 때처럼 더 쉴 수 있는지 묻는 길을 둔다.", "쉬는 동안에는 돈을 받지 않는다.", "일찍 돌아오면 쓰지 않은 날은 남은 쉬는 날로 돌아간다.", "그만두라고도 말리지도 않는다.", "쉴 수 있는 날은 계약에 쓴 대로 센터가 넘긴다."],
      specs: [{ value: "끝나는 날", label: "쉰 만큼 뒤로" }, { value: "까닭", label: "묻지 않음" }],
      a11y: ["쉬는 때와 바뀐 끝나는 날을 이어 읽는다."],
      prompt: "쉬어 가기(Membership pause): 쉬기 시작하는 날, 쉬는 길이, 바뀌는 끝나는 날, 시간 띠 그림, 남은 쉬는 날, 일찍 돌아오기. 상태는 default, picked, over-limit, resting, back-early, done, failed, offline. 바뀐 끝나는 날을 보인다.",
      source: 'mobile/MembershipPause.tsx',
      Demo: MembershipPauseDemo,
    },
    {
      id: "membership-refund",
      name: "그만두고 돌려받기",
      english: "Membership refund",
      description: "셈을 몰라서 덜 돌려받지 않는다.",
      behavior: ["낸 돈에서 쓴 만큼과 위약금을 빼는 차례를 한 줄씩 보이고 막대로도 보인다.", "날로 산 것은 날로, 횟수로 산 것은 횟수로 셈한다.", "센터가 문을 닫는 때에는 위약금을 빼지 않고 더한다.", "아직 시작하지 않았으면 쓴 만큼이 없다.", "처음 화면에서 바로 돌려받을 돈을 보이고, 붙잡는 말이나 까닭을 꼭 쓰는 칸을 두지 않는다.", "쉬어 가기는 아래에 한 줄로만 알린다.", "돌려받는 날을 날짜로 쓴다.", "값과 비율은 센터가 넘기고 법이 바뀌면 다시 확인한다."],
      specs: [{ value: "위약금", label: "낸 돈의 10%" }, { value: "돌려받는 때", label: "3영업일 안" }],
      a11y: ["낸 돈, 뺀 것과 그 까닭, 돌려받는 돈과 날을 이어 읽는다."],
      prompt: "그만두고 돌려받기(Membership refund): 낸 돈, 쓴 날이나 쓴 횟수, 위약금, 돌려받는 돈, 셈한 과정, 돌려받는 날, 센터 사정일 때, 다시 보기. 상태는 default, by-count, before-start, gym-closing, asked, done, failed, offline. 셈한 과정을 한 줄씩 보인다.",
      source: 'mobile/MembershipRefund.tsx',
      Demo: MembershipRefundDemo,
    },
    {
      id: "machine-out",
      name: "기구 멈춤 표시",
      english: "Machine out",
      description: "고장 난 줄 모르고 쓰다 다치지 않는다.",
      behavior: ["이상한 곳을 고르면 먼저 멈추는 일을 하나씩 하게 하고 다 하기 전에는 멈췄다고 쓰지 않는다.", "표지에는 쓰지 말라는 말과 대신 쓸 기구, 고치는 날을 쓴다.", "날을 모르면 모른다고 쓰고 짐작하지 않는다.", "고쳤다고 해도 바로 열지 않고 사람이 가볍게 써 본 것을 확인한 뒤에 연다.", "써 보다가 또 이상하면 멈춘 채로 둔다.", "망가뜨린 사람을 찾는 칸을 두지 않는다.", "볼 것과 멈추는 일은 만든 곳의 설명서대로 센터가 넘긴다."],
      specs: [{ value: "다시 여는 때", label: "써 본 뒤" }, { value: "표지에", label: "대신 쓸 기구" }],
      a11y: ["기구 이름과 멈춤인지 열림인지를 먼저 읽고 표지의 글을 읽는다."],
      prompt: "기구 멈춤 표시(Machine out): 기구와 자리, 어디가 이상한지, 멈추는 일, 붙이는 표지, 대신 쓸 기구, 고치는 날, 고친 뒤 써 보기, 다시 열기. 상태는 default, stopped, waiting-part, no-date, testing, still-wrong, open, failed, offline. 대신 쓸 기구를 알린다.",
      source: 'mobile/MachineOut.tsx',
      Demo: MachineOutDemo,
    },
    {
      id: "body-compare",
      name: "몸 재기 견주기",
      english: "Body compare",
      description: "기계가 흔들린 만큼을 살이 쪘다고 믿지 않는다.",
      behavior: ["달라진 만큼이 기계가 흔들리는 폭 안이면 거의 같다고 쓰고 늘었다거나 줄었다고 하지 않는다.", "폭을 그림에 함께 그린다.", "지난번과 재는 때가 다르면 무엇이 달랐는지 쓰고 견주지 않는다.", "좋다 나쁘다거나 표준보다 많다고 하지 않고, 줄어든 것을 칭찬하지 않는다.", "숫자를 보고 싶지 않은 분은 가릴 수 있고 가린 것을 다시 묻지 않는다.", "처음 잰 날은 다음에 견줄 때 같은 모습으로 재자고만 한다.", "흔들리는 폭은 기계에 맞춰 센터가 넘긴다."],
      specs: [{ value: "폭 안이면", label: "거의 같아요" }, { value: "숫자", label: "가릴 수 있음" }],
      a11y: ["무엇을 쟀는지, 지난번과 이번 숫자, 달라졌는지를 이어 읽는다.", "가렸으면 가렸다고만 읽는다."],
      prompt: "몸 재기 견주기(Body compare): 지난번과 이번 숫자, 기계가 흔들리는 폭, 달라진 만큼, 잰 때의 모습, 숫자 가리기, 처음 잰 날. 상태는 default, changed, about-same, other-condition, first-time, hidden, failed, offline. 흔들리는 폭을 함께 보인다.",
      source: 'mobile/BodyCompare.tsx',
      Demo: BodyCompareDemo,
    },
    {
      id: "effort-check",
      name: "힘든 만큼 맞추기",
      english: "Effort check",
      description: "시키는 대로 하다가 다치거나 지치지 않는다.",
      behavior: ["몇 번 더 할 수 있었는지로 여쭙고 고르면 다음 무게를 권하되 무게는 두 사람이 정한다.", "힘든 것과 아픈 것을 따로 여쭙는다.", "아프면 다음 무게를 권하지 않고 멈추게 한다.", "가슴이 아프거나 어지러우면 바로 사람을 부르게 한다.", "그만하고 싶어요를 늘 같은 크기로 두고 까닭을 묻지 않는다.", "첫날은 무게를 올리라고 하지 않는다.", "다음 날에는 오줌 색이 짙거나 생각보다 많이 아프면 기다리지 말고 병원에 가라고 한다.", "병 이름을 말하지 않는다.", "올리고 내리는 폭은 센터가 넘긴다."],
      specs: [{ value: "여쭙는 것", label: "몇 번 더 할 수 있었는지" }, { value: "아프면", label: "바로 멈춤" }],
      a11y: ["물음과 답, 다음에 권하는 무게를 이어 읽는다.", "멈춰야 하면 그 말을 가장 먼저 읽는다."],
      prompt: "힘든 만큼 맞추기(Effort check): 몇 번 더 할 수 있었는지, 아픈 곳, 다음 무게, 그대로·올리기·내리기, 그만하기, 다음 날 볼 것. 상태는 default, right, easier, too-hard, pain, stopped, next-day, see-doctor, failed, offline. 그만하기를 늘 둔다.",
      source: 'mobile/EffortCheck.tsx',
      Demo: EffortCheckDemo,
    },
    {
      id: "locker-clear",
      name: "사물함 비우기",
      english: "Locker clear-out",
      description: "말없이 비워 물건을 잃게 하지 않는다.",
      behavior: ["먼저 알리고 약속한 날이 지나야 열 수 있다.", "아직이면 열 수 있는 날을 날짜로 쓴다.", "두 사람이 이름을 넣어야 열고, 나온 것은 본 대로만 적는다.", "값을 짐작하거나 까닭을 묻지 않는다.", "약이나 지갑, 신분증이 나오면 따로 두고 그날 다시 알린다.", "맡아 두는 끝 날을 쓰고 그날이 되어도 저절로 버리지 않는다.", "돌려줄 때 받을 돈이 있으면 미리 쓴다.", "회원 이름은 일하는 사람에게만 보인다.", "날수와 방법은 계약에 쓴 대로 센터가 넘긴다."],
      specs: [{ value: "여는 사람", label: "둘이 함께" }, { value: "열기 전에", label: "먼저 알림" }],
      a11y: ["사물함 번호와 지난 날수, 알린 날, 할 수 있는 일을 이어 읽는다."],
      prompt: "사물함 비우기(Locker clear-out): 지난 사물함, 알린 날과 방법, 더 쓰기, 열 수 있는 날, 둘이 열기, 나온 것 적기, 맡아 두는 날, 돌려주기. 상태는 default, notified, too-early, opening, kept, returned, empty, failed, offline. 열 수 있는 날을 쓴다.",
      source: 'mobile/LockerClear.tsx',
      Demo: LockerClearDemo,
    },
  ],
} satisfies KitGroup;
