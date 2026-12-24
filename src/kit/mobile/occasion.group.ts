import type { KitGroup } from '../types';
import { Demo as InvitationCardDemo } from './InvitationCard';
import { Demo as GuestListDemo } from './GuestList';
import { Demo as TablePlanDemo } from './TablePlan';
import { Demo as GiftLedgerDemo } from './GiftLedger';
import { Demo as ObituaryNoticeDemo } from './ObituaryNotice';
import { Demo as WeddingBudgetDemo } from './WeddingBudget';
import { Demo as CeremonyOrderDemo } from './CeremonyOrder';
import { Demo as ThanksNotesDemo } from './ThanksNotes';

// 결혼·경조사: WSDS 1.19.0 명세 예제.
export default {
  platform: 'mobile',
  group: '결혼·경조사',
  order: 64,
  items: [
    {
      id: "invitation-card",
      name: "모바일 청첩장",
      english: "Invitation card",
      description: "결혼식에 갈지 정하고 길을 찾는다.",
      behavior: ["이름, 언제, 어디를 먼저 쓴다.", "날에는 해와 요일을 쓴다.", "바뀐 것은 맨 위에 무엇이 바뀌고 무엇이 그대로인지 쓴다.", "계좌는 접어 둔다.", "음악을 저절로 틀지 않는다."],
      specs: [{ value: "접어 둠", label: "계좌" }, { value: "맨 위", label: "바뀐 것" }],
      a11y: ["이름과 날은 그림이 아니라 글이다.", "답은 눌림 상태로 알린다.", "계좌 버튼은 열렸는지 알린다."],
      prompt: "모바일 청첩장(Invitation card): 두 이름, 언제, 어디, 길 찾기, 달력에 넣기, 오실 수 있나요, 마음 전하실 곳. 상태는 default, replied, account-open, changed, ended, loading, offline, error. 바뀐 것을 맨 위에 쓴다.",
      source: 'mobile/InvitationCard.tsx',
      Demo: InvitationCardDemo,
    },
    {
      id: "guest-list",
      name: "손님 명단",
      english: "Guest list",
      description: "밥과 자리를 몇 명분 준비할지 안다.",
      behavior: ["집이 아니라 사람 수로 센다.", "답이 없는 사람은 온다고 세지 않고 \"5~10명분\"처럼 폭으로 쓴다.", "답을 바꾸면 수도 바로 바뀐다.", "묻기는 하루에 한 번이다."],
      specs: [{ value: "사람 수", label: "세는 것" }, { value: "폭", label: "답이 없을 때" }],
      a11y: ["고르기 이름에 손님을 넣는다.", "보기 버튼에 수를 넣는다.", "바뀐 답을 알린다."],
      prompt: "손님 명단(Guest list): 밥 몇 명분, 보기 고르기, 손님마다 쪽·사람 수·답, 답 없는 집에 묻기, 손님 넣기. 상태는 default, filtered, asked, adding, invalid, all-replied, loading, empty, offline, error. 폭으로 쓴다.",
      source: 'mobile/GuestList.tsx',
      Demo: GuestListDemo,
    },
    {
      id: "table-plan",
      name: "자리 짜기",
      english: "Table plan",
      description: "식탁마다 누가 앉을지 정한다.",
      behavior: ["손님을 고르고 식탁을 고르는 두 걸음이다.", "넘치면 몇 자리가 모자라는지 쓰고 막는다.", "떨어져 앉을 사람은 알리기만 한다.", "식구는 나누지 않는다.", "바꾼 것은 되돌릴 수 있다."],
      specs: [{ value: "손님, 그다음 식탁", label: "앉히는 법" }, { value: "막고 까닭", label: "넘칠 때" }],
      a11y: ["끌지 않고 눌러서 옮긴다.", "식탁마다 앉은 수를 글로 쓴다.", "옮긴 뒤 제목으로 초점을 옮긴다."],
      prompt: "자리 짜기(Table plan): 자리를 못 정한 손님, 식탁마다 앉은 수와 남은 자리, 앉히기, 빼기, 떨어져 앉기, 되돌리기. 상태는 default, guest-selected, table-full, has-clash, undone, all-seated, loading, error. 모자란 자리를 쓴다.",
      source: 'mobile/TablePlan.tsx',
      Demo: TablePlanDemo,
    },
    {
      id: "gift-ledger",
      name: "부조 장부",
      english: "Gift ledger",
      description: "고마운 사람을 빠뜨리지 않고 적는다.",
      behavior: ["이름과 금액, 받은 길만 묻는다.", "금액은 한 번에 가릴 수 있고 가리면 읽어 주지도 않는다.", "많이 낸 차례로 세우지 않는다.", "얼마가 알맞은지 말하지 않는다.", "적은 뒤 이름 칸으로 돌아가 이어 적는다."],
      specs: [{ value: "가릴 수 있음", label: "금액" }, { value: "하지 않음", label: "줄 세우기" }],
      a11y: ["금액 가리기는 눌림 상태로 알린다.", "지우기 이름에 사람을 넣는다.", "빠진 칸으로 초점을 옮긴다."],
      prompt: "부조 장부(Gift ledger): 사람 수와 더한 값, 금액 가리기, 봉투·계좌·화환, 누가, 얼마, 적기, 적은 것, 전에 주고받은 것, 지우기, 되돌리기. 상태는 default, amounts-hidden, invalid, added, removed, undone, loading, empty, offline, error. 금액을 가릴 수 있게 한다.",
      source: 'mobile/GiftLedger.tsx',
      Demo: GiftLedgerDemo,
    },
    {
      id: "obituary-notice",
      name: "부고 알림",
      english: "Obituary notice",
      description: "슬픈 소식을 차분히 알리고 위로를 전한다.",
      behavior: ["조용한 말과 꼭 필요한 것만 쓴다.", "빈소, 찾아가는 때, 발인을 먼저 둔다.", "받지 않는 것을 쓴다.", "글은 누가 보는지 쓴다.", "움직임, 축하 색, 느낌표를 쓰지 않는다.", "부고를 흉내 낸 문자를 조심하라고 쓴다."],
      specs: [{ value: "조용하게", label: "말과 움직임" }, { value: "누가 보는지", label: "위로의 글" }],
      a11y: ["때와 장소는 글로 쓴다.", "글을 열면 칸으로 초점을 옮긴다.", "남긴 글은 고칠 수 있다."],
      prompt: "부고 알림(Obituary notice): 돌아가신 분, 가족, 빈소, 찾아오는 때, 발인, 꽃, 길 찾기, 전화하기, 위로의 글, 마음 전하실 곳. 상태는 default, writing, invalid, sent, account-open, ended, loading, offline, error. 받지 않는 것을 쓴다.",
      source: 'mobile/ObituaryNotice.tsx',
      Demo: ObituaryNoticeDemo,
    },
    {
      id: "wedding-budget",
      name: "결혼 예산",
      english: "Wedding budget",
      description: "정한 돈, 계약한 돈, 낸 돈을 나눠 본다.",
      behavior: ["다음에 낼 돈과 날을 맨 위에 둔다.", "계약하지 않은 것은 정한 돈으로 셌다고 쓴다.", "넘은 돈은 얼마인지 쓰고 나무라지 않는다.", "냈다고 적기 전에 묻고, 돈이 나가지 않는다고 쓴다."],
      specs: [{ value: "날과 돈", label: "맨 위" }, { value: "묻고 적음", label: "냈어요" }],
      a11y: ["버튼 이름에 일을 넣는다.", "적은 뒤 제목으로 초점을 옮긴다.", "넘었는지는 글로 쓴다."],
      prompt: "결혼 예산(Wedding budget): 다음에 낼 돈과 날, 쓰기로 한 돈, 셈한 돈, 낸 돈, 일마다 남은 돈, 냈어요, 되돌리기. 상태는 default, over-plan, confirming, paid, undone, loading, error. 계약한 돈과 낸 돈을 가른다.",
      source: 'mobile/WeddingBudget.tsx',
      Demo: WeddingBudgetDemo,
    },
    {
      id: "ceremony-order",
      name: "식순",
      english: "Ceremony order",
      description: "식을 때맞춰 끝내고 다음에 할 일을 안다.",
      behavior: ["차례를 바꾸면 때를 다시 셈한다.", "식장을 쓰는 시간을 넘으면 몇 분인지 쓴다.", "식이 시작되면 지금과 다음만 크게 보인다.", "저절로 넘기지 않고 사람이 넘긴다."],
      specs: [{ value: "다시 셈함", label: "때" }, { value: "지금과 다음", label: "식을 할 때" }],
      a11y: ["앞으로와 뒤로 버튼 이름에 차례를 넣는다.", "옮긴 뒤 초점이 그 차례를 따라간다.", "지금 차례가 바뀌면 읽는다."],
      prompt: "식순(Ceremony order): 시작과 끝나는 때, 남는 시간, 차례마다 때·사람·몇 분, 앞으로·뒤로, 식 시작하기, 지금과 다음. 상태는 planned, over-time, moved, live, last, finished, loading, error. 다음 사람을 함께 쓴다.",
      source: 'mobile/CeremonyOrder.tsx',
      Demo: CeremonyOrderDemo,
    },
    {
      id: "thanks-notes",
      name: "고마운 인사",
      english: "Thank-you notes",
      description: "받은 마음에 맞춰 빠짐없이 인사한다.",
      behavior: ["받은 것과 왔는지에 맞춰 글을 만든다.", "한 명씩 읽고 보낸다.", "금액을 글에 넣지 않는다.", "고쳐 쓸 수 있고, 말투를 바꾸면 새로 쓴다고 미리 알린다.", "보내면 다음 사람으로 간다."],
      specs: [{ value: "한 명씩", label: "보내는 법" }, { value: "넣지 않음", label: "금액" }],
      a11y: ["말투는 눌림 상태로 알린다.", "보내기 이름에 사람을 넣는다.", "보낸 뒤 제목으로 초점을 옮긴다."],
      prompt: "고마운 인사(Thank-you notes): 인사할 사람 수, 사람마다 받은 것과 왔는지, 높임말과 친한 말, 보낼 글, 보내기. 상태는 default, writing, edited, sent, all-sent, loading, offline, error. 읽고 보내게 한다.",
      source: 'mobile/ThanksNotes.tsx',
      Demo: ThanksNotesDemo,
    },
  ],
} satisfies KitGroup;
