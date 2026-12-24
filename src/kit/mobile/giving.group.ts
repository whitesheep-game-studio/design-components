import type { KitGroup } from '../types';
import { Demo as DonationFormDemo } from './DonationForm';
import { Demo as CampaignProgressDemo } from './CampaignProgress';
import { Demo as DonationUseDemo } from './DonationUse';
import { Demo as DonationReceiptDemo } from './DonationReceipt';
import { Demo as RecurringGiftDemo } from './RecurringGift';
import { Demo as VolunteerFinderDemo } from './VolunteerFinder';
import { Demo as VolunteerHoursDemo } from './VolunteerHours';
import { Demo as BloodDonationDemo } from './BloodDonation';

// 기부·봉사: WSDS 1.18.0 명세 예제.
export default {
  platform: 'mobile',
  group: '기부·봉사',
  order: 61,
  items: [
    {
      id: "donation-form",
      name: "기부하기",
      english: "Donation form",
      description: "얼마를 얼마나 자주 기부할지 스스로 정한다.",
      behavior: ["금액과 달마다를 미리 골라 두지 않는다.", "가장 적은 금액을 쓴다.", "보내기 전에 어디에, 얼마를, 언제 내는지 한 장으로 다시 본다.", "버튼에 금액을 쓴다.", "되지 않으면 돈이 나가지 않았다고 먼저 쓴다."],
      specs: [{ value: "골라 두지 않음", label: "금액과 달마다" }, { value: "한 장으로", label: "보내기 전" }],
      a11y: ["금액이 비면 그 칸으로 초점을 옮기고 까닭을 읽는다.", "단계가 바뀌면 제목으로 옮긴다."],
      prompt: "기부하기(Donation form): 금액 고르기, 다른 금액, 한 번과 달마다, 이름 보이지 않기, 다시 보기, 기부하기, 거두기. 상태는 default, missing-amount, checking, done, cancelled, offline, failed. 버튼에 금액을 쓴다.",
      source: 'mobile/DonationForm.tsx',
      Demo: DonationFormDemo,
    },
    {
      id: "campaign-progress",
      name: "모금함",
      english: "Campaign progress",
      description: "모인 돈과 모자란 돈, 못 모으면 어떻게 되는지 안다.",
      behavior: ["모인 돈과 모자란 돈을 함께 쓴다.", "다 못 모으면 어떻게 되는지 처음부터 쓴다.", "바란 만큼 모이면 더 모인 돈을 어디에 쓰는지 쓴다.", "끝난 뒤에는 기부하기 대신 쓴 곳 알림을 둔다.", "남은 날로 겁주지 않는다."],
      specs: [{ value: "모자란 돈", label: "함께 쓰는 것" }, { value: "처음부터", label: "못 모을 때" }],
      a11y: ["막대에 이름과 퍼센트가 있다.", "돈은 원까지 읽는다.", "알림은 눌림 상태로 알린다."],
      prompt: "모금함(Campaign progress): 모금함과 단체, 모인 돈, 막대, 모자란 돈, 함께한 사람, 남은 날, 못 모으면, 기부하기, 알리기. 상태는 open, full, ended, loading, offline, error. 못 모을 때를 쓴다.",
      source: 'mobile/CampaignProgress.tsx',
      Demo: CampaignProgressDemo,
    },
    {
      id: "donation-use",
      name: "돈을 쓴 곳",
      english: "Donation use report",
      description: "모인 돈, 쓴 돈, 남은 돈을 맞춰 보고 영수증을 본다.",
      behavior: ["모인 돈에서 쓴 돈을 빼면 남은 돈이 되게 쓴다.", "모금에 든 돈도 숨기지 않는다.", "계획과 달라졌으면 까닭을 쓴다.", "영수증은 개인 정보를 가린다.", "아직이면 언제 올릴지 쓴다."],
      specs: [{ value: "딱 맞음", label: "모인 돈과 쓴 돈" }, { value: "까닭", label: "달라진 것" }],
      a11y: ["막대는 숨기고 금액을 글로 읽힌다.", "영수증 버튼은 열렸는지 알리고 이름에 쓴 곳을 넣는다."],
      prompt: "돈을 쓴 곳(Donation use report): 모인 돈과 쓴 돈과 남은 돈, 쓴 곳마다 금액, 영수증 보기, 계획과 달라진 것, 아직 안 올라옴. 상태는 default, proof-open, not-yet, loading, error. 남은 돈까지 맞춘다.",
      source: 'mobile/DonationUse.tsx',
      Demo: DonationUseDemo,
    },
    {
      id: "donation-receipt",
      name: "기부금 영수증",
      english: "Donation receipt",
      description: "한 해 기부를 모아 보고 영수증을 받는다.",
      behavior: ["영수증이 되는 돈만 더한다.", "안 되는 기부는 까닭을 쓴다.", "줄어드는 세금은 어림이라고 쓰고 셈한 법을 함께 쓴다.", "주민등록번호는 이 화면에서 묻지 않는다.", "연말정산으로 보낼지 스스로 고른다."],
      specs: [{ value: "어림", label: "줄어드는 세금" }, { value: "묻지 않음", label: "주민등록번호" }],
      a11y: ["되는지는 그림과 글로 함께 쓴다.", "고른 뒤 무엇이 되는지 알린다."],
      prompt: "기부금 영수증(Donation receipt): 영수증이 되는 돈, 기부마다 되는지, 줄어들 수 있는 세금, 연말정산으로 보내기, 영수증 받기. 상태는 default, no-receipt, sent-to-tax, loading, empty, offline, error. 어림이라고 쓴다.",
      source: 'mobile/DonationReceipt.tsx',
      Demo: DonationReceiptDemo,
    },
    {
      id: "recurring-gift",
      name: "달마다 하는 기부",
      english: "Recurring gift",
      description: "달마다 나가는 기부를 스스로 바꾼다.",
      behavior: ["금액 바꾸기, 쉬기, 그만두기를 같은 크기로 둔다.", "그만두기는 한 번만 묻고 까닭을 꼭 쓰게 하지 않는다.", "다음에 나가는 날을 쓴다.", "쉬면 언제 다시 나가는지와 미리 알린다는 것을 쓴다.", "돈이 안 나갔으면 건너뛸 수도 있다."],
      specs: [{ value: "한 번만", label: "그만둘 때 물음" }, { value: "같은 크기", label: "세 버튼" }],
      a11y: ["바뀌면 제목으로 초점을 옮긴다.", "물음이 열리면 물음으로 옮긴다."],
      prompt: "달마다 하는 기부(Recurring gift): 단체와 금액, 다음에 나가는 날, 금액 바꾸기, 석 달 쉬기, 그만두기, 다시 하기, 카드 바꾸기. 상태는 active, changing, resting, confirming-end, ended, offline, failed. 그만두기를 같은 화면에 둔다.",
      source: 'mobile/RecurringGift.tsx',
      Demo: RecurringGiftDemo,
    },
    {
      id: "volunteer-finder",
      name: "봉사 찾기",
      english: "Volunteer finder",
      description: "때와 곳, 힘든 정도를 보고 봉사를 고른다.",
      behavior: ["처음이어도 되는지, 계단이 있는지처럼 힘든 정도를 신청 전에 쓴다.", "때와 몇 시간인지를 이름 아래에 쓴다.", "못 가게 되면 한 번에 알리고 까닭을 묻지 않는다.", "다 찼으면 자리 알림을 둔다."],
      specs: [{ value: "신청 전에", label: "힘든 정도" }, { value: "묻지 않음", label: "못 가는 까닭" }],
      a11y: ["봉사마다 제목이 있다.", "버튼 이름에 봉사 이름을 넣는다.", "남은 자리는 글로 쓴다."],
      prompt: "봉사 찾기(Volunteer finder): 누구를 돕나 고르기, 봉사 이름, 때와 길이, 곳, 할 일과 힘든 정도, 남은 자리, 신청, 못 가요. 상태는 open, one-left, full, joined, withdrawn, loading, empty, offline, error. 힘든 정도를 쓴다.",
      source: 'mobile/VolunteerFinder.tsx',
      Demo: VolunteerFinderDemo,
    },
    {
      id: "volunteer-hours",
      name: "봉사한 시간",
      english: "Volunteer hours",
      description: "봉사한 시간이 인정됐는지 알고 확인서를 받는다.",
      behavior: ["인정된 시간만 더해 제목에 쓴다.", "기다리는 시간은 따로 쓴다.", "고칠 것을 맨 위에 두고 까닭을 쓴다.", "고친 것은 다시 확인을 기다린다.", "확인서에는 인정된 시간만 넣는다."],
      specs: [{ value: "인정된 것만", label: "더하는 시간" }, { value: "맨 위", label: "고칠 것" }],
      a11y: ["상태는 색과 그림, 글로 함께 쓴다.", "보내면 제목으로 초점을 옮긴다."],
      prompt: "봉사한 시간(Volunteer hours): 인정된 시간, 기다리는 시간, 봉사마다 상태와 까닭, 시간 고치기, 확인서 받기. 상태는 approved, pending, needs-fix, sent, waiting-to-send, loading, empty, offline, error. 기다리는 시간을 나눠 쓴다.",
      source: 'mobile/VolunteerHours.tsx',
      Demo: VolunteerHoursDemo,
    },
    {
      id: "blood-donation",
      name: "헌혈할 수 있는 날",
      english: "Blood donation day",
      description: "마지막 헌혈에서 며칠이 지났는지로 할 수 있는 날을 안다.",
      behavior: ["날짜만 셈하고 할 수 있는지는 헌혈하는 곳에서 정한다고 쓴다.", "쉬는 날은 마지막에 한 헌혈의 종류를 따른다.", "약, 여행, 몸 상태에 맞는 것이 있으면 먼저 물어보게 한다.", "고른 것은 저장하지 않는다고 쓴다.", "자주 하라고 재촉하지 않는다."],
      specs: [{ value: "날짜만", label: "셈하는 것" }, { value: "저장 안 함", label: "몸 상태 답" }],
      a11y: ["물음은 체크박스다.", "물어보라는 말은 바뀔 때 조용히 알린다.", "할 수 있는 날은 제목에 글로 쓴다."],
      prompt: "헌혈할 수 있는 날(Blood donation day): 할 수 있는 날, 마지막 헌혈, 종류마다 걸리는 때와 하고 나서 쉬는 날, 나에게 맞는 것, 물어보기, 예약하기. 상태는 too-soon, ready, first-time, ask-first, loading, offline, error. 날짜만 셈했다고 쓴다.",
      source: 'mobile/BloodDonation.tsx',
      Demo: BloodDonationDemo,
    },
  ],
} satisfies KitGroup;
