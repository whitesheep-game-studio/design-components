import type { KitGroup } from '../types';
import { Demo as WellbeingCheckDemo } from './WellbeingCheck';
import { Demo as FallAlertDemo } from './FallAlert';
import { Demo as CareVisitDemo } from './CareVisit';
import { Demo as CareGradeDemo } from './CareGrade';
import { Demo as CareRotaDemo } from './CareRota';
import { Demo as SafeZoneDemo } from './SafeZone';
import { Demo as BigDialDemo } from './BigDial';
import { Demo as CareAllowanceDemo } from './CareAllowance';

// 어르신 돌봄: WSDS 1.30.0 명세 예제.
export default {
  platform: 'mobile',
  group: '어르신 돌봄',
  order: 100,
  items: [
    {
      id: "wellbeing-check",
      name: "안부 묻기",
      english: "Wellbeing check",
      description: "답이 없을 때 누가 살필지 안다.",
      behavior: ["버튼은 둘만 크게 둔다.", "답이 늦으면 먼저 한 번 더 묻고 그다음 정한 사람에게 알린다.", "누구에게 언제 가는지 본인에게 보인다.", "답이 없다고 큰일이 났다고 쓰지 않는다.", "여행처럼 쉬는 날을 둘 수 있다.", "인터넷이 끊기면 전화로 알리라고 쓴다."],
      specs: [{ value: "큰 단추", label: "둘만" }, { value: "답이 늦으면", label: "한 번 더 물음" }],
      a11y: ["버튼 높이는 72 이상이고 이름은 짧은 말이다.", "답하면 \"하늘 님에게 전했어요\"라고 읽는다."],
      prompt: "안부 묻기(Wellbeing check): 오늘 물음, 괜찮아요, 도와주세요, 답한 때, 답이 없으면 누구에게, 쉬는 날, 지난 답. 상태는 default, answered, needs-help, late, no-answer, contacted, paused, failed, offline. 누구에게 가는지 보인다.",
      source: 'mobile/WellbeingCheck.tsx',
      Demo: WellbeingCheckDemo,
    },
    {
      id: "fall-alert",
      name: "넘어짐 알림",
      english: "Fall alert",
      description: "괜찮으면 끄고, 아니면 빨리 사람이 온다.",
      behavior: ["본인에게 먼저 묻고 남은 초를 글로 쓴다.", "답이 없으면 정한 사람에게 알리고, 119에 저절로 걸었다고 꾸미지 않는다.", "가족 화면에는 전화하기를 가장 크게 둔다.", "머리나 목, 허리, 엉덩이를 다쳤거나 못 일어나면 119를 부르고 억지로 일으키지 말라고 쓴다.", "잘못 울린 것은 쉽게 끄되 끈 것을 남긴다.", "어디서 넘어졌는지 모르면 모른다고 쓴다."],
      specs: [{ value: "본인에게", label: "먼저 물음" }, { value: "못 일어나면", label: "119, 일으키지 않음" }],
      a11y: ["열릴 때 한 번 읽고 진동을 함께 쓴다.", "남은 초는 10초마다 읽는다.", "괜찮아요와 도와주세요를 멀리 뗀다."],
      prompt: "넘어짐 알림(Fall alert): 넘어진 것 같아요, 괜찮아요, 도와주세요, 남은 초, 누구에게, 있는 곳, 119, 어떻게 할지. 상태는 default, asking, cancelled, help-asked, no-answer, family-view, on-the-way, resolved, no-location, failed, offline. 먼저 본인에게 묻는다.",
      source: 'mobile/FallAlert.tsx',
      Demo: FallAlertDemo,
    },
    {
      id: "care-visit",
      name: "돌봄 방문 기록",
      english: "Care visit",
      description: "다음 분과 가족이 이어서 안다.",
      behavior: ["한 일은 골라 누르고 달라진 점만 글로 쓴다.", "싫다고 하신 것은 \"안 함\"이 아니라 \"싫다고 하심\"으로 남긴다.", "달라진 점을 위에 둔다.", "몸과 화장실 일은 누가 볼 수 있는지 쓴다.", "보낸 뒤 고치면 고친 것을 남긴다.", "시간을 저절로 채우지 않는다."],
      specs: [{ value: "달라진 점", label: "맨 위" }, { value: "싫다고 하심", label: "그대로 남김" }],
      a11y: ["고른 일의 수를 읽는다.", "빠진 첫 칸으로 초점을 옮긴다."],
      prompt: "돌봄 방문 기록(Care visit): 온 때와 간 때, 한 일, 드신 것, 기분, 달라진 점, 다음에 볼 것, 가족에게 보이기, 보내기. 상태는 default, started, invalid, changed-note, refused, sent, corrected, empty, failed, offline. 달라진 점을 위에 둔다.",
      source: 'mobile/CareVisit.tsx',
      Demo: CareVisitDemo,
    },
    {
      id: "care-grade",
      name: "장기요양 신청",
      english: "Care grade",
      description: "다음에 무엇을 할지 안다.",
      behavior: ["신청, 찾아와서 살피기, 결정, 이용하기 네 걸음으로 쓴다.", "결과가 언제까지 나오는지와 늦어질 수 있음을 쓴다.", "어떤 등급이 나올지 미리 말하지 않는다.", "찾아오는 날 준비할 것을 쓴다.", "되지 않았으면 다시 살펴 달라고 할 길을 같은 크기로 둔다.", "등급 이름만 쓰지 않고 무엇을 쓸 수 있는지 함께 쓴다."],
      specs: [{ value: "네 걸음", label: "지금 어디" }, { value: "등급", label: "미리 말하지 않음" }],
      a11y: ["지금 걸음을 글로 쓴다.", "걸음마다 제목이 있다."],
      prompt: "장기요양 신청(Care grade): 신청할 수 있는지, 네 걸음, 지금 걸음, 언제까지, 낼 서류, 방문 조사 날, 결과와 쓸 수 있는 것, 다시 살펴 달라기. 상태는 default, before, applied, visit-set, more-papers, decided, not-approved, renewal-due, loading, offline, error. 다음에 할 일을 쓴다.",
      source: 'mobile/CareGrade.tsx',
      Demo: CareGradeDemo,
    },
    {
      id: "care-rota",
      name: "가족이 나눠 돌보기",
      english: "Care rota",
      description: "한 사람에게 몰리지 않는다.",
      behavior: ["빈 날을 위에 쓴다.", "바꿔 달라고 하면 받을 사람이 답할 때까지 그대로 둔다.", "못 한다고 할 때 까닭을 묻지 않는다.", "멀리 사는 사람이 할 수 있는 일(전화, 약 주문)도 한 몫으로 둔다.", "누가 덜 했는지 줄 세우지 않는다.", "돈 이야기는 여기에 두지 않는다."],
      specs: [{ value: "빈 날", label: "먼저" }, { value: "못 해요", label: "까닭을 묻지 않음" }],
      a11y: ["날마다 \"수요일, 아직 아무도 없어요\"로 읽는다.", "맡은 뒤 그 날로 초점을 지킨다."],
      prompt: "가족이 나눠 돌보기(Care rota): 한 주의 날마다 간 사람, 빈 날, 바꿔 달라기, 멀리서 하는 일, 되돌리기. 상태는 default, gap, asked, accepted, declined, remote-task, undone, empty, loading, failed, offline. 빈 날을 먼저 보인다.",
      source: 'mobile/CareRota.tsx',
      Demo: CareRotaDemo,
    },
    {
      id: "safe-zone",
      name: "멀리 나가심 알림",
      english: "Safe zone",
      description: "길을 잃었을 때 빨리 찾는다.",
      behavior: ["본인이 알고 좋다고 한 것인지 먼저 쓴다.", "누가 볼 수 있는지 본인 화면에도 늘 보인다.", "있는 곳은 언제 것이고 얼마나 틀릴 수 있는지 쓴다.", "나가셨다고 바로 큰일로 쓰지 않는다.", "전화하기를 먼저, 그다음 가까운 사람, 112를 둔다.", "지나온 길은 정한 날 뒤에 지운다."],
      specs: [{ value: "본인이", label: "알고 좋다고 함" }, { value: "언제 것", label: "늘 함께" }],
      a11y: ["지도 말고도 \"집에서 700m, 5분 전\"을 글로 쓴다.", "나가심은 한 번만 알린다."],
      prompt: "멀리 나가심 알림(Safe zone): 정한 곳과 둘레, 지금 있는 곳과 언제 것, 나가심, 돌아오심, 전화하기, 본인의 동의, 멈추기. 상태는 default, inside, left, returned, low-battery, old-location, no-consent, paused, asking-help, failed, offline. 본인에게도 보인다.",
      source: 'mobile/SafeZone.tsx',
      Demo: SafeZoneDemo,
    },
    {
      id: "big-dial",
      name: "큰 전화 단추",
      english: "Big dial",
      description: "번호를 몰라도 전화한다.",
      behavior: ["한 화면에 여섯 명까지만 둔다.", "단추에 이름과 사이를 쓴다.", "누르면 한 번 묻고 건다.", "손이 떨려도 두 번 걸리지 않는다.", "받지 않으면 다음 사람을 권한다.", "119는 따로 떼어 둔다.", "사람을 바꾸거나 지우는 것은 가족이 여는 화면에만 둔다."],
      specs: [{ value: "여섯 명", label: "까지만" }, { value: "누르면", label: "한 번 묻고" }],
      a11y: ["단추 이름은 \"딸 하늘에게 전화하기\"이다.", "높이는 96 이상이고 글자가 커지면 한 줄에 하나씩 둔다."],
      prompt: "큰 전화 단추(Big dial): 사람마다 큰 단추, 이름과 사이, 걸기 전에 묻기, 거는 중, 끊기, 못 받음, 119. 상태는 default, confirming, calling, no-answer, busy, no-signal, editing, empty, failed. 한 번 묻고 건다.",
      source: 'mobile/BigDial.tsx',
      Demo: BigDialDemo,
    },
    {
      id: "care-allowance",
      name: "이번 달 쓸 수 있는 돌봄",
      english: "Care allowance",
      description: "달 끝에 넘치지 않는다.",
      behavior: ["쓴 것과 잡아 둔 것과 남은 것을 가른다.", "남은 돈을 \"세 시간씩 네 번쯤\"처럼 바꿔 쓴다.", "한도 안의 내 몫과 넘어서 모두 내는 돈을 따로 쓴다.", "넘칠 것 같으면 어느 방문 때문인지 쓴다.", "한도와 내 몫의 비율은 앱이 넘긴다.", "다음 달로 넘어가지 않으면 그렇게 쓴다."],
      specs: [{ value: "남은 돈", label: "몇 번인지로" }, { value: "넘으면", label: "모두 내는 돈 따로" }],
      a11y: ["막대는 숨기고 네 수를 글로 읽는다.", "넘침은 색과 글로 함께 쓴다."],
      prompt: "이번 달 쓸 수 있는 돌봄(Care allowance): 한 달 한도, 쓴 돈, 잡아 둔 돈, 남은 돈, 내 몫, 남은 시간, 넘으면 드는 돈, 바꾸기. 상태는 default, on-pace, near-limit, over, planned-over, new-month, loading, offline, error. 넘는 돈을 따로 쓴다.",
      source: 'mobile/CareAllowance.tsx',
      Demo: CareAllowanceDemo,
    },
  ],
} satisfies KitGroup;
