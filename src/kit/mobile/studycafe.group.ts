import type { KitGroup } from '../types';
import { Demo as ZoneGuideDemo } from './ZoneGuide';
import { Demo as HushNoteDemo } from './HushNote';
import { Demo as AwaySeatDemo } from './AwaySeat';
import { Demo as PassHoursDemo } from './PassHours';
import { Demo as AirTurnDemo } from './AirTurn';
import { Demo as UnstaffedHoursDemo } from './UnstaffedHours';
import { Demo as DoorStuckDemo } from './DoorStuck';
import { Demo as PrintHelpDemo } from './PrintHelp';

// 스터디카페: WSDS 1.58.0 명세 예제.
export default {
  platform: 'mobile',
  group: '스터디카페',
  order: 132,
  items: [
    {
      id: "zone-guide",
      name: "구역 안내",
      english: "Zone guide",
      description: "앉은 뒤에 옮기지 않는다.",
      behavior: ["손님이 할 일을 하나 이상 고르게 한다.", "자판 치기, 통화, 작게 말하기, 먹기처럼 소리와 냄새가 나는 일을 쓴다.", "고른 일이 모두 되는 구역만 맞는 구역으로 짚고 까닭을 한 줄로 쓴다.", "구역마다 되는 일과 안 되는 일을 글자로 쓰고 색이나 그림만으로 나누지 않는다.", "맞는 구역이 꽉 찼으면 안 되는 구역으로 보내지 않고 다음에 비는 때를 쯤으로 쓴다.", "맞는 구역이 없으면 그 일을 할 수 있는 다른 곳을 쓴다.", "닫은 구역은 빈자리로 세지 않는다.", "무엇을 공부하는지 묻지 않는다.", "구역과 되는 일은 앱이 넘긴다."],
      specs: [{ value: "맞는 구역이 꽉 찼으면", label: "안 되는 구역으로 보내지 않음" }, { value: "여러 일을 고르면", label: "모두 되는 구역만 짚음" }],
      a11y: ["고른 일과 맞는 구역, 빈자리 수, 가는 길을 이어 읽는다."],
      prompt: "구역 안내(Zone guide): 구역 그림, 구역 이름, 할 일, 되는 일, 안 되는 일, 빈자리 수, 맞는 구역, 가는 길, 맞는 곳 없음, 밖에서 할 수 있는 곳. 상태는 default, picked, several-tasks, one-fit, full, no-fit, closed-zone, seated, failed, offline. 할 일을 먼저 묻는다.",
      source: 'mobile/ZoneGuide.tsx',
      Demo: ZoneGuideDemo,
    },
    {
      id: "hush-note",
      name: "조용히 알리기",
      english: "Hush note",
      description: "여러 사람 앞에서 말하지 않는다.",
      behavior: ["누가 말했는지는 쪽지에도 화면의 큰 글씨에도 쓰지 않는다.", "먼저 가서 들어 보게 하고 들리지 않으면 쪽지를 놓지 않는다.", "쪽지는 소리와 해 주었으면 하는 일만 쓰고 잘못이라고 쓰지 않는다.", "놓기 전에 손님이 볼 크기 그대로 보인다.", "같은 소리가 또 나면 쪽지를 되풀이하지 않고 그 일이 되는 구역으로 옮기도록 권한다.", "기침이나 울음처럼 몸이나 마음이 힘든 소리는 쪽지를 놓지 않고 괜찮은지 묻게 한다.", "저절로 나는 소리와 몸짓은 까닭을 캐묻지 않는다.", "손님을 내보내는 단추를 두지 않는다.", "쪽지 글은 앱이 넘긴다."],
      specs: [{ value: "가서 들리지 않으면", label: "쪽지를 놓지 않음" }, { value: "기침이나 울음이면", label: "괜찮은지 물음" }],
      a11y: ["자리와 소리, 지금 할 일, 쪽지 글을 이어 읽는다."],
      prompt: "조용히 알리기(Hush note): 들은 소리, 자리, 가서 들어 보기, 들림, 안 들림, 쪽지 글, 쪽지 크기 미리 보기, 놓았어요, 그친 소리, 다시 남, 옮길 구역 권하기, 알린 손님. 상태는 default, heard-about, listening, not-heard, note-ready, placed, stopped, again, move-offered, unwell, failed, offline. 먼저 가서 들어 본다.",
      source: 'mobile/HushNote.tsx',
      Demo: HushNoteDemo,
    },
    {
      id: "away-seat",
      name: "비운 자리",
      english: "Away seat",
      description: "짐을 잃거나 자리를 못 쓰지 않는다.",
      behavior: ["비운 시간과 정한 시간을 가는 띠로 보이고 숫자로도 쓴다.", "정한 시간은 쪽지를 놓은 때부터 센다.", "쪽지를 놓기 전에는 짐을 옮기는 단추를 보이지 않는다.", "돈을 낸 시간이 남은 자리는 짐이 있어도 그 손님의 자리라고 쓰고 짐을 옮기지 않는다.", "짐을 옮길 때는 두 사람이 함께 하게 하고 겉에서 본 것만 적는다.", "가방과 지갑을 열지 않는다.", "약이나 안경, 열쇠가 겉에 보이면 먼저 연락한다.", "맡아 둔 곳과 찾는 방법을 그 자리에 남긴다.", "화장실에 갔는지처럼 비운 까닭을 묻지 않는다.", "정한 시간은 앱이 넘긴다."],
      specs: [{ value: "돈을 낸 시간이 남았으면", label: "짐을 옮기지 않음" }, { value: "쪽지를 놓기 전에는", label: "옮기기를 감춤" }],
      a11y: ["자리 번호와 비운 시간, 짐을 옮길 수 있는 때를 이어 읽는다.", "매분 읽지 않는다."],
      prompt: "비운 자리(Away seat): 자리 번호, 비운 시간, 정한 시간, 쪽지 놓은 때, 돌아옴, 짐 옮기기, 둘이서 하기, 겉에서 본 것, 맡아 둔 곳, 찾아감, 다시 쓰는 자리. 상태는 default, noticed, note-placed, returned, time-up, storing, stored, collected, paid-time-left, not-sure, failed, offline. 쪽지를 놓은 때부터 센다.",
      source: 'mobile/AwaySeat.tsx',
      Demo: AwaySeatDemo,
    },
    {
      id: "pass-hours",
      name: "이용권 시간 맞추기",
      english: "Pass hours",
      description: "손님의 시간이 말없이 줄지 않는다.",
      behavior: ["남은 시간과 끝나는 날을 함께 보인다.", "못 쓴 까닭은 문이 안 열림, 전기가 나감, 나갈 때 찍지 않음 가운데 고른다.", "돌려줄 시간을 고르면 저장하기 전에 남은 시간의 전과 뒤를 나란히 쓴다.", "날짜로 쓰는 이용권은 시간이 아니라 끝나는 날을 늘린다.", "쓴 기록보다 더 많이 돌려줄 수 없고 이미 돌려준 시간은 두 번 넣지 않는다.", "줄어드는 쪽으로는 고칠 수 없게 한다.", "환불을 물으면 안 된다고 쓰지 않고 남은 시간과 산 날을 보여 사장에게 넘긴다.", "손님이 거짓말을 한다고 쓰지 않는다.", "저장한 사람과 때를 남기고 되돌릴 수 있다.", "시간의 단위는 앱이 넘긴다."],
      specs: [{ value: "날짜로 쓰는 이용권이면", label: "끝나는 날을 늘림" }, { value: "이미 돌려준 시간이면", label: "두 번 넣지 않음" }],
      a11y: ["남은 시간의 전과 뒤, 끝나는 날을 이어 읽는다."],
      prompt: "이용권 시간 맞추기(Pass hours): 이용권 종류, 남은 시간, 끝나는 날, 쓴 기록, 못 쓴 까닭, 돌려줄 시간, 전과 뒤, 끝나는 날 늘리기, 환불 묻기, 저장, 되돌리기. 상태는 default, reason, preview, day-pass, overlap, expired, refund-asked, saved, undone, failed, offline. 바뀌기 전과 뒤를 나란히 보인다.",
      source: 'mobile/PassHours.tsx',
      Demo: PassHoursDemo,
    },
    {
      id: "air-turn",
      name: "환기하기",
      english: "Air turn",
      description: "졸리고 답답한 방을 그냥 두지 않는다.",
      behavior: ["이산화탄소 숫자와 함께 좋음, 바꿀 때, 답답함을 글자로 쓴다.", "숫자는 공기가 얼마나 바뀌는지 보는 어림이고 몸에 괜찮다는 뜻이 아니라고 쓴다.", "가장 답답한 방을 먼저 짚고 사람이 있는 방을 앞에 둔다.", "오늘의 선에 정한 줄을 함께 그린다.", "바깥 공기가 나쁘면 창을 여는 대신 환기 장치를 권하고, 장치가 없으면 짧게 열게 한다.", "창이 없는 방은 문과 장치로 바꾼다.", "창을 열기 전에 그 옆 손님에게 추운지 알리게 한다.", "연 뒤에 다시 재기 전에는 다 됐다고 쓰지 않는다.", "숫자가 갑자기 뛰거나 멈추면 재는 것이 사람이나 창에 가까운지 보게 한다.", "정한 줄과 여는 시간은 앱이 넘긴다."],
      specs: [{ value: "바깥 공기가 나쁘면", label: "환기 장치를 권함" }, { value: "다시 재기 전이면", label: "다 됐다고 쓰지 않음" }],
      a11y: ["방과 숫자, 상태, 먼저 할 일을 이어 읽는다.", "선은 처음과 지금, 가장 높은 때를 글로 읽는다."],
      prompt: "환기하기(Air turn): 방, 지금 숫자, 오늘의 선, 재는 곳, 있는 사람 수, 먼저 바꿀 방, 창 열기, 환기 장치, 바깥 공기 나쁨, 여는 중, 다시 재기, 닫기. 상태는 default, fresh, rising, stuffy, opening, outside-bad, sensor-odd, no-window, better, closed, failed, offline. 다시 재고 닫는다.",
      source: 'mobile/AirTurn.tsx',
      Demo: AirTurnDemo,
    },
    {
      id: "unstaffed-hours",
      name: "무인 시간 알림",
      english: "Unstaffed hours",
      description: "혼자 있는 손님의 부름을 놓치지 않는다.",
      behavior: ["사람이 다칠 수 있는 알림을 늘 맨 위에 두고 온 차례는 그다음이다.", "연기 알림은 먼저 119에 알리고 안에 있는 사람에게 나가라고 말하게 하며, 카메라로 확인할 때까지 기다리게 하지 않는다.", "손님이 부르면 몇 분째 기다리는지 쓰고 바로 말을 걸 수 있게 한다.", "알림마다 갈 사람과 닿을 때를 쯤으로 쓴다.", "맡은 사람이 받지 않으면 다음 사람에게 넘기고 넘겼다고 쓴다.", "도착해서 본 것을 적기 전에는 끝냈다고 하지 않는다.", "카메라는 알림이 있을 때 그 곳만 보게 하고 손님을 늘 지켜보는 화면을 두지 않는다.", "조용하면 조용하다고 쓰고 마지막으로 확인한 때를 보인다.", "화면은 119에 저절로 전화하지 않는다."],
      specs: [{ value: "연기 알림이면", label: "카메라로 확인하기 전에 119" }, { value: "맡은 사람이 받지 않으면", label: "다음 사람에게 넘김" }],
      a11y: ["가장 급한 알림과 기다린 시간, 갈 사람을 이어 읽는다.", "새 급한 알림은 바로 읽는다."],
      prompt: "무인 시간 알림(Unstaffed hours): 지금 없는 시간, 연락 맡은 사람, 손님이 부름, 연기 알림, 문 열림, 물 샘, 급한 차례, 말하기, 119, 갈 사람, 가는 중, 도착함, 끝냄. 상태는 default, quiet, guest-call, smoke, water, door-open, on-the-way, no-answer, arrived, closed, handed-over, failed, offline. 연기는 119부터 알린다.",
      source: 'mobile/UnstaffedHours.tsx',
      Demo: UnstaffedHoursDemo,
    },
    {
      id: "door-stuck",
      name: "문 안 열림",
      english: "Door stuck",
      description: "나가지 못하는 사람이 없게 한다.",
      behavior: ["먼저 안에 있는지 밖에 있는지 묻고 안이면 불이나 아픈 사람이 있는지 바로 묻는다.", "있으면 다른 차례를 모두 건너뛰고 119와 가장 가까운 다른 문을 보인다.", "없으면 나가는 단추, 멀리서 열기, 문을 풀고 손으로 밀기를 하나씩만 보이고 되지 않으면 다음으로 간다.", "멀리서 열기를 눌렀다고 열렸다고 쓰지 않고 손님이 열렸다고 한 뒤에 쓴다.", "정한 시간이 지나도 열리지 않으면 기다리게 하지 않고 119를 권한다.", "밖에 있는 손님은 이용권 때문인지 문 때문인지 나누어 묻는다.", "문이 고장 난 채로 다시 잠그지 않는다.", "고칠 때까지 손으로 열리게 두거나 가게를 닫게 한다.", "여는 차례와 전원 끊는 곳은 가게마다 달라 앱이 넘긴다."],
      specs: [{ value: "안에 불이나 아픈 사람이 있으면", label: "119와 다른 문부터" }, { value: "손님이 열렸다고 하기 전이면", label: "열렸다고 쓰지 않음" }],
      a11y: ["안인지 밖인지, 지금 할 일, 기다린 시간을 이어 읽는다.", "위급하면 바로 읽는다."],
      prompt: "문 안 열림(Door stuck): 안인지 밖인지, 위급한지, 나가는 단추, 전원 끊는 곳, 손으로 밀기, 다른 문, 멀리서 열기, 119, 기다린 시간, 열림, 다시 잠그기 전 확인, 고치기 부르기. 상태는 default, inside, outside, danger, exit-button, remote-open, push, other-door, not-opening, opened, repair, failed, offline. 안에 있는 사람부터 묻는다.",
      source: 'mobile/DoorStuck.tsx',
      Demo: DoorStuckDemo,
    },
    {
      id: "print-help",
      name: "프린터 도움",
      english: "Print help",
      description: "종이를 찢거나 남의 문서를 남기지 않는다.",
      behavior: ["프린터를 옆에서 본 모양으로 그리고 걸린 곳에 번호를 붙여 지금 볼 곳만 짚는다.", "안쪽을 열기 전에 뜨거운 곳을 먼저 쓰고 식을 때까지 기다리게 한다.", "종이는 두 손으로 화살표 쪽으로 천천히 당기게 한다.", "찢어지면 조각을 다 찾기 전에는 시험 인쇄를 보이지 않는다.", "날카로운 것으로 긁지 않게 한다.", "꺼낸 뒤 빈 종이로 시험하고 손님의 문서로 시험하지 않는다.", "두고 간 종이는 읽지 않고 뒤집어 두며, 정한 시간이 지나면 잘게 자른다.", "기다리는 문서는 이름을 보이지 않고 몇 개와 보낸 때만 쓴다.", "다른 손님의 것까지 지워질 수 있으면 지우기 전에 말한다.", "걸려서 못 뽑은 만큼 다시 뽑아 주거나 돌려준다.", "여는 곳과 차례는 기계마다 달라 앱이 넘긴다."],
      specs: [{ value: "종이가 찢어졌으면", label: "조각을 다 찾은 뒤 시험" }, { value: "두고 간 종이는", label: "읽지 않고 뒤집어 둠" }],
      a11y: ["걸린 곳과 뜨거운지, 당길 방향, 기다리는 문서 수를 이어 읽는다."],
      prompt: "프린터 도움(Print help): 프린터 그림, 걸린 곳, 전원, 뜨거운 곳, 당길 방향, 찢어진 조각, 시험 인쇄, 기다리는 문서, 남은 종이, 다시 뽑아 주기, 돈 돌려주기, 정비 부르기. 상태는 default, jammed, hot, pulling, torn, cleared, test-ok, left-pages, queue-stuck, reprint, still-jammed, failed, offline. 뜨거운 곳부터 알린다.",
      source: 'mobile/PrintHelp.tsx',
      Demo: PrintHelpDemo,
    },
  ],
} satisfies KitGroup;
