import type { KitGroup } from '../types';
import { Demo as RoomBoardDemo } from './RoomBoard';
import { Demo as ArrivalDeskDemo } from './ArrivalDesk';
import { Demo as CleaningRoundDemo } from './CleaningRound';
import { Demo as GuestRequestDemo } from './GuestRequest';
import { Demo as RoomMoveDemo } from './RoomMove';
import { Demo as GuestFolioDemo } from './GuestFolio';
import { Demo as BreakfastCountDemo } from './BreakfastCount';
import { Demo as LostFoundDemo } from './LostFound';

// 호텔 운영: WSDS 1.33.0 명세 예제.
export default {
  platform: 'mobile',
  group: '호텔 운영',
  order: 106,
  items: [
    {
      id: "room-board",
      name: "객실 현황판",
      english: "Room status board",
      description: "손님을 덜 된 방으로 보내지 않는다.",
      behavior: ["손님이 있는지와 청소됐는지를 따로 쓴다.", "비었다고 되어 있는데 짐이 있는 것처럼 두 기록이 다르면 맨 위에 두고 사람이 가 보게 한다.", "곧 손님이 들어올 방을 먼저 보인다.", "바꾼 것은 누가 언제 했는지와 되돌리기를 준다.", "못 쓰는 방에는 까닭과 다시 쓸 날을 쓴다.", "손님 이름은 현황판에 쓰지 않는다."],
      specs: [{ value: "손님과 청소", label: "따로 씀" }, { value: "다르면", label: "사람이 확인" }],
      a11y: ["방 버튼은 \"503호, 손님 없음, 청소 전, 3시에 손님 옴\"으로 읽는다.", "색과 함께 글로 쓴다."],
      prompt: "객실 현황판(Room status board): 층, 방 번호와 종류, 손님 있음·없음, 청소 상태, 오늘 나가고 들어올 손님, 서로 다른 것, 상태 바꾸기, 못 쓰는 방. 상태는 default, filtered, mismatch, urgent, room-open, changed, undone, out-of-use, loading, offline, error. 두 상태를 따로 쓴다.",
      source: 'mobile/RoomBoard.tsx',
      Demo: RoomBoardDemo,
    },
    {
      id: "arrival-desk",
      name: "도착 손님 맞기",
      english: "Arrival desk",
      description: "줄을 짧게 하고 다른 사람 방을 주지 않는다.",
      behavior: ["이름이 같은 손님은 묵는 날과 전화번호 끝자리로 가른다.", "신분증은 봤다는 것만 남기고 번호와 사진을 담지 않는다.", "방이 덜 됐으면 준비될 때를 말하고 짐을 맡기게 한다.", "방 번호는 소리 내어 말하지 않고 적어 건네라고 알린다.", "예약을 못 찾아도 끝내지 않고 다른 이름과 예약 번호로 찾게 한다."],
      specs: [{ value: "신분증 번호", label: "담지 않음" }, { value: "방이 덜 되면", label: "때와 짐 맡기기" }],
      a11y: ["찾은 수를 조용히 알린다.", "열쇠를 준 뒤 이름 찾기 칸으로 초점을 돌린다."],
      prompt: "도착 손님 맞기(Arrival desk): 이름 찾기, 올 손님 목록, 묵는 날과 사람 수, 확인할 것, 줄 방과 준비됨, 부탁한 것, 열쇠 주기, 짐 맡기고 기다리기. 상태는 default, no-match, same-name, room-ready, room-not-ready, missing-check, no-reservation, checked-in, failed, offline. 신분증은 봤다는 것만 남긴다.",
      source: 'mobile/ArrivalDesk.tsx',
      Demo: ArrivalDeskDemo,
    },
    {
      id: "cleaning-round",
      name: "객실 청소 차례",
      english: "Cleaning round",
      description: "급한 방부터 하고 쉬는 손님을 깨우지 않는다.",
      behavior: ["손님이 곧 올 방을 앞에 둔다.", "나간 방과 이어 묵는 방은 할 일이 다르다.", "\"방해하지 마세요\"면 두드리지 않고 다시 볼 때를 정한다.", "오래 답이 없으면 책임자에게 알리게 한다.", "한 방에 몇 분 걸렸는지 재서 견주지 않는다.", "신호가 없어도 적고 이어지면 보낸다."],
      specs: [{ value: "곧 올 방", label: "먼저" }, { value: "방해하지 마세요", label: "두드리지 않음" }],
      a11y: ["다 했어요 버튼 이름에 방 번호를 넣는다.", "끝내면 다음 방 제목으로 초점을 옮긴다."],
      prompt: "객실 청소 차례(Cleaning round): 다음 방, 방마다 나감·이어 묵음, 할 일, 방해하지 마세요, 시작과 다 했어요, 문제 알리기, 남은 수. 상태는 default, do-not-disturb, in-progress, urgent, problem, linen-only, skipped, all-done, offline, failed. 급한 까닭을 쓴다.",
      source: 'mobile/CleaningRound.tsx',
      Demo: CleaningRoundDemo,
    },
    {
      id: "guest-request",
      name: "손님 부탁",
      english: "Guest request",
      description: "전화하지 않고도 부탁하고 잊히지 않는다.",
      behavior: ["자주 하는 것은 한 번 눌러 고른다.", "돈이 드는 것은 보내기 전에 값을 쓴다.", "받았는지, 가는 중인지, 끝났는지를 가른다.", "늦으면 새로운 때를 먼저 알린다.", "못 하는 것은 까닭과 다른 길을 준다.", "급하게 아프거나 불이 나면 이 화면이 아니라 전화하라고 쓴다."],
      specs: [{ value: "돈이 들면", label: "보내기 전에" }, { value: "늦으면", label: "새 때를 먼저" }],
      a11y: ["수를 바꾸면 이름과 함께 읽는다.", "상태가 바뀔 때만 조용히 알린다."],
      prompt: "손님 부탁(Guest request): 자주 하는 부탁, 수, 언제, 문 앞에 두기, 값이 드는지, 보낸 부탁과 걸리는 때, 거두기, 전화하기. 상태는 default, chosen, invalid, sending, accepted, on-the-way, done, delayed, declined, failed, offline. 값을 먼저 쓴다.",
      source: 'mobile/GuestRequest.tsx',
      Demo: GuestRequestDemo,
    },
    {
      id: "room-move",
      name: "방 옮기기",
      english: "Room move",
      description: "옛 방에 짐이나 돈 셈이 남지 않는다.",
      behavior: ["지금 방과 새 방을 나란히 두고 다른 것만 표시한다.", "호텔 탓이면 더 받지 않는 것을 처음 값으로 둔다.", "아침밥, 부탁, 방에 단 돈이 따라가는지 하나씩 쓴다.", "옮긴 뒤 옛 열쇠가 멈췄는지와 옛 방 청소를 확인하게 한다.", "손님이 좋다고 한 것을 확인하고 바꾼다."],
      specs: [{ value: "다른 것만", label: "표시함" }, { value: "옛 열쇠", label: "멈췄는지" }],
      a11y: ["나란히 놓은 것은 \"침대, 지금 하나, 새 방 둘, 다름\"으로 읽는다.", "옮긴 뒤 할 일의 제목으로 초점을 옮긴다."],
      prompt: "방 옮기기(Room move): 지금 방과 새 방, 옮기는 까닭, 값이 달라지는지, 따라가는 것, 짐 옮기기, 언제, 옮긴 뒤 할 일. 상태는 default, price-up, no-change, not-ready, no-room, confirming, moved, old-key-left, failed, offline. 따라가는 것을 쓴다.",
      source: 'mobile/RoomMove.tsx',
      Demo: RoomMoveDemo,
    },
    {
      id: "guest-folio",
      name: "머문 값 계산서",
      english: "Guest folio",
      description: "나갈 때 모르는 돈에 놀라지 않는다.",
      behavior: ["낼 돈을 먼저 쓰고 날마다 무엇에 썼는지 연다.", "카드에 맡아 둔 돈은 낸 돈이 아니라고 가르고 언제 풀리는지 쓴다.", "모르는 돈은 그 줄에서 바로 물어보고, 묻는 동안 그 돈은 빼고 낼 수 있다.", "회사와 내가 나눠 낼 수 있다.", "방 번호와 이름을 가린 채 화면을 돌려 보여 줄 수 있다."],
      specs: [{ value: "맡아 둔 돈", label: "낸 돈과 다름" }, { value: "모르는 돈", label: "빼고 내기" }],
      a11y: ["돈은 부호를 말로 읽는다.", "물어보는 줄은 상태를 글로 붙인다."],
      prompt: "머문 값 계산서(Guest folio): 낼 돈, 날마다 쓴 것, 먼저 낸 돈, 맡아 둔 돈, 나눠 내기, 이건 아니에요, 내기, 영수증. 상태는 default, disputed, split, deposit-held, zero-due, paying, paid, late-charge, failed, offline. 맡아 둔 돈을 가른다.",
      source: 'mobile/GuestFolio.tsx',
      Demo: GuestFolioDemo,
    },
    {
      id: "breakfast-count",
      name: "아침밥 손님 세기",
      english: "Breakfast count",
      description: "음식을 모자라거나 버리지 않게 한다.",
      behavior: ["방에 몇 명이 묵고 몇 명이 왔는지 함께 쓴다.", "밥이 들어 있지 않은 손님에게는 조용히 값을 알리고 방에 달지 따로 낼지 고르게 한다.", "더 온 사람은 막지 않고 값을 알린다.", "못 먹는 것은 손님이 알려 준 대로만 쓰고 음식이 괜찮다고 말하지 않는다.", "남은 수로 음식을 더 만들지 정하게 돕는다."],
      specs: [{ value: "더 온 사람", label: "막지 않음" }, { value: "못 먹는 것", label: "손님 말대로" }],
      a11y: ["센 뒤 \"503호 두 명, 모두 41명 옴\"을 한 번 알린다.", "찾기 칸으로 초점을 돌린다."],
      prompt: "아침밥 손님 세기(Breakfast count): 오늘 먹을 수 있는 사람, 온 사람, 남은 사람, 방으로 찾기, 몇 명 왔는지, 포함·따로 냄, 못 먹는 것, 붐비는 때. 상태는 default, included, not-included, more-than-booked, already-came, allergy, busy, closed, offline, error. 온 수와 남은 수를 함께 쓴다.",
      source: 'mobile/BreakfastCount.tsx',
      Demo: BreakfastCountDemo,
    },
    {
      id: "lost-found",
      name: "두고 간 물건",
      english: "Lost and found",
      description: "잃어버리거나 다른 사람에게 주지 않는다.",
      behavior: ["찾는 사람에게 사진을 먼저 보이지 않고 생김새를 말하게 해 맞춰 본다.", "손님 방에서 나온 것은 먼저 전화하지 않고 정한 길로 조용히 알린다.", "지갑이나 폰은 안을 뒤지지 않고 봉투에 넣는다.", "맡는 기한은 앱이 넘기고 지나면 어떻게 하는지 쓴다.", "넘긴 물건도 지우지 않고 어디로 갔는지 남긴다."],
      specs: [{ value: "사진은", label: "먼저 안 보임" }, { value: "넘긴 것도", label: "남김" }],
      a11y: ["물건은 \"검은 우산, 12월 26일, 로비, 맡아 둠\"으로 읽는다.", "넣은 뒤 그 줄로 초점을 옮긴다."],
      prompt: "두고 간 물건(Lost and found): 찾은 물건과 곳, 날, 둔 자리, 맡는 기한, 찾는 사람의 말, 맞는지 확인, 보내기·찾아가기, 경찰에 넘기기. 상태는 default, adding, invalid, asked, matched, not-matched, sent, collected, due-soon, handed-over, empty, offline, error. 생김새를 물어 맞춘다.",
      source: 'mobile/LostFound.tsx',
      Demo: LostFoundDemo,
    },
  ],
} satisfies KitGroup;
