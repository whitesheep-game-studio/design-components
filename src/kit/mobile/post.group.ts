import type { KitGroup } from '../types';
import { Demo as ParcelIntakeDemo } from './ParcelIntake';
import { Demo as GoodsAskDemo } from './GoodsAsk';
import { Demo as WrapLookDemo } from './WrapLook';
import { Demo as AddressReadDemo } from './AddressRead';
import { Demo as OverseasSlipDemo } from './OverseasSlip';
import { Demo as HeldMailDemo } from './HeldMail';
import { Demo as LostParcelDemo } from './LostParcel';
import { Demo as BulkDropDemo } from './BulkDrop';

// 우체국·택배 접수: WSDS 1.39.0 명세 예제.
export default {
  platform: 'mobile',
  group: '우체국·택배 접수',
  order: 113,
  items: [
    {
      id: "parcel-intake",
      name: "소포 접수하기",
      english: "Parcel intake",
      description: "값이 왜 그런지 알고 필요한 만큼만 낸다.",
      behavior: ["무게와 크기를 재기 전에는 값을 말하지 않는다.", "무게와 크기 가운데 어느 것으로 값이 정해졌는지 쓴다.", "가장 싼 방법을 맨 앞에 두고, 비싼 방법을 미리 골라 두지 않는다.", "덧붙이는 것도 미리 켜 두지 않는다.", "닿는 날은 보통 닿는 날이라고 쓰고 약속하지 않는다.", "너무 무겁거나 크면 몇이나 넘는지와 나눠 담는 길을 말한다.", "물건 값이 물어 주는 값보다 크면 차이를 알린다.", "값과 한도는 앱이 넘긴다."],
      specs: [{ value: "가장 싼 방법", label: "맨 앞" }, { value: "닿는 날", label: "약속하지 않음" }],
      a11y: ["방법마다 이름, 닿는 날, 값을 이어 읽는다.", "더한 값이 바뀌면 조용히 알린다."],
      prompt: "소포 접수하기(Parcel intake): 무게와 크기, 어느 것으로 값이 정해졌는지, 보내는 방법마다 닿는 날과 값, 덧붙이는 것과 값, 물건 값 묻기, 모두 더한 값, 접수하기, 접수 번호. 상태는 default, not-measured, by-size, too-heavy, no-method, picked, accepted, failed, offline. 가장 싼 방법부터 보인다.",
      source: 'mobile/ParcelIntake.tsx',
      Demo: ParcelIntakeDemo,
    },
    {
      id: "goods-ask",
      name: "보낼 수 없는 것 묻기",
      english: "Goods ask",
      description: "싣고 가다 불이 나거나 돌아오지 않는다.",
      behavior: ["어려운 이름 대신 집에 있는 물건 이름으로 묻는다.", "손님이 하나씩 대답하고 미리 골라 두지 않는다.", "있다고 하면 까닭을 쓰고, 보낼 수 없는 것과 다르게 싸면 되는 것을 나눠 말한다.", "잘 모르겠다고 하면 함께 보거나 물어보고, 그대로 받지 않는다.", "뺐다고 하면 그것만 다시 고친다.", "상자를 마음대로 열지 않고 손님에게 열어 달라고 한다.", "손님을 의심하는 말을 쓰지 않는다.", "목록은 앱이 넘긴다."],
      specs: [{ value: "까닭", label: "함께 씀" }, { value: "잘 모르겠으면", label: "받지 않음" }],
      a11y: ["묻는 것과 대답을 한 묶음으로 읽는다.", "막히면 까닭을 바로 읽는다."],
      prompt: "보낼 수 없는 것 묻기(Goods ask): 무엇이 들었는지, 물을 것과 대답, 보낼 수 없는 까닭, 다르게 보내는 길, 꺼낼 것, 접수 이어 가기. 상태는 default, question-left, all-clear, blocked, special-way, unsure, taken-out, offline. 있는 물건 이름으로 묻는다.",
      source: 'mobile/GoodsAsk.tsx',
      Demo: GoodsAskDemo,
    },
    {
      id: "wrap-look",
      name: "포장 살피기",
      english: "Wrap look",
      description: "깨지고 나서 다투지 않는다.",
      behavior: ["살필 곳을 상자 그림의 번호와 목록에 같은 차례로 보인다.", "약한 곳마다 무엇을 더 하면 되는지 한 가지로 쓴다.", "고친 것은 고쳤다고 남긴다.", "고치지 않고 보내겠다고 하면 무엇을 알렸는지 남기고 손님이 고르게 한다.", "새거나 다른 소포를 상하게 하는 것은 고쳐야만 받는다.", "살폈다고 깨지지 않는다고 하지 않는다.", "포장재를 사라고 밀지 않고 값을 함께 쓴다."],
      specs: [{ value: "약한 곳", label: "고치는 방법과 함께" }, { value: "새는 것", label: "고쳐야 받음" }],
      a11y: ["그림의 번호를 목록에서 글로 읽는다.", "고르면 남은 곳 수를 알린다."],
      prompt: "포장 살피기(Wrap look): 상자 그림과 살필 곳, 곳마다 괜찮음·고침, 고치는 방법, 다시 싸기, 그대로 보내기와 알린 것, 접수 이어 가기. 상태는 default, place-left, all-good, weak-found, fixed, sent-as-is, not-accepted, offline. 무엇을 더 하면 되는지 쓴다.",
      source: 'mobile/WrapLook.tsx',
      Demo: WrapLookDemo,
    },
    {
      id: "address-read",
      name: "주소 맞춰 보기",
      english: "Address read-back",
      description: "엉뚱한 집으로 가거나 돌아오지 않는다.",
      behavior: ["소리 내어 읽지 않고 손님 쪽 화면이나 종이로 함께 본다.", "한 줄씩 맞는지 고르고, 다 맞기 전에는 붙이는 종이를 뽑지 않는다.", "동이나 호가 비면 비었다고 쓰고 없는 집이면 없다고 고르게 한다.", "비슷한 주소가 둘이면 앱이 고르지 않고 손님이 고른다.", "고친 줄만 다시 맞춰 본다.", "한 번에 가릴 수 있다.", "다 끝나면 주소를 화면에서 지운다."],
      specs: [{ value: "비슷한 주소가 둘", label: "손님이 고름" }, { value: "끝난 뒤", label: "주소를 지움" }],
      a11y: ["줄 이름과 값을 이어 읽는다.", "가렸을 때는 가렸다고만 읽는다."],
      prompt: "주소 맞춰 보기(Address read-back): 받는 분 이름·주소·동과 호·전화, 줄마다 맞아요·고쳐요, 빠진 것, 비슷한 주소 고르기, 다른 사람에게 안 보이게, 이대로 붙이기. 상태는 default, line-left, missing-unit, two-matches, fixing, all-right, printed, hidden, offline. 비슷한 주소는 손님이 고른다.",
      source: 'mobile/AddressRead.tsx',
      Demo: AddressReadDemo,
    },
    {
      id: "overseas-slip",
      name: "해외 소포 신고서",
      english: "Overseas slip",
      description: "다른 나라 세관에서 멈추거나 돌아오지 않는다.",
      behavior: ["든 것마다 한 줄씩 적고 한 상자로 묶어 적지 않는다.", "옷, 선물, 음식처럼 뭉뚱그린 이름이면 무엇을 더 적으면 되는지 보기를 준다.", "영어 이름은 앱이 넣어 주되 손님이 고칠 수 있다.", "판 물건을 선물이라고 적게 돕지 않는다.", "값을 낮춰 적으라고 하지 않는다.", "적은 무게가 잰 무게보다 크면 알린다.", "받는 나라에서 막는 것은 그 줄에 쓴다.", "세금이 나올 수 있고 받는 분이 낼 수 있다고 알리되 얼마인지 말하지 않는다.", "적은 것이 사실이라는 확인은 손님이 한다."],
      specs: [{ value: "이름", label: "한 줄에 하나" }, { value: "사실 확인", label: "손님이 함" }],
      a11y: ["줄마다 이름, 수, 무게, 값 차례로 읽는다.", "뭉뚱그린 이름은 칸의 설명으로 읽는다."],
      prompt: "해외 소포 신고서(Overseas slip): 보내는 나라, 든 것마다 이름·영어 이름·수·무게·값, 뭉뚱그린 이름 알림, 선물·판매·견본, 모두 더한 값과 무게, 받는 나라에서 막는 것, 손님 확인, 내기. 상태는 default, empty, vague-name, name-missing, weight-over, blocked-there, checked, sent, failed, offline. 한 줄에 하나씩 적는다.",
      source: 'mobile/OverseasSlip.tsx',
      Demo: OverseasSlipDemo,
    },
    {
      id: "held-mail",
      name: "맡아 둔 우편 찾아 주기",
      english: "Held mail",
      description: "남의 우편을 내주지 않고 헛걸음도 줄인다.",
      behavior: ["돌려보내는 날이 가까운 것부터 보이고 남은 날을 함께 쓴다.", "본인인지 대신 왔는지 먼저 고른다.", "본 것만 표시하고 신분증 번호는 적지 않는다.", "맞지 않으면 내주는 버튼을 두지 않고 무엇을 가져오면 되는지 쓴다.", "보낸 곳은 본 뒤에만 보인다.", "겉이 상했으면 내주기 전에 알리고 받지 않을 수 있다고 말한다.", "없으면 없다고만 하지 않고 어디를 더 보는지 쓴다.", "맡아 두는 날은 앱이 넘긴다."],
      specs: [{ value: "돌려보내는 날", label: "가까운 것부터" }, { value: "맞지 않으면", label: "내주지 않음" }],
      a11y: ["우편마다 종류, 온 날, 남은 날을 이어 읽는다.", "내준 뒤에는 바로 알린다."],
      prompt: "맡아 둔 우편 찾아 주기(Held mail): 받는 분과 맡아 둔 것, 온 날과 돌려보내는 날, 누가 왔는지, 본 것, 상자 상태, 내주기, 더 맡아 두기, 못 찾음. 상태는 default, no-person, checking, agent, not-matched, last-day, damaged, handed-out, kept-longer, not-found, offline. 돌려보내는 날이 가까운 것부터.",
      source: 'mobile/HeldMail.tsx',
      Demo: HeldMailDemo,
    },
    {
      id: "lost-parcel",
      name: "없어지거나 깨진 소포",
      english: "Lost parcel",
      description: "어디에 말해야 할지 몰라 때를 놓치지 않는다.",
      behavior: ["마지막으로 찍힌 곳과 때를 먼저 보인다.", "찍힌 것이 없는 동안은 없어졌다고 하지 않고 찾고 있다고 쓴다.", "깨졌으면 상자와 속을 버리지 말라고 맨 먼저 말한다.", "물어 주는 한도와 신청하는 날까지를 신청하기 앞에 보인다.", "얼마를 받는다고 약속하지 않는다.", "보낸 분만 신청할 수 있으면 받은 분에게 그렇게 말하고 보낸 분에게 전할 글을 준다.", "안 된다고 하면 까닭과 다시 물을 곳을 쓴다.", "누구 잘못인지 정하지 않는다."],
      specs: [{ value: "깨진 것", label: "버리지 않기" }, { value: "받을 돈", label: "약속하지 않음" }],
      a11y: ["찍힌 곳은 때, 곳, 일 차례로 읽는다.", "진행이 바뀌면 조용히 알린다."],
      prompt: "없어지거나 깨진 소포(Lost parcel): 접수 번호, 마지막으로 찍힌 곳과 때, 안 왔는지 깨졌는지, 받기 전인지 뒤인지, 남겨 둘 것, 물건 값과 증거, 물어 주는 한도, 신청하는 날까지, 신청하기, 진행. 상태는 default, no-kind, searching, damaged, not-yet-late, claim-ready, claimed, found, paid, refused, failed, offline. 버리지 말 것을 먼저 말한다.",
      source: 'mobile/LostParcel.tsx',
      Demo: LostParcelDemo,
    },
    {
      id: "bulk-drop",
      name: "여러 개 한꺼번에 맡기기",
      english: "Bulk drop",
      description: "맡긴 것과 받은 것이 어긋나지 않는다.",
      behavior: ["적은 수와 찍은 수를 나란히 크게 보인다.", "안 찍힌 것은 번호와 받는 곳을 보여 찾게 한다.", "두 번 찍어도 하나로 센다.", "목록에 없는 것은 섞지 않고 따로 둔다.", "모자라도 찍은 것만 넘길 수 있고 몇 개를 넘기는지 버튼에 쓴다.", "마감이 지나면 다음 차와 닿는 날이 달라질 수 있다고 먼저 말한다.", "넘긴 뒤에는 수와 때가 적힌 표를 두 곳이 같이 가진다.", "받는 분 이름은 목록에 쓰지 않는다."],
      specs: [{ value: "적은 수와 찍은 수", label: "나란히" }, { value: "목록에 없는 것", label: "따로" }],
      a11y: ["찍을 때마다 번호 끝자리와 수를 짧게 읽는다.", "어긋난 것은 묶음 이름으로 읽는다."],
      prompt: "여러 개 한꺼번에 맡기기(Bulk drop): 맡긴 곳, 적은 수와 찍은 수, 안 찍힌 것, 목록에 없는 것, 두 번 찍힌 것, 싣는 차와 마감, 여기까지 넘기기, 받은 표. 상태는 default, scanning, count-short, not-listed, twice, all-matched, after-closing, handed-over, failed, offline. 몇 개를 넘기는지 버튼에 쓴다.",
      source: 'mobile/BulkDrop.tsx',
      Demo: BulkDropDemo,
    },
  ],
} satisfies KitGroup;
