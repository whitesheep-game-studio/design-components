import type { KitGroup } from '../types';
import { Demo as CounterCallDemo } from './CounterCall';
import { Demo as CashOutCheckDemo } from './CashOutCheck';
import { Demo as LimitLiftDemo } from './LimitLift';
import { Demo as AgentVisitDemo } from './AgentVisit';
import { Demo as EstateDepositDemo } from './EstateDeposit';
import { Demo as WrongTransferDemo } from './WrongTransfer';
import { Demo as WornMoneyDemo } from './WornMoney';
import { Demo as TermsExplainDemo } from './TermsExplain';

// 은행 창구: WSDS 1.38.0 명세 예제.
export default {
  platform: 'mobile',
  group: '은행 창구',
  order: 112,
  items: [
    {
      id: "counter-call",
      name: "창구 손님 부르기",
      english: "Counter call",
      description: "부른 번호를 못 들은 손님이 처음부터 다시 기다리지 않는다.",
      behavior: ["이 창구가 맡은 일의 손님만 다음 차례로 보인다.", "부른 번호를 가장 크게 보인다.", "손님이 없으면 한 번 더 부른 뒤에만 미룰 수 있다.", "미룬 번호는 지우지 않고, 돌아오면 바로 다시 부른다.", "서 있기 힘든 손님은 먼저 모실 수 있고 까닭은 적지 않는다.", "손님 이름은 화면과 소리에 쓰지 않는다.", "앞 손님과의 일이 끝나기 전에는 다음 번호를 부르지 않는다."],
      specs: [{ value: "부른 번호", label: "가장 크게" }, { value: "안 계신 번호", label: "지우지 않음" }],
      a11y: ["부른 번호가 바뀌면 바로 읽는다.", "기다리는 손님은 번호, 일, 기다린 때 차례로 읽는다."],
      prompt: "창구 손님 부르기(Counter call): 창구가 맡은 일, 기다리는 손님 수와 가장 오래 기다린 때, 부를 번호, 오셨는지, 다시 부르기, 뒤로 미루기, 미룬 번호. 상태는 default, called, not-here, called-again, set-aside, serving, came-back, nobody-waiting, offline. 안 계신 번호를 남겨 둔다.",
      source: 'mobile/CounterCall.tsx',
      Demo: CounterCallDemo,
    },
    {
      id: "cash-out-check",
      name: "큰돈 찾기 전 확인",
      english: "Cash-out check",
      description: "속이는 전화에 돈을 잃기 전에 한 번 멈춘다.",
      behavior: ["물을 것마다 손님이 스스로 대답하고, 미리 골라 두지 않는다.", "하나라도 그렇다고 하면 돈을 내주는 버튼을 없애고 멈춘다.", "속았다고 딱 잘라 말하지 않고 그럴 수 있다고 쓴다.", "112 전화를 가장 크게 둔다.", "앱이 신고했다고 쓰지 않는다.", "책임자와 이야기한 뒤에 손님이 정한다.", "신호가 없어도 문제없다고 하지 않는다.", "나이로 묻는 것을 바꾸지 않는다.", "누구 탓이라고 쓰지 않는다."],
      specs: [{ value: "신호가 하나라도", label: "멈춤" }, { value: "112 전화", label: "가장 크게" }],
      a11y: ["멈춤으로 바뀌면 제목으로 초점을 옮기고 바로 읽는다."],
      prompt: "큰돈 찾기 전 확인(Cash-out check): 찾을 돈, 물을 것과 대답, 멈춤 신호, 112 전화, 책임자 부르기, 찾지 않기와 그래도 찾기, 현금 말고 다른 길. 상태는 default, question-left, no-sign, sign-found, manager-called, not-today, handed-out, offline. 신호가 하나라도 있으면 멈춘다.",
      source: 'mobile/CashOutCheck.tsx',
      Demo: CashOutCheckDemo,
    },
    {
      id: "limit-lift",
      name: "계좌 한도 풀기",
      english: "Limit lift",
      description: "헛걸음을 두 번 하지 않는다.",
      behavior: ["지금 한도를 먼저 숫자로 보인다.", "쓰는 까닭을 고르면 그에 맞는 서류만 보이고, 그 가운데 하나면 된다고 쓴다.", "다른 서류도 볼 수 있다고 쓴다.", "서류가 없으면 안 된다고만 하지 않고 오늘 할 수 있는 것과 다음에 가져올 것을 준다.", "풀릴지는 은행이 정하므로 풀린다고 약속하지 않는다.", "안 되면 까닭을 쓴다.", "한도 숫자는 앱이 넘긴다."],
      specs: [{ value: "서류", label: "하나면 됨" }, { value: "풀릴지", label: "약속하지 않음" }],
      a11y: ["한도는 쓰는 곳과 금액을 함께 읽는다.", "까닭을 고르면 서류 수를 조용히 알린다."],
      prompt: "계좌 한도 풀기(Limit lift): 지금 한도(창구·기계·앱), 한도가 있는 까닭, 쓰는 까닭 고르기, 낼 수 있는 서류, 가져왔는지, 부탁하기, 오늘 할 수 있는 것, 다음에 가져올 것. 상태는 default, no-purpose, papers-shown, paper-ready, paper-missing, asked, lifted, refused, failed, offline. 오늘 할 수 있는 것을 함께 말한다.",
      source: 'mobile/LimitLift.tsx',
      Demo: LimitLiftDemo,
    },
    {
      id: "agent-visit",
      name: "대신 온 손님 맞기",
      english: "Agent visit",
      description: "맡긴 사람 모르게 돈이 나가지 않는다.",
      behavior: ["부탁받은 일을 먼저 고른다.", "본인만 할 수 있는 일이면 서류를 묻기 전에 그렇다고 말한다.", "볼 것마다 있는지 없는지 고른다.", "하나라도 없으면 일을 이어 가지 않고, 가져올 것만 추려서 준다.", "맡긴 사람과 통화하지 못하면 못 했다고 남기고 이어 가지 않는다.", "가족이라고 해서 건너뛰지 않는다.", "온 사람을 의심하는 말을 쓰지 않는다.", "신분증 번호는 화면에 적지 않는다."],
      specs: [{ value: "본인만 하는 일", label: "먼저 말함" }, { value: "하나라도 없으면", label: "이어 가지 않음" }],
      a11y: ["볼 것의 이름을 묶음 이름으로 읽는다.", "할 수 없는 일이면 까닭을 바로 읽는다."],
      prompt: "대신 온 손님 맞기(Agent visit): 부탁받은 일, 대신 할 수 있는지, 볼 것마다 있는지, 맡긴 사람에게 전화, 이어 가기, 다음에 가져올 것. 상태는 default, no-work, owner-only, checking, item-missing, owner-unreached, ready, list-given, failed, offline. 없는 것만 추려서 준다.",
      source: 'mobile/AgentVisit.tsx',
      Demo: AgentVisitDemo,
    },
    {
      id: "estate-deposit",
      name: "돌아가신 분 예금",
      english: "Estate deposit",
      description: "힘든 때에 같은 말을 여러 번 하지 않는다.",
      behavior: ["첫 줄에 짧게 위로하고 바로 할 일을 말한다.", "받은 것은 남겨서 다시 묻지 않는다.", "상속인마다 함께 왔는지, 글로 맡겼는지, 아직인지 고른다.", "한 사람이라도 아직이면 돈을 내주는 버튼을 두지 않는다.", "누가 얼마를 받는지 앱이 말하지 않는다.", "뜻이 다르면 다툼을 정하지 않고 도움받을 곳을 알린다.", "계좌가 멈추면 빠져나가지 않는 돈을 미리 알린다.", "재촉하지 않는다."],
      specs: [{ value: "뜻이 하나라도 아직이면", label: "내주지 않음" }, { value: "누가 얼마를", label: "말하지 않음" }],
      a11y: ["상속인 이름과 상태를 이어 읽는다.", "바뀐 것은 조용히 알린다."],
      prompt: "돌아가신 분 예금(Estate deposit): 위로의 말, 받은 서류와 없는 서류, 상속인마다 뜻을 확인했는지, 계좌가 멈추면 빠져나가지 않는 돈, 받아 두기, 다음에 할 일. 상태는 default, papers-missing, heir-left, heir-refused, all-agreed, kept, paid-later, failed, offline. 받은 서류를 남겨 다시 묻지 않는다.",
      source: 'mobile/EstateDeposit.tsx',
      Demo: EstateDepositDemo,
    },
    {
      id: "wrong-transfer",
      name: "잘못 보낸 돈 돌려받기",
      english: "Wrong transfer",
      description: "은행이 바로 되찾아 줄 수 없다는 것을 먼저 안다.",
      behavior: ["속아서 보낸 돈이면 돌려 달라는 부탁보다 112 전화와 계좌 멈추기를 먼저 둔다.", "잘못 보낸 돈이면 은행이 마음대로 빼 올 수 없고 받은 분이 좋다고 해야 한다고 쓴다.", "받은 분의 이름과 전화는 보이지 않는다.", "대답이 없으면 없다고 쓰고 돌려받는다고 약속하지 않는다.", "싫다고 하면 도와주는 곳과 기한, 드는 돈을 앱이 넘긴 글로 보인다.", "받은 분을 나쁘게 쓰지 않는다."],
      specs: [{ value: "속은 것이면", label: "112가 먼저" }, { value: "돌려받는다고", label: "약속하지 않음" }],
      a11y: ["단계가 바뀌면 제목으로 알린다.", "계좌 번호는 끝 네 자리만 읽는다."],
      prompt: "잘못 보낸 돈 돌려받기(Wrong transfer): 보낸 돈과 때, 가린 계좌, 왜 잘못됐는지, 속은 것이면 112와 멈추기, 돌려 달라고 부탁하기, 받은 분의 대답, 다음 길. 상태는 default, no-reason, tricked, asked, no-answer, agreed, returned, refused, failed, offline. 할 수 없는 것을 먼저 말한다.",
      source: 'mobile/WrongTransfer.tsx',
      Demo: WrongTransferDemo,
    },
    {
      id: "worn-money",
      name: "찢어진 돈 바꾸기",
      english: "Worn money",
      description: "얼마를 받는지 까닭과 함께 안다.",
      behavior: ["남은 크기를 눈금 그림에 대고 고른다.", "장마다 받을 돈과 까닭을 함께 쓴다.", "값을 받지 못하는 장도 목록에 남긴다.", "탄 돈은 재를 털지 말고 담긴 그대로 두라고 먼저 말한다.", "진짜인지 가려내기 어려우면 가짜라고 부르지 않고 책임자에게 넘긴다.", "다른 돈의 조각을 합치지 않는다.", "바꾸는 기준은 앱이 넘긴다."],
      specs: [{ value: "받을 돈", label: "까닭과 함께" }, { value: "탄 돈", label: "재를 털지 않음" }],
      a11y: ["그림은 고른 크기를 글로 다시 읽는다.", "더한 돈이 바뀌면 조용히 알린다."],
      prompt: "찢어진 돈 바꾸기(Worn money): 돈의 종류, 남은 크기 그림과 고르기, 장마다 받을 돈과 까닭, 모두 더한 돈, 탄 돈, 가려내기 어려운 돈, 바꿔 주기. 상태는 default, no-size, added, half-value, no-value, burnt, unsure, changed, failed, offline. 받을 돈과 까닭을 함께 쓴다.",
      source: 'mobile/WornMoney.tsx',
      Demo: WornMoneyDemo,
    },
    {
      id: "terms-explain",
      name: "상품 설명하고 묻기",
      english: "Terms explained",
      description: "모르고 가입하지 않는다.",
      behavior: ["잃을 수 있는 것을 맨 앞에 둔다.", "하나씩 쉬운 말로 설명하고 손님이 알겠다고 했는지, 다시 설명해 달라고 했는지 고른다.", "한꺼번에 다 알겠다고 하는 버튼을 두지 않는다.", "다시 설명할 것이 남으면 가입하기를 두지 않는다.", "더 생각하고 오기를 가입하기와 같은 크기로 둔다.", "권하거나 서두르게 하지 않는다.", "가입한 뒤에는 그만둘 수 있는 마지막 날을 보인다."],
      specs: [{ value: "잃을 수 있는 것", label: "맨 앞" }, { value: "더 생각하기", label: "같은 크기" }],
      a11y: ["설명과 대답을 한 묶음으로 읽는다.", "잃을 수 있는 것은 색과 함께 글로 쓴다."],
      prompt: "상품 설명하고 묻기(Terms explained): 상품 이름, 설명할 것과 쉬운 말, 잃을 수 있는 것, 설명했는지와 손님의 대답, 더 생각하기, 가입하기, 그만둘 수 있는 날. 상태는 default, point-left, ask-again, all-clear, thinking, joined, failed, offline. 더 생각할 길을 같은 크기로 둔다.",
      source: 'mobile/TermsExplain.tsx',
      Demo: TermsExplainDemo,
    },
  ],
} satisfies KitGroup;
