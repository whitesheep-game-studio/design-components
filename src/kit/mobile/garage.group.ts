import type { KitGroup } from '../types';
import { Demo as CarIntakeDemo } from './CarIntake';
import { Demo as RepairEstimateDemo } from './RepairEstimate';
import { Demo as ExtraRepairDemo } from './ExtraRepair';
import { Demo as CarCheckupDemo } from './CarCheckup';
import { Demo as LiftCheckDemo } from './LiftCheck';
import { Demo as FaultCodeDemo } from './FaultCode';
import { Demo as WheelTorqueDemo } from './WheelTorque';
import { Demo as RepairHandbackDemo } from './RepairHandback';

// 자동차 정비소: WSDS 1.36.0 명세 예제.
export default {
  platform: 'mobile',
  group: '자동차 정비소',
  order: 110,
  items: [
    {
      id: "car-intake",
      name: "차 맡기기",
      english: "Car intake",
      description: "찾을 때 있던 흠인지 새 흠인지 다투지 않는다.",
      behavior: ["손님이 한 말을 그대로 적고 고장 이름으로 바꾸지 않는다.", "언제, 어떤 때 그러는지 되묻는다.", "있던 흠은 자리와 모양을 함께 적고 손님과 같이 본다.", "흠이 없어도 없다고 적는다.", "맡긴 물건은 이름으로 적고 귀중품은 가져가게 한다.", "확인받기 전에는 맡았다고 하지 않는다."],
      specs: [{ value: "손님의 말", label: "그대로 적음" }, { value: "있던 흠", label: "함께 보고 남김" }],
      a11y: ["흠의 자리는 그림만이 아니라 글로 고른다.", "더한 흠을 조용히 알린다."],
      prompt: "차 맡기기(Car intake): 차 번호와 달린 거리, 손님이 한 말, 있던 흠과 자리, 맡긴 물건, 연락할 길, 손님 확인, 맡기기. 상태는 default, invalid, no-damage, damage-added, waiting-confirm, confirmed, sent, failed, offline. 손님의 말을 그대로 둔다.",
      source: 'mobile/CarIntake.tsx',
      Demo: CarIntakeDemo,
    },
    {
      id: "repair-estimate",
      name: "정비 견적서",
      english: "Repair estimate",
      description: "고치기 전에 얼마인지 알고 정한다.",
      behavior: ["고칠 것마다 까닭, 부품값, 품값을 갈라 쓴다.", "급한 것과 나중에 해도 되는 것을 나누고 미리 골라 두지 않는다.", "새 부품, 다시 만든 부품, 쓰던 부품을 같은 크기로 두고 값과 보증을 함께 쓴다.", "하지 않는 길을 숨기지 않고 겁주지 않는다.", "고른 것만 더한다.", "날이 지난 견적은 다시 받게 한다."],
      specs: [{ value: "값", label: "부품과 품을 갈라" }, { value: "처음 모습", label: "아무것도 안 고름" }],
      a11y: ["고칠 때마다 더한 값을 조용히 알린다.", "급함은 색과 함께 글로 쓴다."],
      prompt: "정비 견적서(Repair estimate): 고칠 것과 까닭, 부품값과 품값, 부품 종류, 하기와 나중에, 더한 값, 견적이 맞는 날, 이대로 맡기기. 상태는 default, urgent, part-choice, some-later, none-picked, agreed, expired, failed, offline. 부품과 품을 갈라 쓴다.",
      source: 'mobile/RepairEstimate.tsx',
      Demo: RepairEstimateDemo,
    },
    {
      id: "extra-repair",
      name: "더 고칠 것 묻기",
      english: "Extra repair",
      description: "허락하지 않은 값을 내지 않는다.",
      behavior: ["답이 오기 전에는 그 일만 멈추고 맡긴 일은 이어 간다.", "맡긴 값, 더할 값, 모두 더한 값을 나란히 쓴다.", "안 하기를 같은 크기로 두고, 안 하면 어떻게 되는지 아는 만큼만 쓴다.", "답이 없으면 하지 않은 것으로 둔다.", "시간을 재촉하는 초읽기를 두지 않는다.", "답한 때와 사람을 남긴다."],
      specs: [{ value: "답이 없으면", label: "하지 않음" }, { value: "맡긴 일", label: "이어 감" }],
      a11y: ["더할 값과 모두 더한 값을 이어 읽는다.", "고른 것은 라디오로 알린다."],
      prompt: "더 고칠 것 묻기(Extra repair): 무엇이 나왔는지와 사진, 맡긴 값과 더할 값, 늦어지는 때, 하기와 안 하기와 전화, 답 기다림. 상태는 default, no-choice, waiting, agreed, declined, call-me, no-answer, failed, offline. 답이 없으면 하지 않는다.",
      source: 'mobile/ExtraRepair.tsx',
      Demo: ExtraRepairDemo,
    },
    {
      id: "car-checkup",
      name: "차 점검표",
      english: "Car checkup",
      description: "무엇이 급하고 무엇이 괜찮은지 안다.",
      behavior: ["곳마다 하나씩 보고 고른다.", "모두 괜찮다는 버튼을 두지 않는다.", "곧이나 지금을 고르면 잰 값이나 본 것을 적게 하고 기준을 옆에 쓴다.", "못 본 곳은 괜찮다고 하지 않고 까닭과 함께 못 봤다고 남긴다.", "보낼 때는 지금 손볼 것을 맨 위에 둔다.", "괜찮은 것도 함께 보인다."],
      specs: [{ value: "못 본 곳", label: "못 봤다고 남김" }, { value: "지금 손볼 것", label: "맨 위" }],
      a11y: ["곳의 이름을 묶음 이름으로 읽는다.", "색과 함께 괜찮음, 곧, 지금을 글로 쓴다."],
      prompt: "차 점검표(Car checkup): 볼 곳 목록, 괜찮음과 곧과 지금, 잰 값과 기준, 못 본 까닭, 남은 수, 손님에게 보내기. 상태는 default, partly-done, needs-now, needs-soon, not-seen, value-missing, all-seen, sent, failed, offline. 잰 값과 기준을 함께 쓴다.",
      source: 'mobile/CarCheckup.tsx',
      Demo: CarCheckupDemo,
    },
    {
      id: "lift-check",
      name: "차 올리기 전 확인",
      english: "Lift check",
      description: "차가 떨어지기 전에 멈춘다.",
      behavior: ["걸음을 건너뛰지 못하게 차례로 보인다.", "차가 더 무거우면 다음으로 가는 길을 두지 않는다.", "무게를 모르면 멈춘다.", "받치는 자리는 차를 만든 곳의 그림을 넣는다.", "조금 올려 흔들었을 때 움직이면 내려서 처음부터 다시 한다.", "잠금에 걸기 전에는 아래로 들어가라고 하지 않는다.", "마쳐도 괜찮다고 장담하지 않고 확인한 때와 사람을 쓴다.", "이 화면은 리프트를 움직이지 않는다."],
      specs: [{ value: "움직이면", label: "내려서 다시" }, { value: "잠금 전", label: "아래로 안 들어감" }],
      a11y: ["걸음이 바뀌면 제목으로 초점을 옮긴다.", "멈춤은 바로 알린다."],
      prompt: "차 올리기 전 확인(Lift check): 차 무게와 리프트가 드는 무게, 받치는 네 자리, 차 안에 사람 없음, 조금 올려 흔들기, 잠금에 걸기, 멈추고 내리기. 상태는 default, too-heavy, points-left, raised-little, moved, lowered, locked, ready, unknown-weight, offline. 움직이면 처음부터 다시 한다.",
      source: 'mobile/LiftCheck.tsx',
      Demo: LiftCheckDemo,
    },
    {
      id: "fault-code",
      name: "고장 코드 읽기",
      english: "Fault code",
      description: "코드만 보고 부품을 바꾸지 않는다.",
      behavior: ["코드는 어디를 볼지 알리는 실마리라고 쓴다.", "코드 옆에 바꿀 부품을 적지 않는다.", "볼 것을 쉬운 것부터 차례로 두고 본 결과를 적게 한다.", "까닭을 찾기 전에는 부품을 고르지 않는다.", "지우기 전에 코드와 그때 모습을 남긴다.", "지운 뒤 다시 나오면 같은 코드가 돌아왔다고 쓴다.", "모르는 코드는 모른다고 쓴다."],
      specs: [{ value: "코드", label: "실마리일 뿐" }, { value: "지우기 전", label: "먼저 남김" }],
      a11y: ["코드는 글자 하나씩 읽히게 하고 쉬운 말을 잇는다.", "본 결과를 글로 알린다."],
      prompt: "고장 코드 읽기(Fault code): 코드와 쉬운 말, 나온 때의 모습, 볼 것 차례, 본 결과, 찾은 까닭, 지우기 전에 남기기, 다시 읽기. 상태는 default, checking, cause-found, cause-unknown, saved, cleared, came-back, unknown-code, loading, empty, offline, error. 볼 것부터 차례로 둔다.",
      source: 'mobile/FaultCode.tsx',
      Demo: FaultCodeDemo,
    },
    {
      id: "wheel-torque",
      name: "바퀴 조임 확인",
      english: "Wheel torque",
      description: "바퀴가 풀리지 않게 한다.",
      behavior: ["맞출 힘은 차를 만든 곳의 값을 넣고, 모르면 짐작해 채우지 않고 멈춘다.", "나사는 마주 보는 차례로 하나씩 보인다.", "잰 값이 모자라면 다시 조이고, 넘으면 풀어서 다시 조이게 한다.", "바퀴가 뜨거우면 식은 뒤에 잰다.", "네 바퀴를 한 번에 마쳤다고 하지 않는다.", "달린 뒤 다시 조일 거리를 손님에게 알린다."],
      specs: [{ value: "차례", label: "마주 보는 나사로" }, { value: "모르는 힘", label: "멈추고 찾음" }],
      a11y: ["그림의 차례를 글로도 쓴다.", "잰 값마다 모자람과 맞음과 넘음을 알린다."],
      prompt: "바퀴 조임 확인(Wheel torque): 바퀴 고르기, 나사 차례 그림과 글, 맞출 힘, 잰 값, 다시 조일 거리, 잰 사람, 마치기. 상태는 default, tightening, too-loose, too-tight, all-done, other-wheel, recheck-due, unknown-spec, offline. 마주 보는 차례로 하나씩 보인다.",
      source: 'mobile/WheelTorque.tsx',
      Demo: WheelTorqueDemo,
    },
    {
      id: "repair-handback",
      name: "차 돌려주기",
      english: "Repair handback",
      description: "무엇을 했고 언제까지 다시 봐 주는지 안다.",
      behavior: ["한 일 옆에 안 한 일도 같은 크기로 쓴다.", "견적과 값이 다르면 얼마나 왜 다른지 먼저 보인다.", "빼낸 부품을 보거나 가져갈 수 있다고 알린다.", "다시 봐 주는 기간은 규칙에서 받아 끝나는 날로 쓴다.", "맡긴 물건을 하나씩 돌려받고 나서 받았다고 누른다.", "흠이 새로 있으면 받을 때 바로 적게 한다.", "별점을 달라고 조르지 않는다."],
      specs: [{ value: "안 한 일", label: "같은 크기로" }, { value: "다시 봐 주는 때", label: "끝나는 날로" }],
      a11y: ["값이 다르면 까닭을 값과 이어 읽는다.", "받은 뒤 제목으로 초점을 옮긴다."],
      prompt: "차 돌려주기(Repair handback): 한 일과 안 한 일, 바꾼 부품 보기, 견적과 낸 값, 다시 봐 주는 때, 맡긴 물건, 다음에 볼 것, 차 받기. 상태는 default, price-differs, not-done, parts-kept, item-left, new-damage, received, failed, offline. 안 한 일도 쓴다.",
      source: 'mobile/RepairHandback.tsx',
      Demo: RepairHandbackDemo,
    },
  ],
} satisfies KitGroup;
