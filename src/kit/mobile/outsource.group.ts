import type { KitGroup } from '../types';
import { Demo as WorkOrderDemo } from './WorkOrder';
import { Demo as SuppliedMaterialDemo } from './SuppliedMaterial';
import { Demo as VendorProgressDemo } from './VendorProgress';
import { Demo as WorkInspectionDemo } from './WorkInspection';
import { Demo as ReworkRequestDemo } from './ReworkRequest';
import { Demo as PaymentDueDemo } from './PaymentDue';
import { Demo as ScopeChangeDemo } from './ScopeChange';
import { Demo as VendorAccessDemo } from './VendorAccess';

// 외주 관리: WSDS 1.26.0 명세 예제.
export default {
  platform: 'mobile',
  group: '외주 관리',
  order: 86,
  items: [
    {
      id: "work-order",
      name: "작업 맡기기",
      english: "Work order",
      description: "말이 달라 다투지 않는다.",
      behavior: ["일을 시작하기 전에 글로 보낸다.", "검사할 기준을 함께 쓴다.", "값이 정해지지 않았으면 언제 정할지 쓴다.", "받은 쪽이 받아들인 때를 남긴다.", "받아들이기 전에 시작하려 하면 알린다.", "보낸 글은 양쪽이 같은 것을 본다."],
      specs: [{ value: "시작 전에", label: "글로 보내기" }, { value: "함께 씀", label: "검사할 기준" }],
      a11y: ["빠진 칸은 목록으로 알리고 누르면 그 칸으로 간다.", "보낸 뒤 제목으로 초점을 옮긴다."],
      prompt: "작업 맡기기(Work order): 할 일, 받을 것, 검사할 기준, 값과 줄 날, 받을 날, 준 자재, 양쪽 확인, 보내기. 상태는 default, draft, missing, sent, accepted, question, started-early, failed, offline. 시작하기 전에 보낸다.",
      source: 'mobile/WorkOrder.tsx',
      Demo: WorkOrderDemo,
    },
    {
      id: "supplied-material",
      name: "준 자재 맞추기",
      english: "Supplied material",
      description: "어디서 비었는지 안다.",
      behavior: ["준 것에서 쓴 것과 상한 것을 빼 남아야 할 수를 보인다.", "센 수와 다르면 차이만 쓰고 누구 잘못인지 쓰지 않는다.", "까닭을 적은 뒤 맞춘다.", "단위를 늘 쓴다.", "양쪽이 확인해야 끝난다."],
      specs: [{ value: "셈을 보임", label: "남아야 할 수" }, { value: "쓰지 않음", label: "누구 잘못" }],
      a11y: ["표이고 차이를 말로 읽는다.", "센 수 칸 이름에 자재와 단위를 넣는다."],
      prompt: "준 자재 맞추기(Supplied material): 준 것, 만든 수로 셈한 쓴 것, 상한 것, 남아야 할 것과 센 것, 차이와 까닭, 돌려받기. 상태는 default, matched, short, over, counting, invalid, confirmed, failed, offline. 셈을 보인다.",
      source: 'mobile/SuppliedMaterial.tsx',
      Demo: SuppliedMaterialDemo,
    },
    {
      id: "vendor-progress",
      name: "외주 진행",
      english: "Vendor progress",
      description: "늦을 것을 미리 안다.",
      behavior: ["누가 언제 한 말인지 쓴다.", "며칠 말이 없으면 모른다고 쓰고 제때라고 하지 않는다.", "우리가 넘겨주지 않아 멈춘 것을 따로 먼저 보인다.", "늦으면 처음 날과 새 날을 함께 쓴다.", "물어본 때를 남긴다."],
      specs: [{ value: "모른다고 씀", label: "말이 없을 때" }, { value: "먼저", label: "우리 탓에 멈춘 것" }],
      a11y: ["일마다 상태를 말로 쓴다.", "막대에는 이름과 수가 있다.", "물어본 뒤 버튼 이름이 바뀐다."],
      prompt: "외주 진행(Vendor progress): 일마다 받은 말과 때, 다 된 수, 받을 날, 늦음과 새 날, 물어보기, 우리 쪽에서 막힌 것. 상태는 default, on-time, late, no-news, waiting-us, asked, answered, all-in, offline, error. 우리 탓에 멈춘 것을 먼저 쓴다.",
      source: 'mobile/VendorProgress.tsx',
      Demo: VendorProgressDemo,
    },
    {
      id: "work-inspection",
      name: "외주 검사",
      english: "Work inspection",
      description: "왜 안 되는지 알고 고친다.",
      behavior: ["처음 정한 기준만 본다.", "없던 기준을 더하지 않는다.", "다른 것에는 까닭을 적어야 한다.", "언제까지 알려야 하는지 쓴다.", "기한을 넘기면 어떻게 되는지는 앱이 넘긴다.", "결과는 글로 보낸다."],
      specs: [{ value: "정한 것만", label: "보는 기준" }, { value: "글로", label: "결과 알리기" }],
      a11y: ["기준마다 라디오 묶음이다.", "안 본 기준으로 초점을 옮긴다.", "결과가 정해지면 알린다."],
      prompt: "외주 검사(Work inspection): 받은 날과 알릴 날, 기준마다 맞음·다름, 사진과 까닭, 합격·고쳐서 합격·불합격, 결과 보내기. 상태는 default, checking, unchecked, some-failed, passed, conditional, rejected, sent, due-soon, failed, offline. 정한 기준으로만 본다.",
      source: 'mobile/WorkInspection.tsx',
      Demo: WorkInspectionDemo,
    },
    {
      id: "rework-request",
      name: "다시 하기",
      english: "Rework request",
      description: "같은 일로 두 번 다투지 않는다.",
      behavior: ["고칠 곳을 검사에서 가져온다.", "누가 내는지 우리·상대·아직 모름에서 고른다.", "우리가 바꾼 것 때문이면 우리가 낸다고 알린다.", "상대가 다르게 보면 그 말을 그대로 보인다.", "받을 날을 새로 정한다.", "값은 상대가 답하기 전에 깎지 않는다."],
      specs: [{ value: "답을 받은 뒤", label: "값 정하기" }, { value: "그대로 보임", label: "상대의 말" }],
      a11y: ["고칠 곳은 체크 묶음이다.", "상대의 답이 오면 제목을 알린다."],
      prompt: "다시 하기(Rework request): 고칠 곳, 누가 내는지, 새로 받을 날, 돌려보낼 것, 상대의 답, 다시 검사. 상태는 default, drafting, invalid, sent, accepted, disagreed, returned, failed, offline. 상대의 말을 그대로 보인다.",
      source: 'mobile/ReworkRequest.tsx',
      Demo: ReworkRequestDemo,
    },
    {
      id: "payment-due",
      name: "외주 대금 줄 날",
      english: "Payment due",
      description: "줄 돈을 늦지 않게 준다.",
      behavior: ["받은 날부터 센다.", "계산서를 받은 날부터 세지 않는다.", "며칠 안에 줘야 하는지는 앱이 넘긴다.", "줄 날이 쉬는 날이면 앞날을 보인다.", "넘겼으면 며칠인지 쓰고 이자가 붙는지 담당에게 물어보게 한다.", "우리 쪽 결재가 안 끝난 것을 막힌 것으로 쓴다."],
      specs: [{ value: "받은 날부터", label: "세는 날" }, { value: "담당에게", label: "이자 물어보기" }],
      a11y: ["남은 날을 말로 쓴다.", "보내기 버튼 이름에 받는 곳과 금액을 넣는다."],
      prompt: "외주 대금 줄 날(Payment due): 받은 날, 줄 날과 남은 날, 금액과 세금, 막힌 것, 넘긴 날수, 보내기. 상태는 default, soon, overdue, blocked, partly-paid, scheduled, paid, failed, offline. 받은 날부터 센다.",
      source: 'mobile/PaymentDue.tsx',
      Demo: PaymentDueDemo,
    },
    {
      id: "scope-change",
      name: "맡긴 일 바꾸기",
      english: "Scope change",
      description: "공짜로 더 시키지 않는다.",
      behavior: ["전과 뒤를 나란히 쓴다.", "값과 날이 그대로면 그대로라고 쓴다.", "이미 한 일은 값을 준다고 쓴다.", "상대가 받아들이기 전에는 처음 정한 대로 한다.", "상대가 다른 값을 말하면 셋을 함께 보인다.", "바뀐 것은 몇 번째인지 남긴다."],
      specs: [{ value: "나란히", label: "전과 뒤" }, { value: "받아들인 뒤", label: "바뀜" }],
      a11y: ["전과 뒤는 표이고 차이를 말로 읽는다.", "답이 오면 제목을 알린다."],
      prompt: "맡긴 일 바꾸기(Scope change): 바뀌는 것, 전과 뒤, 값과 날이 달라지는 만큼, 이미 한 것, 상대의 답, 바뀐 기록. 상태는 default, invalid, sent, accepted, counter, declined, withdrawn, failed, offline. 이미 한 일의 값을 준다.",
      source: 'mobile/ScopeChange.tsx',
      Demo: ScopeChangeDemo,
    },
    {
      id: "vendor-access",
      name: "외주 직원 권한",
      english: "Vendor access",
      description: "일이 끝나면 저절로 닫힌다.",
      behavior: ["끝나는 날이 없으면 만들 수 없다.", "맡긴 일에 필요한 것만 고르게 한다.", "오래 쓰지 않은 것은 닫자고 알린다.", "닫으면 바로 막히고 무엇이 남는지 쓴다.", "사람마다 따로 만들고 함께 쓰는 계정을 만들지 않는다.", "고객 정보가 보이면 따로 알린다."],
      specs: [{ value: "꼭 정함", label: "끝나는 날" }, { value: "저절로 닫힘", label: "일이 끝난 뒤" }],
      a11y: ["볼 수 있는 것은 체크 묶음이다.", "닫기 버튼 이름에 사람을 넣는다.", "닫은 뒤 알린다."],
      prompt: "외주 직원 권한(Vendor access): 사람과 회사, 볼 수 있는 것, 끝나는 날, 마지막 쓴 때, 늘리기, 닫기. 상태는 default, invited, expiring, expired, too-wide, extended, closed, failed, offline. 끝나는 날을 꼭 정한다.",
      source: 'mobile/VendorAccess.tsx',
      Demo: VendorAccessDemo,
    },
  ],
} satisfies KitGroup;
