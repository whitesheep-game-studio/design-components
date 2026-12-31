import type { KitGroup } from '../types';
import { Demo as RoomMatchDemo } from './RoomMatch';
import { Demo as EntryNoticeDemo } from './EntryNotice';
import { Demo as DoorKnockDemo } from './DoorKnock';
import { Demo as ExitPathDemo } from './ExitPath';
import { Demo as AlarmResponseDemo } from './AlarmResponse';
import { Demo as LateRentDemo } from './LateRent';
import { Demo as FridgeShareDemo } from './FridgeShare';
import { Demo as BedbugRoundDemo } from './BedbugRound';

// 고시원: WSDS 1.59.0 명세 예제.
export default {
  platform: 'mobile',
  group: '고시원',
  order: 133,
  items: [
    {
      id: "room-match",
      name: "방 맞추기",
      english: "Room match",
      description: "들어온 뒤에 몰랐던 것이 나오지 않는다.",
      behavior: ["꼭 필요한 것을 먼저 고르게 한다.", "바깥 창, 방 안 씻는 곳, 조용한 쪽, 승강기 가까이처럼 방의 일만 묻고 왜 고시원에 사는지, 일과 나이는 묻지 않는다.", "창은 바깥으로 난 창, 복도로 난 창, 창 없음을 나누어 글자로 쓴다.", "복도로 난 창을 창 있음이라고만 쓰지 않는다.", "방마다 한 달 돈에 따로 내는 전기와 냉난방 돈을 더한 값을 크게 쓴다.", "맞는 방이 없으면 비슷한 방을 맞는다고 하지 않고 무엇이 맞지 않는지 쓴다.", "곧 비는 방은 비는 날을 쯤으로 쓴다.", "다른 사람이 보고 있는 방으로 서두르게 하지 않는다.", "지금 사는 사람의 이름을 방에 쓰지 않는다.", "방과 돈은 앱이 넘긴다."],
      specs: [{ value: "맞는 방이 없으면", label: "맞지 않는 것을 씀" }, { value: "복도로 난 창이면", label: "바깥 창과 나누어 씀" }],
      a11y: ["고른 것과 맞는 방 수, 방마다 창과 한 달에 모두 낼 돈을 이어 읽는다."],
      prompt: "방 맞추기(Room match): 층 그림, 방 번호, 창(바깥·복도·없음), 씻는 곳, 꼭 필요한 것, 한 달 돈, 따로 내는 돈, 처음 낼 돈, 맞는 방, 맞지 않는 까닭, 보러 가기. 상태는 default, picked, one-fit, no-fit, no-window, extra-cost, coming-free, held, viewing, failed, offline. 창과 모두 낼 돈을 먼저 쓴다.",
      source: 'mobile/RoomMatch.tsx',
      Demo: RoomMatchDemo,
    },
    {
      id: "entry-notice",
      name: "방에 들어가기",
      english: "Entry notice",
      description: "말없이 남의 방에 들어가지 않는다.",
      behavior: ["불, 물이 넘침, 사람이 위험함만 급한 일로 두고 나머지는 모두 미리 알린다.", "급하지 않으면 정한 시간보다 이른 때를 고를 수 없고 그 까닭을 쓴다.", "보내기 전에 받는 사람이 볼 글을 그대로 보인다.", "글에는 까닭, 날과 시간, 걸릴 시간, 들어갈 사람을 쓴다.", "답이 없으면 괜찮다는 뜻으로 여기지 않는다.", "다시 묻거나 다른 때를 잡게 한다.", "다른 때를 고르면 까닭을 캐묻지 않는다.", "급해서 들어가도 먼저 문을 두드리고 이름을 말하며 둘이 가고, 나온 뒤에 언제 왜 들어갔는지 쪽지를 남긴다.", "방값이 밀린 것은 들어갈 까닭에 넣지 않는다.", "방 안에서 본 것 가운데 고칠 것만 적는다.", "알리는 시간은 앱이 넘긴다."],
      specs: [{ value: "답이 없으면", label: "괜찮다고 여기지 않음" }, { value: "불이나 물이 넘치면", label: "두드리고 둘이 들어감" }],
      a11y: ["방 번호와 까닭, 들어가도 되는지, 다음 할 일을 이어 읽는다."],
      prompt: "방에 들어가기(Entry notice): 방 번호, 들어갈 까닭, 급한지, 들어갈 날과 시간, 걸릴 시간, 누가 들어가는지, 알림 글, 괜찮아요, 다른 때, 답 없음, 문 두드리기, 들어감, 나옴. 상태는 default, reason, notice-ready, sent, agreed, other-time, no-answer, emergency, inside, done, failed, offline. 답을 받은 뒤에 들어간다.",
      source: 'mobile/EntryNotice.tsx',
      Demo: EntryNoticeDemo,
    },
    {
      id: "door-knock",
      name: "안부 두드리기",
      english: "Door knock",
      description: "아픈 사람을 늦게 찾지 않는다.",
      behavior: ["마지막으로 본 날과 지난 날수를 함께 쓴다.", "신음, 이상한 냄새, 쓰러지는 소리처럼 지금 위험해 보이는 까닭을 고르면 다른 차례를 모두 건너뛰고 119와 112를 보인다.", "아니면 두드리고 이름 부르기, 전화하기, 적어 둔 연락처에 묻기를 하나씩만 보인다.", "끝까지 답이 없으면 다음 날로 미루지 않고 112를 권한다.", "혼자 문을 열고 들어가게 하지 않는다.", "답을 하면 괜찮은지 묻고 돕기를 바랄 때만 129와 주민센터를 알려 준다.", "바라지 않으면 더 권하지 않는다.", "미리 집을 비운다고 한 사람은 그렇게 쓰고 걱정 줄에 넣지 않는다.", "방값이 밀린 일을 이 화면에서 함께 묻지 않는다.", "병과 형편을 적는 칸을 두지 않는다.", "화면은 전화를 저절로 걸지 않는다.", "날수의 선은 앱이 넘긴다."],
      specs: [{ value: "쓰러지는 소리가 나면", label: "119와 112부터" }, { value: "끝까지 답이 없으면", label: "미루지 않고 112" }],
      a11y: ["방 번호와 지난 날수, 지금 할 일을 이어 읽는다.", "위험하면 바로 읽는다."],
      prompt: "안부 두드리기(Door knock): 방 번호, 마지막으로 본 날, 걱정되는 까닭, 문 두드리기, 전화하기, 답함, 답 없음, 적어 둔 연락처, 112와 119, 129 안내, 다녀온 때, 다음에 볼 때. 상태는 default, noticed, knocking, answered, needs-help, no-answer, calling, danger, called, away-known, failed, offline. 두드리고 이름을 부른다.",
      source: 'mobile/DoorKnock.tsx',
      Demo: DoorKnockDemo,
    },
    {
      id: "exit-path",
      name: "나가는 길 비우기",
      english: "Exit path",
      description: "불이 났을 때 길이 막히지 않는다.",
      behavior: ["방에서 나가는 문까지의 길을 선으로 그리고 막힌 곳에서 선을 끊는다.", "길이 열렸다고는 막은 것이 하나도 없고 나가는 문을 모두 열어 본 뒤에만 쓴다.", "나가는 문 앞의 물건은 부탁하고 기다리지 않고 바로 옮기게 한다.", "옮긴 물건은 버리지 않고 둔 곳과 때를 임자에게 알린다.", "방 번호는 부탁할 때만 쓰고 복도에 붙이는 글에는 쓰지 않는다.", "자물쇠로 잠긴 나가는 문은 가장 위에 두고 지금 풀게 한다.", "문이 닫혀 있어야 하는 불막이 문을 받쳐 두면 막은 것으로 센다.", "나가는 문이 하나만 남으면 그렇게 쓴다.", "치웠다는 표시는 누른 때와 함께 남긴다.", "몸이 불편한 사람의 휠체어와 보행기는 치울 물건으로 부르지 않고 둘 자리를 함께 찾는다.", "복도와 문은 앱이 넘긴다."],
      specs: [{ value: "나가는 문이 잠겼으면", label: "가장 위에 두고 지금 풂" }, { value: "문을 열어 보기 전이면", label: "길이 열렸다고 쓰지 않음" }],
      a11y: ["막힌 곳의 수와 자리, 나가는 문마다 열리는지를 이어 읽는다."],
      prompt: "나가는 길 비우기(Exit path): 복도 그림, 방 문, 나가는 문, 막은 물건, 물건 임자, 바로 치우기, 부탁하기, 옮긴 곳, 문 열어 보기, 불빛 보기, 길 열림, 다시 볼 때. 상태는 default, looking, blocked, asked, moved, door-locked, light-out, open, one-exit, recheck, failed, offline. 나가는 문을 손으로 열어 본다.",
      source: 'mobile/ExitPath.tsx',
      Demo: ExitPathDemo,
    },
    {
      id: "alarm-response",
      name: "경보 울림",
      english: "Alarm response",
      description: "잘못 울렸다고 여겨 사람을 놓치지 않는다.",
      behavior: ["울리면 나가라고 말하기를 가장 먼저 보인다.", "불인지 보러 가는 일을 나가는 일보다 앞에 두지 않는다.", "연기나 불을 보았으면 바로 119를 보이고 울린 곳으로 가지 않게 한다.", "보러 갈 때는 둘이 가고 문을 손등으로 만져 뜨거우면 열지 않는다.", "소리 멈추기는 불이 없다고 본 뒤에만 보이고 그 전에는 왜 없는지 쓴다.", "자주 잘못 울렸다는 기록을 울리는 동안 보이지 않는다.", "나온 사람 수를 세고 못 본 방은 다시 들어가지 않고 소방대에 알린다.", "소리를 멈춘 뒤 되돌리기 전에는 다음 불을 못 알릴 수 있다고 쓴다.", "끈 채로 두지 않는다.", "잘못 울린 까닭은 끝난 뒤에 적는다.", "화면은 119에 저절로 전화하지 않는다.", "승강기를 타지 않게 한다.", "울린 곳은 앱이 넘긴다."],
      specs: [{ value: "불이 없다고 보기 전이면", label: "소리 멈추기를 감춤" }, { value: "문이 뜨거우면", label: "열지 않고 119" }],
      a11y: ["울린 곳과 때, 지금 할 일, 못 본 방을 이어 읽는다.", "울리면 바로 읽는다."],
      prompt: "경보 울림(Alarm response): 울린 곳, 울린 때, 나가라고 말하기, 119, 둘이서 보기, 문 손등으로 만지기, 불 있음, 불 없음, 나온 사람 수, 못 본 방, 소리 멈추기, 되돌리기, 적어 두기. 상태는 default, ringing, leaving, called, looking, fire, no-fire, counting, missing, silenced, reset, failed, offline. 나가라고 먼저 말한다.",
      source: 'mobile/AlarmResponse.tsx',
      Demo: AlarmResponseDemo,
    },
    {
      id: "late-rent",
      name: "밀린 방값",
      english: "Late rent",
      description: "돈 때문에 갑자기 잘 곳을 잃지 않는다.",
      behavior: ["낼 돈과 낸 돈, 남은 돈을 한 띠에 그리고 숫자로 쓴다.", "조금 낸 돈도 낸 것으로 바로 보인다.", "나누어 낼 번수를 고르면 날짜와 낼 돈을 모두 더해 남은 돈과 같게 만든다.", "나머지는 마지막 번에 넣는다.", "도움받을 곳 129와 주민센터를 돈 얘기보다 아래에 숨기지 않는다.", "알림 글은 본인만 보게 하고 문에 붙이거나 다른 사람에게 알리지 않는다.", "문을 잠그기, 전기와 물 끊기, 짐 빼기는 단추로 두지 않고 하면 안 되는 일로 쓴다.", "밤에는 보내지 않는다.", "약속을 지키지 못하면 다시 나누게 하고 그래도 어려우면 사장이 법에 맞는 길을 알아보게 넘긴다.", "금액이 다르다고 하면 낸 기록을 함께 본다.", "늦은 값을 화면이 더하지 않는다.", "쓰는 돈의 단위는 앱이 넘긴다."],
      specs: [{ value: "나누어 떨어지지 않으면", label: "나머지를 마지막에 넣음" }, { value: "약속한 날이 지났으면", label: "다시 나누기부터" }],
      a11y: ["남은 돈과 밀린 날, 다음에 낼 날과 돈을 이어 읽는다."],
      prompt: "밀린 방값(Late rent): 방 번호, 낼 돈, 낸 돈, 남은 돈, 밀린 날, 나누어 내기, 날짜마다 낼 돈, 도움받을 곳, 알림 글, 보냄, 약속함, 냄, 사장에게 넘기기. 상태는 default, late, part-paid, plan, plan-sent, agreed, missed, paid, help-asked, disputed, failed, offline. 나누어 낼 길을 함께 정한다.",
      source: 'mobile/LateRent.tsx',
      Demo: LateRentDemo,
    },
    {
      id: "fridge-share",
      name: "함께 쓰는 냉장고",
      english: "Shared fridge",
      description: "남의 것을 버리거나 상한 것을 먹지 않는다.",
      behavior: ["칸을 위에서부터 그리고 담긴 것마다 이름표가 있는지와 넣은 날을 글자로 쓴다.", "이름표가 없는 것과 오래된 것은 바로 버리지 않고 쪽지를 붙이며 버리는 날을 정한다.", "버리는 날이 되기 전에는 버리기를 보이지 않는다.", "곰팡이가 피거나 샌 것은 기다리지 않고 버리며 무엇을 버렸는지 알린다.", "이름은 방 번호까지만 보이고 누가 무엇을 먹는지 모아 보이지 않는다.", "없어진 것이 있다고 하면 누구를 탓하지 않고 이름표 붙이는 법을 알린다.", "약은 이름표가 없어도 버리지 않고 임자를 먼저 찾는다.", "모두 먹어도 되는 칸을 따로 둔다.", "온도가 정한 선보다 높으면 음식보다 냉장고를 먼저 보게 한다.", "정한 날수와 온도 선은 앱이 넘긴다."],
      specs: [{ value: "버리는 날 전이면", label: "버리기를 감춤" }, { value: "약이면", label: "이름표가 없어도 두고 임자를 찾음" }],
      a11y: ["칸과 담긴 것, 이름표와 날수, 버릴 수 있는 날을 이어 읽는다."],
      prompt: "함께 쓰는 냉장고(Shared fridge): 냉장고 그림, 칸, 이름표 있음, 이름표 없음, 넣은 날, 지난 날수, 상한 것, 쪽지 붙이기, 버리는 날, 함께 먹는 것, 버림, 온도. 상태는 default, fresh, no-label, old, noticed, due, spoiled, shared, thrown, too-warm, failed, offline. 쪽지를 붙이고 기다린다.",
      source: 'mobile/FridgeShare.tsx',
      Demo: FridgeShareDemo,
    },
    {
      id: "bedbug-round",
      name: "빈대 살피기",
      english: "Bed bug round",
      description: "한 방만 하고 옆방으로 번지지 않는다.",
      behavior: ["나온 방을 짚으면 양옆과 위아래 방을 함께 짚고 몇 방을 더 봐야 하는지 쓴다.", "살필 곳은 매트리스 솔기, 침대 틀 틈, 벽지 틈, 콘센트 둘레를 차례로 쓴다.", "살피는 동안 이불과 짐을 다른 방으로 옮기지 않게 가장 먼저 말한다.", "옷과 이불은 봉투에 넣어 묶은 뒤에 옮기고 뜨거운 건조기에 돌린다.", "빈대는 깨끗함과 상관없이 옮겨 온다고 쓰고 누가 가져왔는지 묻지 않는다.", "옆방에는 나온 방 번호를 말하지 않는다.", "뿌리는 약은 사는 사람이 스스로 뿌리게 하지 않고 방제하는 사람에게 맡긴다.", "한 번 하고 끝났다고 쓰지 않는다.", "알이 깨는 때를 생각해 다시 볼 날을 두 번 잡고 두 번 다 없을 때만 없음이라고 쓴다.", "물린 사람의 몸 사진을 받지 않는다.", "날수는 앱이 넘긴다."],
      specs: [{ value: "붙은 방을 보기 전이면", label: "끝났다고 쓰지 않음" }, { value: "다시 본 날이 한 번뿐이면", label: "없음이라고 쓰지 않음" }],
      a11y: ["나온 방과 더 볼 방의 수, 지금 살필 곳, 다시 볼 날을 이어 읽는다."],
      prompt: "빈대 살피기(Bed bug round): 층 그림, 나온 방, 양옆과 위아래 방, 살필 곳, 흔적, 물건 그대로 두기, 봉투에 넣기, 건조기, 방제 부르기, 다시 볼 날, 다 봄. 상태는 default, reported, looking, found, not-found, neighbours, treating, recheck, back-again, clear, failed, offline. 붙은 방까지 함께 본다.",
      source: 'mobile/BedbugRound.tsx',
      Demo: BedbugRoundDemo,
    },
  ],
} satisfies KitGroup;
