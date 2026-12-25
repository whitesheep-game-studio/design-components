import type { KitGroup } from '../types';
import { Demo as WardBoardDemo } from './WardBoard';
import { Demo as PatientCheckDemo } from './PatientCheck';
import { Demo as CareQueueDemo } from './CareQueue';
import { Demo as OrderCheckDemo } from './OrderCheck';
import { Demo as MedRoundDemo } from './MedRound';
import { Demo as NursingNoteDemo } from './NursingNote';
import { Demo as SurgeryCheckDemo } from './SurgeryCheck';
import { Demo as CriticalResultDemo } from './CriticalResult';

// 병원 업무: WSDS 1.27.0 명세 예제.
export default {
  platform: 'mobile',
  group: '병원 업무',
  order: 88,
  items: [
    {
      id: "ward-board",
      name: "병동 한눈에 보기",
      english: "Ward board",
      description: "먼저 가야 할 자리를 안다.",
      behavior: ["살필 것이 있는 자리를 먼저 쓰고 까닭을 말로 붙인다.", "이름은 가운데를 가리고 병 이름은 쓰지 않는다.", "급한 것은 간호사와 의사가 정한 대로만 보이고 화면이 점수를 매기지 않는다.", "언제 적은 것인지 쓰고, 오래됐으면 직접 가서 보라고 알린다."],
      specs: [{ value: "먼저", label: "살필 것이 있는 자리" }, { value: "가운데를 가림", label: "환자 이름" }],
      a11y: ["자리마다 번호와 까닭을 이어 읽는다.", "색과 함께 말을 쓴다.", "새로 바뀐 자리만 한 번 알린다."],
      prompt: "병동 한눈에 보기(Ward board): 살필 것이 있는 자리와 까닭, 나머지 자리, 빈 자리, 맡은 사람, 내가 맡은 자리만, 적은 때. 상태는 default, mine-only, all-calm, stale, empty-bed, loading, offline, error. 살필 까닭을 쓴다.",
      source: 'mobile/WardBoard.tsx',
      Demo: WardBoardDemo,
    },
    {
      id: "patient-check",
      name: "환자 확인",
      english: "Patient check",
      description: "다른 사람에게 하지 않는다.",
      behavior: ["이름과 생년월일을 환자에게 말해 달라고 한다.", "\"김나무 님이세요?\"처럼 답을 알려 주며 묻지 않는다.", "방 번호와 침대 번호로는 확인하지 않는다.", "둘이 맞아야 다음으로 간다.", "하나라도 다르면 멈추고 누구에게 알릴지 쓴다.", "말을 못 하면 팔찌와 보호자로 확인한다."],
      specs: [{ value: "두 가지", label: "이름과 생년월일" }, { value: "스스로 말함", label: "답을 알려 주지 않음" }],
      a11y: ["물을 말은 그대로 읽을 수 있는 글이다.", "다르면 경고로 알리고 멈춘 까닭으로 초점을 옮긴다."],
      prompt: "환자 확인(Patient check): 할 일, 환자가 말한 이름, 생년월일, 팔찌 찍기, 다를 때 멈춤, 알레르기. 상태는 default, one-match, matched, mismatch, cannot-speak, no-wristband, scanning, failed, offline. 환자가 스스로 말하게 한다.",
      source: 'mobile/PatientCheck.tsx',
      Demo: PatientCheckDemo,
    },
    {
      id: "care-queue",
      name: "진료 차례 정하기",
      english: "Care queue",
      description: "기다리다 나빠지는 사람을 놓치지 않는다.",
      behavior: ["급한 정도는 간호사가 정한 것을 쓴다.", "온 차례가 아니면 까닭을 보인다.", "오래 기다린 사람은 다시 살피라고 알린다.", "차례를 바꾸면 까닭을 적게 한다.", "불러도 답이 없으면 지우지 않고 다시 부른다.", "환자가 보는 화면에는 까닭을 보이지 않는다."],
      specs: [{ value: "간호사", label: "급한 정도를 정함" }, { value: "다시 살핌", label: "오래 기다린 사람" }],
      a11y: ["차례 목록이고 몇 번째인지 읽는다.", "부른 뒤 다음 사람으로 초점을 옮긴다."],
      prompt: "진료 차례 정하기(Care queue): 급한 정도와 까닭, 온 때와 기다린 때, 다시 볼 때, 차례 바꾸기와 까닭, 부르기. 상태는 default, recheck-due, reordered, called, no-answer, empty, loading, offline, failed. 다시 살필 때를 알린다.",
      source: 'mobile/CareQueue.tsx',
      Demo: CareQueueDemo,
    },
    {
      id: "order-check",
      name: "처방 넣기 전 확인",
      english: "Order check",
      description: "위험한 약을 그냥 넣지 않는다.",
      behavior: ["꼭 멈출 것과 알아 둘 것을 가른다.", "어디에 적힌 기록인지와 언제 것인지 쓴다.", "셈에 필요한 몸무게가 없으면 셈하지 않고 재라고 한다.", "그래도 넣으려면 까닭을 글로 남긴다.", "화면은 약을 권하지 않는다.", "알아 둘 것마다 창을 띄우지 않는다."],
      specs: [{ value: "둘로 가름", label: "멈출 것과 알아 둘 것" }, { value: "까닭을 남김", label: "그래도 넣을 때" }],
      a11y: ["멈출 것은 경고로 알리고 알아 둘 것은 글로 둔다.", "까닭이 비면 그 칸으로 초점을 옮긴다."],
      prompt: "처방 넣기 전 확인(Order check): 약과 양과 길, 알레르기, 함께 먹는 약, 몸무게와 콩팥 수치, 바꾸기, 까닭 쓰고 넣기. 상태는 default, allergy, interaction, missing-weight, override, sent, failed, offline. 멈출 것만 멈춘다.",
      source: 'mobile/OrderCheck.tsx',
      Demo: OrderCheckDemo,
    },
    {
      id: "med-round",
      name: "약 드리기",
      english: "Medicine round",
      description: "빠뜨리거나 두 번 주지 않는다.",
      behavior: ["환자를 먼저 확인하고 약을 하나씩 찍는다.", "다른 약이면 멈추고 무엇이 다른지 쓴다.", "못 줬으면 까닭을 고르고 의사에게 알릴지 묻는다.", "미리 한꺼번에 줬다고 적지 못한다.", "적은 것은 되돌리되 고친 기록이 남는다."],
      specs: [{ value: "하나씩", label: "찍고 적기" }, { value: "까닭을 고름", label: "못 준 약" }],
      a11y: ["약마다 버튼 이름에 약 이름을 넣는다.", "찍은 결과를 소리와 글로 함께 알린다."],
      prompt: "약 드리기(Medicine round): 환자와 때, 약마다 양과 길, 약 찍기, 줬어요와 못 줬어요, 까닭, 되돌리기, 다음 환자. 상태는 default, scanned, wrong-medicine, given, not-given, late, recheck, all-done, failed, offline. 하나씩 찍고 적는다.",
      source: 'mobile/MedRound.tsx',
      Demo: MedRoundDemo,
    },
    {
      id: "nursing-note",
      name: "간호 기록",
      english: "Nursing note",
      description: "다음 사람이 이어서 살핀다.",
      behavior: ["본 것과 한 일과 뒤에 어땠는지 가른다.", "있었던 때와 적은 때가 다르면 둘 다 쓴다.", "고치면 전 글이 남는다.", "지난 글을 복사해 붙이면 붙인 글이라고 알린다.", "환자를 탓하는 말 대신 본 대로 쓰게 한다.", "환자가 자기 기록을 볼 수 있다고 알린다."],
      specs: [{ value: "셋으로", label: "본 것·한 일·뒤에 어땠는지" }, { value: "전 글이 남음", label: "고친 기록" }],
      a11y: ["칸마다 이름이 있다.", "때는 time 요소이다.", "저장하면 새 글의 제목을 알린다."],
      prompt: "간호 기록(Nursing note): 본 것, 한 일, 뒤에 어땠는지, 때, 적은 사람, 고치기와 전 글, 남의 글. 상태는 default, writing, late-entry, invalid, saved, amended, locked, failed, offline. 본 대로 쓴다.",
      source: 'mobile/NursingNote.tsx',
      Demo: NursingNoteDemo,
    },
    {
      id: "surgery-check",
      name: "수술 확인",
      english: "Surgery check",
      description: "환자·자리·수술이 맞는지 함께 안다.",
      behavior: ["마취 전, 자르기 전, 방을 나가기 전에 한 번씩 멈춘다.", "한 사람이 읽고 맡은 사람이 답한다.", "하나라도 비면 다음으로 가지 못한다.", "안 맞으면 멈춘 까닭과 누구를 부를지 쓴다.", "미리 다 눌러 두지 못하게 한다.", "세는 것(거즈·바늘)은 수를 적는다."],
      specs: [{ value: "세 번", label: "함께 멈추는 때" }, { value: "하나라도 비면", label: "다음으로 못 감" }],
      a11y: ["단계 이름과 몇 가지 남았는지 읽는다.", "글자는 멀리서도 읽힐 만큼 크다.", "장갑으로도 누를 만큼 넓다."],
      prompt: "수술 확인(Surgery check): 마취 전·자르기 전·나가기 전, 확인할 것, 누가 말했는지, 안 맞을 때 멈춤, 다음으로. 상태는 default, first-stop, second-stop, last-stop, mismatch, not-done, all-done, offline, failed. 모두 멈추고 소리 낸다.",
      source: 'mobile/SurgeryCheck.tsx',
      Demo: SurgeryCheckDemo,
    },
    {
      id: "critical-result",
      name: "급한 검사 알리기",
      english: "Critical result",
      description: "들은 사람이 바르게 들었는지 안다.",
      behavior: ["값과 단위와 보통 범위를 함께 쓴다.", "들은 사람이 값을 다시 말하게 하고 그 값을 적는다.", "다르면 다시 말해 달라고 한다.", "닿지 않으면 다음에 알릴 사람을 보인다.", "문자만 보낸 것을 알렸다고 하지 않는다.", "지난 때를 보인다."],
      specs: [{ value: "다시 말함", label: "들은 값을 확인" }, { value: "다음 사람", label: "닿지 않을 때" }],
      a11y: ["값은 단위까지 읽는다.", "다른 값이면 경고로 알린다.", "지난 때는 1분마다 읽지 않는다."],
      prompt: "급한 검사 알리기(Critical result): 검사와 값과 보통 범위, 나온 때, 알릴 사람, 다시 읽어 준 값, 못 닿을 때 다음 사람, 알린 기록. 상태는 default, calling, read-back-wrong, told, no-answer, next-person, done, failed, offline. 다시 말하게 한다.",
      source: 'mobile/CriticalResult.tsx',
      Demo: CriticalResultDemo,
    },
  ],
} satisfies KitGroup;
