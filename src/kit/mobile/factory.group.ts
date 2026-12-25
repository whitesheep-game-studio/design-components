import type { KitGroup } from '../types';
import { Demo as WorkInstructionDemo } from './WorkInstruction';
import { Demo as MachineStatusDemo } from './MachineStatus';
import { Demo as EquipmentCheckDemo } from './EquipmentCheck';
import { Demo as DefectLogDemo } from './DefectLog';
import { Demo as DowntimeLogDemo } from './DowntimeLog';
import { Demo as ShiftHandoverDemo } from './ShiftHandover';
import { Demo as SafetyPermitDemo } from './SafetyPermit';
import { Demo as NearMissDemo } from './NearMiss';

// 공장·현장: WSDS 1.24.0 명세 예제.
export default {
  platform: 'mobile',
  group: '공장·현장',
  order: 79,
  items: [
    {
      id: "work-instruction",
      name: "작업 표준 보기",
      english: "Work instruction",
      description: "누가 해도 같게 만든다.",
      behavior: ["언제 바뀐 몇 판인지 늘 쓴다.", "바뀐 곳은 처음 볼 때 한 번 먼저 보인다.", "맞출 값은 \"12, 범위 11~13 N·m\"처럼 단위까지 쓴다.", "범위를 벗어나면 다음으로 넘기지 않고 누구를 부를지 쓴다.", "옛 판은 열리지 않게 한다."],
      specs: [{ value: "늘", label: "몇 판인지" }, { value: "넘기지 않음", label: "범위 밖" }],
      a11y: ["단계가 바뀌면 제목으로 초점을 옮긴다.", "장갑을 낀 손을 생각해 버튼은 56 이상이다.", "값과 단위를 함께 읽는다."],
      prompt: "작업 표준 보기(Work instruction): 작업 이름과 판, 단계, 맞출 값과 범위, 조심할 것, 확인, 다르면 멈춤, 바뀐 곳. 상태는 default, new-version, checked, out-of-range, stopped, finished, not-trained, loading, offline, error. 범위와 단위를 쓴다.",
      source: 'mobile/WorkInstruction.tsx',
      Demo: WorkInstructionDemo,
    },
    {
      id: "machine-status",
      name: "설비 상태",
      english: "Machine status",
      description: "먼저 가 볼 설비를 안다.",
      behavior: ["선 설비를 먼저, 오래 선 차례로 둔다.", "얼마나 서 있었는지 쓴다.", "신호가 없는 것을 도는 중이나 섬으로 보이지 않는다.", "가는 사람이 있으면 이름을 쓴다.", "불빛 색만으로 나누지 않고 말과 모양을 쓴다."],
      specs: [{ value: "먼저", label: "오래 선 것" }, { value: "따로", label: "신호 없음" }],
      a11y: ["선 설비가 생기면 이름만 한 번 알린다.", "상태는 글로 읽는다.", "거르면 수를 알린다."],
      prompt: "설비 상태(Machine status): 설비마다 도는 중·섬·준비·점검, 언제부터, 까닭, 만든 수와 할 수, 맡은 사람, 거르기. 상태는 default, running, stopped, idle, maintenance, no-signal, claimed, loading, offline, error. 언제부터 섰는지 쓴다.",
      source: 'mobile/MachineStatus.tsx',
      Demo: MachineStatusDemo,
    },
    {
      id: "equipment-check",
      name: "시작 전 점검",
      english: "Equipment check",
      description: "이상한 채로 돌리지 않는다.",
      behavior: ["한 번에 모두 좋음을 누르게 하지 않는다.", "항목마다 무엇을 보면 좋은 것인지 쓴다.", "이상이면 무엇인지 적고 써도 되는지 앱이 정하지 않고 맡은 사람에게 넘긴다.", "위험한 항목이 이상이면 쓰지 말라고 쓴다.", "언제 누가 살폈는지 남긴다."],
      specs: [{ value: "하나씩", label: "좋음 고르기" }, { value: "넘김", label: "써도 되는지" }],
      a11y: ["항목마다 묶음이고 이름을 읽는다.", "빠진 항목으로 초점을 옮긴다.", "이상은 색, 그림, 글로 쓴다."],
      prompt: "시작 전 점검(Equipment check): 항목마다 보는 법과 기준, 좋음·이상·해당 없음, 이상 적기, 쓰지 말라는 표시, 끝내기. 상태는 default, in-progress, abnormal, do-not-use, incomplete, sending, done, failed, already-done, offline. 무엇이 좋은 것인지 쓴다.",
      source: 'mobile/EquipmentCheck.tsx',
      Demo: EquipmentCheckDemo,
    },
    {
      id: "defect-log",
      name: "불량 적기",
      english: "Defect log",
      description: "같은 불량이 이어지면 바로 안다.",
      behavior: ["한 번 누르면 하나 늘고 바로 되돌릴 수 있다.", "수를 직접 칠 수도 있다.", "비율에는 몇 개 가운데 몇 개인지 함께 쓴다.", "같은 불량이 이어지면 알리고 기준은 현장이 정한다.", "누가 만들었는지로 줄 세우지 않는다.", "따로 둔 것은 어디 있는지 쓴다."],
      specs: [{ value: "한 번", label: "누르면 하나" }, { value: "함께", label: "몇 개 가운데" }],
      a11y: ["누를 때마다 종류와 새 수를 짧게 알린다.", "버튼 이름에 종류를 넣는다."],
      prompt: "불량 적기(Defect log): 불량 종류 버튼과 수, 자리, 사진, 만든 수와 비율, 이어짐 알림, 되돌리기, 따로 두기. 상태는 default, counted, repeated, over-limit, held, undone, sending, saved, failed, offline. 몇 개 가운데인지 쓴다.",
      source: 'mobile/DefectLog.tsx',
      Demo: DefectLogDemo,
    },
    {
      id: "downtime-log",
      name: "멈춘 까닭 적기",
      english: "Downtime log",
      description: "무엇 때문에 많이 서는지 안다.",
      behavior: ["설비가 준 때를 먼저 채우고 사람은 까닭만 고른다.", "안 적은 것을 먼저 보인다.", "모르면 \"아직 몰라요\"로 둘 수 있다.", "하나가 두 까닭이면 때를 나눈다.", "짧게 선 것은 묶어서 적을 수 있다.", "까닭마다 합친 때를 긴 차례로 보인다."],
      specs: [{ value: "설비가", label: "때 채우기" }, { value: "사람은", label: "까닭만" }],
      a11y: ["막대는 표로도 읽힌다.", "때를 나누면 두 길이를 알린다.", "버튼 이름에 선 때를 넣는다."],
      prompt: "멈춘 까닭 적기(Downtime log): 선 때와 길이, 까닭 고르기, 나누기, 아직 안 적은 것, 까닭마다 모은 때. 상태는 default, unlabelled, running-stop, labelled, split, invalid, sending, saved, failed, empty, offline. 안 적은 것을 먼저 둔다.",
      source: 'mobile/DowntimeLog.tsx',
      Demo: DowntimeLogDemo,
    },
    {
      id: "shift-handover",
      name: "교대 인계",
      english: "Shift handover",
      description: "말로만 전하다 빠뜨리지 않는다.",
      behavior: ["안전에 걸린 것을 맨 위에 둔다.", "끝나지 않은 일마다 다음에 할 일을 쓴다.", "받는 사람이 항목마다 봤는지 표시하고 물을 수 있다.", "받기 전에는 넘어갔다고 하지 않는다.", "특별한 일이 없으면 없다고 직접 고르게 한다."],
      specs: [{ value: "맨 위", label: "안전에 걸린 것" }, { value: "받은 뒤", label: "넘어간 것" }],
      a11y: ["항목마다 체크 이름이 있다.", "받으면 누가 언제 받았는지 알린다.", "물음은 그 항목에 잇는다."],
      prompt: "교대 인계(Shift handover): 꼭 알 것, 끝나지 않은 일, 설비와 안전, 수량, 받는 사람 확인, 물음, 넘긴 기록. 상태는 writing, incomplete, sent, reading, questioned, accepted, not-accepted, failed, offline. 받은 사람을 남긴다.",
      source: 'mobile/ShiftHandover.tsx',
      Demo: ShiftHandoverDemo,
    },
    {
      id: "safety-permit",
      name: "위험 작업 허가",
      english: "Safety permit",
      description: "한 가지라도 빠진 채 시작하지 않는다.",
      behavior: ["빠진 것이 있으면 무엇인지 쓰고 부탁할 수 없게 한다.", "잰 값은 언제 누가 쟀는지와 기준을 함께 쓴다.", "허가한 때가 지나면 저절로 멈춤이 되고 다시 재게 한다.", "누구나 멈출 수 있는 버튼을 늘 둔다.", "허가가 있다고 안전하다고 쓰지 않는다."],
      specs: [{ value: "누구나", label: "멈추기" }, { value: "저절로 멈춤", label: "때가 지나면" }],
      a11y: ["남은 때는 30분 전과 끝만 알린다.", "기준 밖은 색, 그림, 글로 쓴다.", "멈춤 버튼은 늘 같은 자리다."],
      prompt: "위험 작업 허가(Safety permit): 작업과 자리, 되는 때, 갖출 것, 잰 값과 기준, 지켜보는 사람, 허가한 사람, 시작·멈춤·끝. 상태는 draft, missing, measuring, out-of-range, waiting, approved, working, expired, stopped, closed, failed, offline. 잰 때와 기준을 쓴다.",
      source: 'mobile/SafetyPermit.tsx',
      Demo: SafetyPermitDemo,
    },
    {
      id: "near-miss",
      name: "아차사고 알리기",
      english: "Near miss report",
      description: "다치기 전에 고친다.",
      behavior: ["지금도 위험하면 먼저 멈추고 떨어지라고 쓴다.", "누구 잘못인지 묻지 않는다.", "이름을 밝히지 않아도 되고 그때 누가 볼 수 있는지 쓴다.", "세 가지만 고르면 보낼 수 있다.", "어떻게 고쳤는지 알린 사람에게 돌려준다."],
      specs: [{ value: "세 가지", label: "보내는 데 드는 것" }, { value: "묻지 않음", label: "누구 잘못인지" }],
      a11y: ["빠진 것으로 초점을 옮긴다.", "보낸 뒤 결과 제목을 알린다.", "지금 위험함은 맨 앞에 읽힌다."],
      prompt: "아차사고 알리기(Near miss report): 있었던 일 고르기, 자리와 때, 한마디, 사진, 이름 밝히지 않기, 보내기, 어떻게 고쳤는지. 상태는 default, invalid, danger-now, sending, sent, reviewing, fixed, failed, offline. 어떻게 고쳤는지 알린다.",
      source: 'mobile/NearMiss.tsx',
      Demo: NearMissDemo,
    },
  ],
} satisfies KitGroup;
