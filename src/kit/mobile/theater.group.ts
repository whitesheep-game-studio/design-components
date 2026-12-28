import type { KitGroup } from '../types';
import { Demo as ShowBoardDemo } from './ShowBoard';
import { Demo as HallTurnoverDemo } from './HallTurnover';
import { Demo as SeatFaultDemo } from './SeatFault';
import { Demo as LateEntryDemo } from './LateEntry';
import { Demo as ShowStopDemo } from './ShowStop';
import { Demo as CueSheetDemo } from './CueSheet';
import { Demo as AccessSeatingDemo } from './AccessSeating';
import { Demo as HallClearDemo } from './HallClear';

// 영화관·공연장: WSDS 1.37.0 명세 예제.
export default {
  platform: 'mobile',
  group: '영화관·공연장',
  order: 111,
  items: [
    {
      id: "show-board",
      name: "상영 현황판",
      english: "Show board",
      description: "늦어진 관과 치우지 못한 관을 먼저 챙긴다.",
      behavior: ["손이 필요한 관을 맨 위에 두고 그 수를 제목으로 쓴다.", "치우기를 마치지 않은 관에는 입장 시작 버튼을 두지 않는다.", "늦어지면 새로 시작하는 때와 까닭을 쓰고, 손님에게 알리기 전이면 알리지 않았다고 쓴다.", "새 때를 모르면 모른다고 쓴다.", "관마다 다음에 할 일은 하나만 둔다."],
      specs: [{ value: "손이 필요한 관", label: "맨 위" }, { value: "치우는 중", label: "입장 버튼 없음" }],
      a11y: ["관 이름, 작품, 상태를 이어 읽는다.", "바뀐 상태를 조용히 알린다."],
      prompt: "상영 현황판(Show board): 손이 필요한 관, 관 이름과 작품, 시작과 끝나는 때, 입장 전과 입장과 상영과 치우는 중, 늦어진 까닭, 알렸는지, 입장 시작하기. 상태는 default, needs-hands, late, late-told, not-ready, entering, showing, stopped, loading, empty, offline, error. 손이 필요한 관을 먼저 보인다.",
      source: 'mobile/ShowBoard.tsx',
      Demo: ShowBoardDemo,
    },
    {
      id: "hall-turnover",
      name: "다음 회차 준비",
      english: "Hall turnover",
      description: "어질러지거나 고장 난 자리에 손님이 앉지 않는다.",
      behavior: ["볼 것마다 했는지 못 했는지 고른다.", "모두 했다는 버튼을 두지 않는다.", "하나라도 못 했으면 입장해도 된다는 말 대신 미뤄 달라는 말을 보낸다.", "못 한 까닭을 쓰게 한다.", "두고 간 물건은 자리와 함께 적고 주인을 짐작하지 않는다.", "비상구 앞이 비었는지 꼭 본다.", "남은 때로 재촉하지 않는다."],
      specs: [{ value: "못 한 것", label: "까닭과 함께" }, { value: "하나라도 못 하면", label: "입장을 미룸" }],
      a11y: ["볼 것의 이름을 묶음 이름으로 읽는다.", "보낼 말이 바뀌면 버튼 이름으로 알린다."],
      prompt: "다음 회차 준비(Hall turnover): 다음 입장까지 남은 때, 볼 것 목록, 했음과 못 함, 못 한 까닭, 두고 간 물건과 자리, 입장 알리기와 미루기. 상태는 default, partly-done, cannot-do, note-missing, thing-found, ready-sent, hold-sent, failed, offline. 못 한 것이 있으면 입장을 미룬다.",
      source: 'mobile/HallTurnover.tsx',
      Demo: HallTurnoverDemo,
    },
    {
      id: "seat-fault",
      name: "고장 난 자리 막기",
      english: "Seat fault",
      description: "고장 난 자리에 손님이 오지 않는다.",
      behavior: ["고장 모양을 고르면 그 자리를 더 팔지 않는다.", "이미 판 회차를 때와 함께 모두 보이고 하나씩 자리를 정한다.", "함께 온 사람과 떨어지면 떨어진다고 쓴다.", "더 싼 자리로 바꾸면 돌려줄 값을 쓴다.", "앱이 바꿀 자리를 미리 고르지 않는다.", "정하지 못하면 입구에서 만나 정하기를 고른다.", "손님 이름은 다 쓰지 않는다."],
      specs: [{ value: "이미 산 손님", label: "하나씩 정함" }, { value: "일행과 떨어지면", label: "그렇다고 씀" }],
      a11y: ["회차마다 한 묶음으로 읽는다.", "떨어진 자리인지 글로 쓴다."],
      prompt: "고장 난 자리 막기(Seat fault): 자리와 고장 모양, 막기, 오늘 이 자리를 산 회차, 함께 온 사람, 바꿀 자리, 입구에서 정하기, 알리기. 상태는 default, no-kind, nobody-sold, sold, choice-missing, blocked, failed, offline. 이미 산 손님을 빠짐없이 보인다.",
      source: 'mobile/SeatFault.tsx',
      Demo: SeatFaultDemo,
    },
    {
      id: "late-entry",
      name: "늦은 손님 들이기",
      english: "Late entry",
      description: "공연을 끊지 않고 늦은 손님도 덜 놓친다.",
      behavior: ["지금 들어갈 수 있는지를 제목으로 쓴다.", "못 들어가면 다음 때와 기다릴 곳을 함께 쓴다.", "남은 분은 어림이라고 쓴다.", "들어가서 먼저 앉을 자리와 제자리로 가는 때를 알린다.", "늦은 까닭을 묻거나 꾸짖지 않는다.", "더 들어갈 때가 없으면 먼저 말하고 할 수 있는 것을 쓴다.", "들어갈 때가 되기 전에는 들여보내기 버튼을 두지 않는다."],
      specs: [{ value: "다음에 들어갈 때", label: "제목으로" }, { value: "늦은 까닭", label: "묻지 않음" }],
      a11y: ["들어갈 수 있게 되면 조용히 알린다.", "기다리는 묶음은 이름과 사람 수로 읽는다."],
      prompt: "늦은 손님 들이기(Late entry): 지금 들어갈 수 있는지, 다음에 들어갈 때, 기다릴 곳, 먼저 앉을 자리, 제자리로 가는 때, 기다리는 손님, 들여보내기. 상태는 default, wait-next, open-now, group-added, entered, no-more-entry, time-unknown, offline. 다음 때와 기다릴 곳을 함께 말한다.",
      source: 'mobile/LateEntry.tsx',
      Demo: LateEntryDemo,
    },
    {
      id: "show-stop",
      name: "상영이 멈췄을 때",
      english: "Show stop",
      description: "어두운 데서 까닭을 모른 채 기다리지 않는다.",
      behavior: ["까닭을 고르면 손님에게 읽을 말을 크게 보인다.", "까닭을 모르면 모른다고 읽는다.", "언제 다시 할지 모르면 때를 지어내지 않고 다음에 다시 말할 때를 말한다.", "말하기 전에는 다시 시작하거나 그만하는 버튼을 두지 않는다.", "연기나 불이면 읽을 말 대신 관 비우기로 바로 간다.", "돌려주는 규칙은 앱이 넘긴 글을 그대로 보인다.", "이 화면은 영사기나 불을 움직이지 않는다."],
      specs: [{ value: "읽을 말", label: "크게 한 덩이" }, { value: "까닭을 모르면", label: "모른다고 읽음" }],
      a11y: ["읽을 말은 큰 글로 한 덩이로 읽는다.", "단계가 바뀌면 제목으로 초점을 옮긴다."],
      prompt: "상영이 멈췄을 때(Show stop): 멈춘 때, 까닭 고르기, 읽을 말, 불 켜기, 말했다고 남기기, 다시 시작과 그만하기, 돌려주는 규칙, 내보내기. 상태는 default, no-reason, words-ready, told, resumed, ended, danger, reason-unknown, offline. 모르면 모른다고 말한다.",
      source: 'mobile/ShowStop.tsx',
      Demo: ShowStopDemo,
    },
    {
      id: "cue-sheet",
      name: "무대 신호표",
      english: "Cue sheet",
      description: "조명과 소리와 무대가 같은 때에 움직인다.",
      behavior: ["다음 신호 하나를 크게 보이고 그다음 신호를 작게 보인다.", "준비를 부른 뒤에만 시작을 부를 수 있다.", "대답이 없는 팀은 이름으로 보이고 시작을 막지는 않는다.", "부른 신호는 되돌릴 수 없으니 불렀다고 남긴다.", "건너뛴 것은 건너뛰었다고 남긴다.", "모두 멈추기는 늘 같은 자리에 둔다.", "이 화면은 조명이나 무대를 움직이지 않는다."],
      specs: [{ value: "시작", label: "준비 다음에만" }, { value: "모두 멈추기", label: "늘 같은 자리" }],
      a11y: ["번호, 팀, 할 일, 대사 차례로 읽는다.", "공연 중에는 소리로 알리지 않고 글로만 바꾼다."],
      prompt: "무대 신호표(Cue sheet): 지금 신호 번호와 할 일, 때가 되는 대사, 맡은 팀, 준비 부르기, 팀의 대답, 시작 부르기, 건너뛰기, 모두 멈추기. 상태는 default, standby, answer-missing, called, skipped, held, last-called, loading, empty, offline, error. 준비 다음에 시작을 둔다.",
      source: 'mobile/CueSheet.tsx',
      Demo: CueSheetDemo,
    },
    {
      id: "access-seating",
      name: "편한 자리 찾기",
      english: "Access seating",
      description: "도착해서야 못 앉는 일을 막는다.",
      behavior: ["무엇이 필요한지만 묻고 어디가 불편한지, 진단이 무엇인지 묻지 않는다.", "휠체어에 탄 채 보기와 의자로 옮겨 앉기를 갈라 묻는다.", "자리마다 맞는 것과 모자란 것을 함께 쓴다.", "모자란 자리를 맞는다고 하지 않는다.", "함께 온 사람과 나란히 앉는 자리를 먼저 보인다.", "맞는 자리가 없으면 없다고 쓰고 다른 회차를 보인다.", "증명 서류를 이 화면에서 올리게 하지 않는다."],
      specs: [{ value: "묻는 것", label: "필요한 것만" }, { value: "모자란 점", label: "자리 옆에 씀" }],
      a11y: ["고른 것이 바뀌면 맞는 자리 수를 조용히 알린다.", "모자란 것은 색과 함께 글로 쓴다."],
      prompt: "편한 자리 찾기(Access seating): 필요한 것 고르기, 함께 오는 사람 수, 맞는 자리와 모자란 것, 가는 길, 빌릴 것, 자리 잡기. 상태는 default, no-need, seats-shown, partly-fits, none-fits, no-seat-picked, booked, failed, offline. 필요한 것만 묻는다.",
      source: 'mobile/AccessSeating.tsx',
      Demo: AccessSeatingDemo,
    },
    {
      id: "hall-clear",
      name: "관 비우기",
      english: "Hall clear",
      description: "남은 사람이 있는지 모른 채 비었다고 하지 않는다.",
      behavior: ["119 전화를 가장 크게 맨 위에 둔다.", "앱이 신고했다고 쓰지 않고 사람이 전화했다고 누른 때를 쓴다.", "전화할 때 말할 주소와 층을 옆에 쓴다.", "막힌 문은 막혔다고 쓰고 다른 문을 가리킨다.", "승강기는 쓰지 않는다고 쓴다.", "구역마다 눈으로 보고 빈 것인지 사람이 남았는지 고른다.", "못 들어간 구역은 못 봤다고 남긴다.", "모두 비었다고 앱이 말하지 않는다.", "다시 들어가라고 하지 않는다.", "인터넷이 끊겨도 쓸 수 있다."],
      specs: [{ value: "119 전화", label: "맨 위에 가장 크게" }, { value: "못 본 구역", label: "못 봤다고 남김" }],
      a11y: ["119 버튼을 첫 초점에 둔다.", "남은 구역 수를 바로 알린다."],
      prompt: "관 비우기(Hall clear): 119 전화, 읽을 말, 쓸 수 있는 문과 막힌 문, 구역마다 본 결과, 도움이 필요한 사람의 자리, 소방대에 전할 말. 상태는 default, not-called, called, exit-blocked, zone-left, person-left, all-seen, handed-over, offline. 사람이 눈으로 본 것만 적는다.",
      source: 'mobile/HallClear.tsx',
      Demo: HallClearDemo,
    },
  ],
} satisfies KitGroup;
