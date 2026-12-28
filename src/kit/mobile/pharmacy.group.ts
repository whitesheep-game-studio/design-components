import type { KitGroup } from '../types';
import { Demo as DispenseCheckDemo } from './DispenseCheck';
import { Demo as PrescriptionQueryDemo } from './PrescriptionQuery';
import { Demo as SubstituteOfferDemo } from './SubstituteOffer';
import { Demo as DoseLabelDemo } from './DoseLabel';
import { Demo as MedicineCounselDemo } from './MedicineCounsel';
import { Demo as MedicineOverlapDemo } from './MedicineOverlap';
import { Demo as ControlledCountDemo } from './ControlledCount';
import { Demo as MedicineDisposalDemo } from './MedicineDisposal';

// 약국: WSDS 1.35.0 명세 예제.
export default {
  platform: 'mobile',
  group: '약국',
  order: 109,
  items: [
    {
      id: "dispense-check",
      name: "조제 확인",
      english: "Dispense check",
      description: "다른 약이나 다른 양이 나가지 않는다.",
      behavior: ["처방의 약과 담은 약을 위아래로 두고 이름, 세기, 수를 갈라 견준다.", "다르면 무엇이 다른지 쓰고 마치는 버튼을 두지 않는다.", "이름이 비슷한 약은 다른 글자를 굵게 하고 무엇에 쓰는 약인지 함께 쓴다.", "바코드를 못 읽으면 눈으로 봤다고 적고 다른 사람이 다시 보게 한다.", "담은 사람과 다시 보는 사람은 같을 수 없다.", "모두 맞다는 버튼을 두지 않는다."],
      specs: [{ value: "다르면", label: "마칠 수 없음" }, { value: "다시 보기", label: "다른 사람이" }],
      a11y: ["약마다 처방과 담은 것을 이어 읽는다.", "다르면 다른 곳을 먼저 알린다."],
      prompt: "조제 확인(Dispense check): 처방 번호와 약 목록, 약마다 이름과 세기와 수, 담은 약의 바코드, 맞음과 다름, 비슷한 이름 알림, 다시 보는 사람, 마치기. 상태는 default, scanning, matched, mismatch, look-alike, count-differs, barcode-unreadable, second-check, done, offline. 다른 곳을 짚어 쓴다.",
      source: 'mobile/DispenseCheck.tsx',
      Demo: DispenseCheckDemo,
    },
    {
      id: "prescription-query",
      name: "처방 물어보기",
      english: "Prescription query",
      description: "미심쩍은 약을 확인 없이 내주지 않는다.",
      behavior: ["답이 오기 전에는 그 약만 멈춰 두고 무엇을 기다리는지 쓴다.", "앱이 처방을 고치지 않는다.", "바뀐 약은 의사의 답을 적은 뒤에만 들어가고 앞의 것과 나란히 남긴다.", "그대로 쓰라는 답이면 까닭을 함께 적는다.", "환자에게는 확인하고 있다고만 하고 의사가 틀렸다고 쓰지 않는다.", "답을 받지 못하면 다른 전화번호와 다시 걸 때를 보인다."],
      specs: [{ value: "답이 오기 전", label: "그 약만 멈춤" }, { value: "바뀐 처방", label: "앞의 것과 나란히" }],
      a11y: ["멈춘 약이 무엇인지 먼저 읽는다.", "답이 들어오면 제목으로 초점을 옮긴다."],
      prompt: "처방 물어보기(Prescription query): 처방의 약과 적힌 양, 무엇이 이상한지, 물어볼 말, 전화하기, 묻는 중, 답과 답한 사람과 때, 바뀐 처방. 상태는 default, invalid, calling, no-answer, asking, confirmed, changed, cancelled, failed, offline. 누가 언제 답했는지 남긴다.",
      source: 'mobile/PrescriptionQuery.tsx',
      Demo: PrescriptionQueryDemo,
    },
    {
      id: "substitute-offer",
      name: "같은 성분 약으로 바꾸기",
      english: "Substitute offer",
      description: "무엇이 바뀌는지 알고 정한다.",
      behavior: ["두 약을 나란히 두고 성분과 세기는 같고 모양과 값이 다르다고 쓴다.", "바꾸지 않는 길을 같은 크기로 둔다.", "더 좋은 약이라고 하지 않는다.", "의사가 바꾸지 말라고 적었으면 바꾸기를 두지 않고 까닭을 쓴다.", "바꾸면 약봉지에도 적고 의사에게 알릴 때를 보인다.", "기한은 규칙에서 받아 넣는다."],
      specs: [{ value: "바꾸지 않는 길", label: "같은 크기로" }, { value: "바꾸면", label: "의사에게 알림" }],
      a11y: ["두 약의 다른 점을 이름과 함께 읽는다.", "고른 것은 라디오로 알린다."],
      prompt: "같은 성분 약으로 바꾸기(Substitute offer): 처방에 적힌 약, 대신 줄 약, 같은 것과 다른 것, 값의 차이, 바꾸기와 기다리기와 다른 약국, 의사에게 알림. 상태는 default, no-choice, not-allowed, accepted, waiting, other-pharmacy, notice-due, notice-sent, notice-late, failed, offline. 바뀌는 것과 그대로인 것을 함께 쓴다.",
      source: 'mobile/SubstituteOffer.tsx',
      Demo: SubstituteOfferDemo,
    },
    {
      id: "dose-label",
      name: "약봉지 만들기",
      english: "Dose label",
      description: "집에서 봉지만 보고도 바르게 먹는다.",
      behavior: ["먹는 때를 가장 크게 쓴다.", "\"하루 3번\"보다 \"아침, 점심, 저녁 먹고 나서\"로 쓴다.", "약마다 무엇에 쓰는지와 모양을 넣는다.", "큰 글자를 고르면 줄이지 않고 장을 늘린다.", "다른 말로 뽑을 때는 확인된 글만 쓰고 기계가 옮긴 글을 그대로 붙이지 않는다.", "병 이름은 겉에 쓰지 않는다.", "다시 뽑으면 앞의 것을 버리라고 알린다."],
      specs: [{ value: "먹는 때", label: "가장 크게" }, { value: "글이 길면", label: "장을 늘림" }],
      a11y: ["미리 보기는 그림이 아니라 읽을 수 있는 글이다.", "뽑는 동안과 끝을 알린다."],
      prompt: "약봉지 만들기(Dose label): 이름, 먹는 때와 봉지 수, 약마다 이름과 하는 일과 모양, 조심할 것, 글자 크기, 다른 말, 미리 보기, 뽑기. 상태는 default, large-text, other-language, too-long, preview, printing, printed, printer-error, reprint, offline. 먹는 때를 말로 쓴다.",
      source: 'mobile/DoseLabel.tsx',
      Demo: DoseLabelDemo,
    },
    {
      id: "medicine-counsel",
      name: "복약 설명",
      english: "Medicine counsel",
      description: "집에 가서도 어떻게 먹는지 안다.",
      behavior: ["한 번에 하나만 말하고 바로 되묻는다.", "\"아셨죠?\" 대신 \"집에서 어떻게 드실지 말해 주세요\"라고 묻는다.", "시험이 아니라 설명이 잘 됐는지 보는 것이라고 쓴다.", "다르게 알고 있으면 다른 말로 다시 말한다.", "점수를 매기거나 환자가 모른다고 적지 않는다.", "듣고 싶지 않다고 하면 적은 글을 주고 마친다.", "옆 사람이 듣지 않게 병 이름은 화면으로 보인다."],
      specs: [{ value: "한 번에", label: "하나씩" }, { value: "되묻기", label: "설명을 살피는 것" }],
      a11y: ["말할 것마다 말함과 아직을 글로 알린다.", "큰 글은 화면 읽기로도 같은 차례다."],
      prompt: "복약 설명(Medicine counsel): 말할 것 목록, 큰 그림과 짧은 글, 되물을 말, 다시 말하기, 궁금한 것, 다 말함, 적어 주기. 상태는 default, telling, asking-back, explain-again, understood, declined, question, done, offline. 다른 말로 다시 말한다.",
      source: 'mobile/MedicineCounsel.tsx',
      Demo: MedicineCounselDemo,
    },
    {
      id: "medicine-overlap",
      name: "겹치는 약 보기",
      english: "Medicine overlap",
      description: "모르고 같은 약을 두 번 먹지 않는다.",
      behavior: ["같은 성분이 든 약을 묶어 맨 위에 두고 어느 약에 들었는지 쓴다.", "성분을 모르는 약은 겹치지 않는다고 하지 않고 모른다고 쓴다.", "겹치는 것이 없어도 함께 먹어도 된다고 하지 않는다.", "먹던 약을 끊으라고 하지 않고 약사에게 묻게 한다.", "목록은 사람이 고르기 전에는 다른 곳에 보내지 않는다."],
      specs: [{ value: "겹치는 성분", label: "맨 위" }, { value: "모르는 약", label: "모른다고 씀" }],
      a11y: ["겹치는 성분 다음에 약 이름을 읽는다.", "색과 함께 글로 쓴다."],
      prompt: "겹치는 약 보기(Medicine overlap): 먹는 약 목록과 어디서 받았는지, 사려는 약, 겹치는 성분, 모르는 약, 약사에게 묻기, 약 더하기. 상태는 default, overlap, no-overlap, unknown-ingredient, adding, asked, empty, loading, offline, error. 모르는 것은 모른다고 쓴다.",
      source: 'mobile/MedicineOverlap.tsx',
      Demo: MedicineOverlapDemo,
    },
    {
      id: "controlled-count",
      name: "따로 세는 약",
      english: "Controlled count",
      description: "장부와 다른 것을 그날 안다.",
      behavior: ["센 뒤에 장부의 수를 보여 준다.", "먼저 보이면 맞춰 적기 쉽다.", "다르면 다시 세게 하고 그래도 다르면 차이를 그대로 남긴다.", "장부를 센 수로 조용히 고치지 않는다.", "세는 사람과 보는 사람은 달라야 한다.", "누가 가져갔다고 짐작하는 말을 쓰지 않는다.", "알려야 하는 곳과 기한은 규칙에서 받아 넣는다."],
      specs: [{ value: "장부의 수", label: "센 뒤에 보임" }, { value: "둘이서", label: "서로 다른 사람" }],
      a11y: ["센 수를 넣으면 맞음과 다름을 글로 알린다.", "둘째 사람 칸은 이름이 따로 있다."],
      prompt: "따로 세는 약(Controlled count): 약과 장부의 수, 센 수, 세는 사람과 보는 사람, 다름과 까닭, 다시 세기, 알릴 곳, 마치기. 상태는 default, counting, matched, differs, recount, reason, same-person, reported, done, offline. 차이를 그대로 남긴다.",
      source: 'mobile/ControlledCount.tsx',
      Demo: ControlledCountDemo,
    },
    {
      id: "medicine-disposal",
      name: "안 먹는 약 버리기",
      english: "Medicine disposal",
      description: "약이 물이나 다른 사람에게 가지 않는다.",
      behavior: ["알약, 가루약, 물약, 연고를 먼저 고르게 하고 그 약에 맞는 것만 보인다.", "물약처럼 우체통에 넣으면 안 되는 것은 그 자리에서 쓴다.", "하수구나 변기에 버리지 않는다고 쓴다.", "겉의 이름과 병원 이름을 지우라고 알린다.", "받는 곳은 지역마다 다르니 가기 전에 확인하게 한다.", "남은 약을 다른 사람에게 주라고 하지 않는다."],
      specs: [{ value: "물약", label: "우체통에 안 됨" }, { value: "겉의 이름", label: "지우고 버림" }],
      a11y: ["고른 모양에 따라 바뀐 방법을 조용히 알린다.", "그림에는 글이 있다."],
      prompt: "안 먹는 약 버리기(Medicine disposal): 약의 모양 고르기, 모으는 법, 버릴 곳과 여는 때, 넣으면 안 되는 곳, 이름 지우기, 자리마다 다름, 다 버림. 상태는 default, picked, not-in-mailbox, closed-place, no-place, done, loading, empty, offline, error. 모양마다 다른 방법을 쓴다.",
      source: 'mobile/MedicineDisposal.tsx',
      Demo: MedicineDisposalDemo,
    },
  ],
} satisfies KitGroup;
