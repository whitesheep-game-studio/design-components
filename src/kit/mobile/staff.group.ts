import type { KitGroup } from '../types';
import { Demo as HiringRequestDemo } from './HiringRequest';
import { Demo as WorkContractDemo } from './WorkContract';
import { Demo as PayChangeDemo } from './PayChange';
import { Demo as PayrollRunDemo } from './PayrollRun';
import { Demo as StaffTransferDemo } from './StaffTransfer';
import { Demo as RequiredTrainingDemo } from './RequiredTraining';
import { Demo as WorkplaceConcernDemo } from './WorkplaceConcern';
import { Demo as LeavingStepsDemo } from './LeavingSteps';

// 인사 관리: WSDS 1.28.0 명세 예제.
export default {
  platform: 'mobile',
  group: '인사 관리',
  order: 92,
  items: [
    {
      id: "hiring-request",
      name: "사람 뽑아 달라고 하기",
      english: "Hiring request",
      description: "뽑기 전에 자리와 돈을 함께 정한다.",
      behavior: ["빈자리를 채우는지 새 자리를 만드는지 먼저 고른다.", "하는 일을 쓰게 하고 나이·성별·출신 학교를 묻는 칸을 두지 않는다.", "남은 자리와 예산을 넘으면 막지 않고 누가 더 허락해야 하는지 쓴다.", "급여 범위의 아래가 위보다 크면 알린다.", "돌아오면 까닭과 고칠 칸을 보인다."],
      specs: [{ value: "먼저", label: "새 자리인지 빈자리인지" }, { value: "할 일로", label: "나이·성별은 묻지 않음" }],
      a11y: ["고르기는 라디오 묶음이다.", "비거나 틀린 첫 칸으로 초점을 옮긴다.", "넘은 까닭은 급여 칸의 설명으로 잇는다."],
      prompt: "사람 뽑아 달라고 하기(Hiring request): 할 일, 왜 필요한지, 새 자리인지 빈자리인지, 언제부터, 급여 범위, 남은 자리 수와 예산, 부탁하기. 상태는 default, invalid, over-headcount, over-budget, asked, approved, sent-back, failed, offline. 할 일로 쓴다.",
      source: 'mobile/HiringRequest.tsx',
      Demo: HiringRequestDemo,
    },
    {
      id: "work-contract",
      name: "근로계약 맺기",
      english: "Work contract",
      description: "일하기 전에 서로 같은 약속을 안다.",
      behavior: ["꼭 적을 것이 비면 보내지 못하고 무엇이 비었는지 쓴다.", "급여는 한 덩어리로 쓰지 않고 무엇이 얼마인지 가른다.", "상대가 물은 것은 답한 뒤에 다시 보낸다.", "서명하면 두 쪽이 한 부씩 갖고 받은 때를 쓴다.", "약속을 바꾸면 앞과 뒤를 나란히 두고 다시 서명받는다.", "화면은 법에 맞는지 판정하지 않는다."],
      specs: [{ value: "빠진 것", label: "비면 못 보냄" }, { value: "한 부씩", label: "두 쪽이 가짐" }],
      a11y: ["빠진 것은 위에 모아 링크로 잇는다.", "금액은 표의 줄 머리와 함께 읽는다."],
      prompt: "근로계약 맺기(Work contract): 누구와 언제부터, 급여와 셈법, 일하는 때, 쉬는 날, 연차, 곳과 할 일, 빠진 것, 보내기, 한 부 받기. 상태는 default, missing, sent, asked-back, signed, changed, failed, offline. 두 쪽이 한 부씩 갖는다.",
      source: 'mobile/WorkContract.tsx',
      Demo: WorkContractDemo,
    },
    {
      id: "pay-change",
      name: "급여 바꾸기",
      english: "Pay change",
      description: "잘못 넣은 급여가 나가지 않는다.",
      behavior: ["지금과 새 급여를 나란히 두고 차이를 돈과 퍼센트로 쓴다.", "크게 바뀌면 0을 더 붙였는지 다시 묻는다.", "내리는 것은 본인과 약속한 글이 있어야 보낸다.", "지난달부터면 더 줄 돈을 셈해 보인다.", "다른 사람의 급여는 이름 없이 범위로만 보인다.", "누가 이것을 보는지 쓴다."],
      specs: [{ value: "나란히", label: "지금과 새 급여" }, { value: "다시 물음", label: "크게 바뀔 때" }],
      a11y: ["바뀐 금액은 멈춘 뒤 한 번 읽는다.", "오르고 내림을 부호와 말로 쓴다."],
      prompt: "급여 바꾸기(Pay change): 누구, 지금 급여와 새 급여, 차이와 퍼센트, 언제부터, 까닭, 같은 일의 범위, 볼 수 있는 사람, 보내기. 상태는 default, invalid, big-change, lower, out-of-range, back-dated, asked, failed, offline. 언제부터인지 쓴다.",
      source: 'mobile/PayChange.tsx',
      Demo: PayChangeDemo,
    },
    {
      id: "payroll-run",
      name: "월급 넘기기 전 확인",
      english: "Payroll run",
      description: "한 사람도 빠지거나 잘못 받지 않는다.",
      behavior: ["지난달과 다르거나 빈 것이 있는 사람만 위에 둔다.", "왜 다른지 말로 쓴다.", "다 확인하기 전에는 넘기지 못한다.", "넘기기 전에 사람 수와 모두 더한 돈과 주는 날을 다시 보인다.", "넘긴 뒤에는 되돌리는 길과 그때까지 남은 때를 쓴다.", "금액은 처음에 가려 둔다."],
      specs: [{ value: "다른 사람만", label: "먼저 보임" }, { value: "다 본 뒤", label: "넘기기" }],
      a11y: ["사람마다 버튼 이름에 이름을 넣는다.", "남은 수를 알린다.", "가린 금액은 \"가려 둠\"이라고 읽는다."],
      prompt: "월급 넘기기 전 확인(Payroll run): 받을 사람 수와 모두 더한 돈, 지난달과 차이, 살필 사람과 까닭, 확인했어요, 넘기기, 주는 날. 상태는 default, to-check, missing-account, all-checked, handed-over, late, loading, failed, offline. 다른 사람만 살핀다.",
      source: 'mobile/PayrollRun.tsx',
      Demo: PayrollRunDemo,
    },
    {
      id: "staff-transfer",
      name: "자리 옮기기",
      english: "Staff transfer",
      description: "옮긴 날부터 두 팀이 헷갈리지 않는다.",
      behavior: ["본인에게 먼저 묻고 답을 받기 전에는 알리지 않는다.", "바뀌는 것(윗사람·곳·급여)과 그대로인 것을 가른다.", "옛 팀의 권한은 언제 닫히는지 쓴다.", "넘길 일이 남아 있으면 받을 사람을 고른다.", "까닭은 본인과 맡은 사람에게만 보인다."],
      specs: [{ value: "본인 먼저", label: "묻고 알리기" }, { value: "닫히는 날", label: "옛 팀 권한" }],
      a11y: ["앞과 뒤를 \"지금 물류팀, 새 구매팀\"으로 읽는다.", "남은 일의 수를 알린다."],
      prompt: "자리 옮기기(Staff transfer): 누구, 지금 팀과 새 팀, 옮기는 날, 본인 뜻, 바뀌는 것, 닫을 권한, 넘길 일, 알릴 말. 상태는 default, asking, agreed, wants-talk, invalid, access-left, set, failed, offline. 본인에게 먼저 묻는다.",
      source: 'mobile/StaffTransfer.tsx',
      Demo: StaffTransferDemo,
    },
    {
      id: "required-training",
      name: "꼭 들을 교육",
      english: "Required training",
      description: "빠진 교육 때문에 일을 못 하지 않는다.",
      behavior: ["마감이 가까운 것부터 두고 며칠 남았는지 쓴다.", "일하는 때에 들어도 되는지 쓴다.", "듣던 곳부터 잇는다.", "넘겼으면 탓하지 않고 못 하게 되는 일과 다시 들을 길을 쓴다.", "끝내면 증명을 받을 수 있다.", "누가 안 들었는지 팀에 이름으로 보이지 않는다."],
      specs: [{ value: "가까운 것부터", label: "마감" }, { value: "이어 듣기", label: "듣던 곳에서" }],
      a11y: ["얼마나 들었는지 \"30분 가운데 12분\"으로 읽는다.", "버튼 이름에 교육을 넣는다."],
      prompt: "꼭 들을 교육(Required training): 남은 수, 교육마다 걸리는 때와 마감, 어디까지 들었는지, 이어 듣기, 끝낸 증명, 못 듣는 까닭. 상태는 default, due-soon, overdue, in-progress, done, blocked-work, all-done, loading, offline, error. 듣던 곳부터 잇는다.",
      source: 'mobile/RequiredTraining.tsx',
      Demo: RequiredTrainingDemo,
    },
    {
      id: "workplace-concern",
      name: "일터의 어려움 알리기",
      english: "Workplace concern",
      description: "알린 사람이 더 힘들어지지 않는다.",
      behavior: ["누가 보고 누가 못 보는지 보내기 전에 쓴다.", "받을 사람이 그 일과 이어져 있으면 다른 사람을 고르게 한다.", "이름을 안 밝히면 답을 받는 길과 살피기 어려운 점을 함께 쓴다.", "증거를 꼭 붙이라고 하지 않는다.", "쓰던 글은 이 기기에만 두고 화면을 바로 닫는 버튼을 둔다.", "화면은 괴롭힘인지 판정하지 않는다.", "회사 밖에 물어볼 곳을 늘 보인다."],
      specs: [{ value: "누가 보는지", label: "보내기 전에" }, { value: "바로 닫기", label: "늘 첫 버튼" }],
      a11y: ["바로 닫기는 늘 첫 버튼이다.", "누가 보는지는 보내기 버튼의 설명으로 잇는다."],
      prompt: "일터의 어려움 알리기(Workplace concern): 받을 사람 고르기, 이름을 밝힐지, 있었던 일, 언제, 바라는 것, 누가 보는지, 밖의 도움, 진행. 상태는 default, choosing, invalid, saved-draft, sent, being-checked, answered, quick-exit, failed, offline. 누가 보는지 먼저 쓴다.",
      source: 'mobile/WorkplaceConcern.tsx',
      Demo: WorkplaceConcernDemo,
    },
    {
      id: "leaving-steps",
      name: "그만둘 때 정리",
      english: "Leaving steps",
      description: "돈과 물건과 권한이 남지 않는다.",
      behavior: ["내가 할 일과 회사가 할 일을 가른다.", "받을 돈은 언제 무엇이 오는지 쓴다.", "남은 연차는 쓰는지 돈으로 받는지 보인다.", "권한이 닫히는 때를 쓰고 내 것은 먼저 옮기게 한다.", "물건이 없으면 바로 돈을 빼지 않고 물어볼 곳을 쓴다.", "그만두는 까닭을 꼭 쓰라고 하지 않는다.", "떠난 뒤에도 서류를 받을 길을 남긴다."],
      specs: [{ value: "둘로", label: "내 일과 회사 일" }, { value: "떠난 뒤에도", label: "서류 받기" }],
      a11y: ["두 묶음에 제목을 둔다.", "끝낸 일은 \"끝남\"이라고 읽는다."],
      prompt: "그만둘 때 정리(Leaving steps): 마지막 날, 남은 연차, 받을 돈과 날, 돌려줄 물건, 넘길 일, 권한 닫히는 때, 받을 서류. 상태는 default, item-missing, handover-left, pay-date, access-closed, all-done, day-changed, loading, offline, error. 받을 돈과 날을 쓴다.",
      source: 'mobile/LeavingSteps.tsx',
      Demo: LeavingStepsDemo,
    },
  ],
} satisfies KitGroup;
