import type { KitGroup } from '../types';
import { Demo as PcSeatsDemo } from './PcSeats';
import { Demo as TimeTopupDemo } from './TimeTopup';
import { Demo as MinorHoursDemo } from './MinorHours';
import { Demo as SeatMoveDemo } from './SeatMove';
import { Demo as SeatTrayDemo } from './SeatTray';
import { Demo as PcFaultDemo } from './PcFault';
import { Demo as SeatResetDemo } from './SeatReset';
import { Demo as LongSitDemo } from './LongSit';

// PC방: WSDS 1.56.0 명세 예제.
export default {
  platform: 'mobile',
  group: 'PC방',
  order: 130,
  items: [
    {
      id: "pc-seats",
      name: "자리 현황",
      english: "PC seats",
      description: "부른 손님을 놓치지 않는다.",
      behavior: ["자리를 가게에 놓인 줄대로 그리고 번호와 상태를 글자로도 쓴다.", "부른 자리, 고장, 곧 끝나는 자리, 치울 자리의 차례로 먼저 할 일을 하나만 크게 보인다.", "같은 일이면 오래 기다린 자리가 먼저다.", "자리를 누르면 그 자리에서 할 수 있는 일만 보인다.", "치우지 않은 자리와 고장 난 자리는 빈자리로 세지 않는다.", "손님이 무엇을 하고 있는지와 화면은 보이지 않고 회원 이름도 지도에 쓰지 않는다.", "기다린 시간과 곧 끝남의 끝은 앱이 넘긴다."],
      specs: [{ value: "부른 자리와 고장이 함께면", label: "부른 자리가 먼저" }, { value: "치우지 않은 자리", label: "빈자리로 세지 않음" }],
      a11y: ["자리 번호와 상태, 남은 시간, 할 일을 이어 읽는다.", "색만으로 알리지 않는다."],
      prompt: "자리 현황(PC seats): 자리 지도, 자리 번호, 남은 시간, 비었음, 쓰는 중, 곧 끝남, 부름, 치울 자리, 고장, 먼저 할 일, 골라 보기, 누른 자리의 일. 상태는 default, selected, calling, ending-soon, to-clean, broken, filtered, full, none-left, failed, offline. 급한 자리를 하나 앞에 둔다.",
      source: 'mobile/PcSeats.tsx',
      Demo: PcSeatsDemo,
    },
    {
      id: "time-topup",
      name: "시간 넣기",
      english: "Time top-up",
      description: "더 비싼 요금을 모르고 고르지 않는다.",
      behavior: ["쓸 시간을 받으면 요금을 섞어 그 시간을 채우는 가장 싼 묶음을 보인다.", "더 긴 묶음이 같은 값이거나 더 싸면 그것을 고르고 그렇게 했다고 쓴다.", "넣기 전에 남은 시간을 더한 끝나는 때를 보인다.", "청소년 회원이고 끝나는 때가 정한 때를 넘으면 오늘 쓸 수 있는 시간과 남는 시간을 따로 쓴다.", "더 넣으라고 거듭 권하지 않는다.", "넣은 뒤 쓰지 않았으면 되돌리기를 보이고 쓰기 시작했으면 남은 시간의 환불을 직원에게 묻게 한다.", "요금과 정한 때는 앱이 넘긴다."],
      specs: [{ value: "긴 묶음이 더 싸면", label: "긴 묶음을 고름" }, { value: "쓰기 시작했으면", label: "되돌리기를 감춤" }],
      a11y: ["쓸 시간과 묶음, 낼 값, 끝나는 때를 이어 읽는다."],
      prompt: "시간 넣기(Time top-up): 쓸 시간, 남은 시간, 요금 이름과 값, 가장 싼 묶음, 조금 더 내면, 끝나는 때, 밤 10시 알림, 낼 값, 넣기, 되돌리기. 상태는 default, cheapest, more-for-less, past-ten, member, guest, paid, undone, used-no-undo, failed, offline. 끝나는 때를 함께 보인다.",
      source: 'mobile/TimeTopup.tsx',
      Demo: TimeTopupDemo,
    },
    {
      id: "minor-hours",
      name: "밤 10시 청소년",
      english: "Minor hours",
      description: "밤 10시에 갑자기 끄지 않는다.",
      behavior: ["정한 때까지 남은 시간과 아직 있는 청소년 자리를 보인다.", "삼십 분 전과 십 분 전에 자리로 가서 조용히 말하게 하고 가게 방송으로 번호를 부르지 않는다.", "말한 자리는 따로 표시한다.", "정한 때가 되면 남은 자리를 가장 앞에 두고 남은 시간은 없애지 않고 다음에 쓰게 남긴다.", "보호자가 함께 있다고 하면 보호자를 직접 보았는지 묻고 전화만으로는 넘기지 않는다.", "정한 때 뒤에 새로 온 손님은 신분증을 보고, 없으면 자리를 열지 않는다.", "가입할 때 쓴 생일만으로 나이를 정하지 않는다.", "신분증의 번호와 사진은 남기지 않고 보았다는 것과 때만 적는다.", "정한 때와 나이는 앱이 넘긴다."],
      specs: [{ value: "보호자가 전화만 하면", label: "함께 온 것으로 보지 않음" }, { value: "신분증이 없으면", label: "자리를 열지 않음" }],
      a11y: ["남은 시간과 남은 자리 수, 할 일을 이어 읽는다."],
      prompt: "밤 10시 청소년(Minor hours): 지금 때, 정한 때까지 남은 시간, 청소년 자리, 알린 때, 자리에서 조용히 말하기, 마쳤어요, 남은 시간 남기기, 함께 온 보호자, 새로 온 손님, 신분증 보기. 상태는 default, early, notice, last-call, closing, guardian, all-out, new-guest, no-id, saved, failed, offline. 미리 두 번 알린다.",
      source: 'mobile/MinorHours.tsx',
      Demo: MinorHoursDemo,
    },
    {
      id: "seat-move",
      name: "자리 옮기기",
      english: "Seat move",
      description: "옮긴 뒤 시간이나 주문이 사라지지 않는다.",
      behavior: ["지금 자리와 옮길 자리를 나란히 두고 남은 시간이 어떻게 되는지 옮기기 전에 보인다.", "더 비싼 자리면 줄어드는 시간을 쓰고 손님의 답을 받는다.", "가게 탓으로 옮기면 값이 달라도 시간을 줄이지 않는다.", "아직 나가지 않은 주문은 새 자리로 따라간다고 쓴다.", "옮기기 전에 하던 것을 저장했는지 묻는다.", "그사이 다른 손님이 앉으면 옮기지 않고 다른 자리를 고르게 한다.", "옮긴 뒤 전 자리는 빈자리가 아니라 치울 자리로 바꾼다.", "치우지 않은 자리와 고장 난 자리는 고를 수 없다.", "자리의 값은 앱이 넘긴다."],
      specs: [{ value: "가게 탓이면", label: "시간을 줄이지 않음" }, { value: "그사이 누가 앉으면", label: "다른 자리를 고름" }],
      a11y: ["전 자리와 새 자리, 바뀐 시간, 따라가는 주문을 이어 읽는다."],
      prompt: "자리 옮기기(Seat move): 지금 자리, 옮길 자리, 남은 시간, 값이 다른 자리, 바뀌는 시간, 따라가는 주문, 저장하기, 옮겼어요, 전 자리 치우기. 상태는 default, picked, dearer, cheaper, order-follows, unsaved, taken, moved, back, failed, offline. 옮기기 전에 시간을 보인다.",
      source: 'mobile/SeatMove.tsx',
      Demo: SeatMoveDemo,
    },
    {
      id: "seat-tray",
      name: "자리로 음식",
      english: "Seat tray",
      description: "뜨거운 국물이 손이나 자판에 쏟아지지 않는다.",
      behavior: ["오래 기다린 주문부터 두고 쟁반 하나에 나를 수 있는 만큼만 싣게 한다.", "뜨거운 국물은 한 번에 하나만 싣는다.", "손님이 자리를 옮겼으면 새 자리 번호를 크게 쓰고 전 번호는 작게 남긴다.", "놓을 곳은 자판과 마우스에서 먼 옆 선반으로 그림에 보인다.", "손님이 자리에 없으면 뜨거운 것을 두고 오지 않고 가져와서 다시 알리게 한다.", "쏟았어요는 늘 보이고 누르면 데었는지부터 묻고 자판의 줄을 뽑게 한다.", "데었으면 흐르는 찬물로 식히는 일을 가장 앞에 둔다.", "나를 수와 기다린 끝은 앱이 넘긴다."],
      specs: [{ value: "손님이 자리에 없으면", label: "뜨거운 것은 다시 가져옴" }, { value: "쏟으면", label: "데었는지부터 물음" }],
      a11y: ["자리 번호와 음식, 뜨거운지, 놓을 곳을 이어 읽는다."],
      prompt: "자리로 음식(Seat tray): 자리 번호, 음식 이름, 뜨거움, 기다린 시간, 한 번에 나를 것, 놓을 곳 그림, 자리 비움, 옮긴 자리, 놓았어요, 쏟았어요. 상태는 default, loaded, too-many, hot, moved-seat, away, waiting-back, served, spilled, failed, offline. 뜨거운 것은 하나씩 나른다.",
      source: 'mobile/SeatTray.tsx',
      Demo: SeatTrayDemo,
    },
    {
      id: "pc-fault",
      name: "PC 고장",
      english: "PC fault",
      description: "고치는 동안 손님이 기다리지 않는다.",
      behavior: ["무슨 일인지 고르면 타는 냄새나 연기, 물이 들어간 것은 다른 일보다 먼저 전원을 끄고 콘센트에서 뽑게 한다.", "젖은 손으로 만지지 않게 하고 다시 켜 보라고 하지 않는다.", "그 밖의 고장은 고치기 전에 빈자리로 옮길지 묻는다.", "멈춘 때부터 지금까지를 돌려줄 시간으로 셈하고 올려서 넣는다.", "손님이 옮긴 뒤에 화면 전원, 줄, 다시 켜기를 하나씩 보인다.", "나으면 직접 켜 본 뒤에만 자리를 연다.", "낫지 않으면 고장 표시를 하고 무엇을 해 봤는지 함께 수리에 맡긴다.", "본체를 열라고 하지 않는다.", "손님이 망가뜨렸다고 쓰지 않는다.", "보는 차례는 앱이 넘긴다."],
      specs: [{ value: "타는 냄새가 나면", label: "먼저 콘센트에서 뽑음" }, { value: "나았으면", label: "켜 본 뒤에 엶" }],
      a11y: ["자리와 무슨 일인지, 지금 할 일을 읽는다.", "위험할 때는 할 일을 먼저 읽는다."],
      prompt: "PC 고장(PC fault): 자리 번호, 무슨 일, 타는 냄새, 손님 옮기기, 멈춘 때, 돌려줄 시간, 보는 차례, 나았어요, 고장 표시, 수리 맡기기. 상태는 default, danger, unplugged, move-first, refunded, checking, fixed, not-fixed, marked, sent, failed, offline. 손님을 먼저 옮긴다.",
      source: 'mobile/PcFault.tsx',
      Demo: PcFaultDemo,
    },
    {
      id: "seat-reset",
      name: "자리 치우기",
      english: "Seat reset",
      description: "다음 손님이 깨끗한 자리에 앉는다.",
      behavior: ["두고 간 것이 있는지부터 묻고 있으면 자리와 때를 적어 맡아 둔다.", "켜 둔 계정이 있으면 안을 보지 않고 다시 켜서 끊게 한다.", "자리 그림에서 헤드셋, 자판, 마우스, 책상, 의자를 하나씩 닦았다고 누른다.", "기계에는 물을 뿌리지 않고 천에 묻혀 닦게 한다.", "젖은 곳이 마르는 데 걸리는 시간을 쯤으로 쓰고 사람이 마른 것을 본 뒤에 넘어간다.", "헤드셋이나 마우스가 없으면 손님을 의심하지 않고 모자란 것으로 적어 채우게 한다.", "다 닦고 마른 뒤에만 자리 열기를 보인다.", "닦을 곳과 마르는 시간은 앱이 넘긴다."],
      specs: [{ value: "켜 둔 계정이 있으면", label: "보지 않고 끊음" }, { value: "마르기 전", label: "자리 열기를 감춤" }],
      a11y: ["닦은 곳의 수와 남은 곳, 두고 간 것을 이어 읽는다."],
      prompt: "자리 치우기(Seat reset): 자리 그림, 닦을 곳, 닦는 천, 마를 때까지, 두고 간 것, 켜 둔 계정, 보지 않고 끄기, 모자란 것, 자리 열기. 상태는 default, cleaning, left-item, account-open, drying, missing, ready, opened, failed, offline. 두고 간 것부터 본다.",
      source: 'mobile/SeatReset.tsx',
      Demo: SeatResetDemo,
    },
    {
      id: "long-sit",
      name: "오래 앉은 손님",
      english: "Long sit",
      description: "아픈 손님을 자는 줄 알고 지나치지 않는다.",
      behavior: ["정한 시간보다 오래 앉은 자리를 살필 자리로 올리고 마지막으로 본 때를 함께 쓴다.", "자리로 가서 괜찮은지 묻게 하고 답을 넷 가운데서 고른다.", "괜찮으면 물과 잠깐 걷기를 권하고 다음에 볼 때를 정한다.", "한쪽 다리가 붓고 아프다고 하면 주무르지 않게 하고 오늘 병원에 가도록 권한다.", "숨이 차거나 가슴이 아프면 바로 119를 부르게 한다.", "대답이 없으면 어깨를 두드려 부르고 그래도 없으면 119와 자동심장충격기를 부탁한 뒤 숨을 십 초 안에 보게 한다.", "숨이 없거나 이상하면 가슴 누르기를 크게 보인다.", "자고 있다고 짐작해 넘기지 않는다.", "병 이름을 정하지 않는다.", "화면이 119에 저절로 걸지 않는다.", "오래 앉았다고 내보내거나 다른 손님에게 알리지 않는다.", "정한 시간은 앱이 넘긴다."],
      specs: [{ value: "대답이 없으면", label: "자는 것으로 보지 않음" }, { value: "숨이 차다고 하면", label: "바로 119" }],
      a11y: ["앉은 시간과 지금 할 일을 읽는다.", "급할 때는 할 일을 먼저 읽는다."],
      prompt: "오래 앉은 손님(Long sit): 자리 번호, 앉은 시간, 마지막으로 본 때, 괜찮은지 묻기, 답 넷, 물과 걷기, 병원 권하기, 119, 숨 보기, 가슴 누르기, 적기. 상태는 default, due, fine, leg-pain, chest, no-answer, called, no-breath, breathing, later, failed, offline. 대답을 직접 듣는다.",
      source: 'mobile/LongSit.tsx',
      Demo: LongSitDemo,
    },
  ],
} satisfies KitGroup;
