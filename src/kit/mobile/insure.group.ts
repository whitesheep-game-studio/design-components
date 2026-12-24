import type { KitGroup } from '../types';
import { Demo as PolicyListDemo } from './PolicyList';
import { Demo as CoverageCheckDemo } from './CoverageCheck';
import { Demo as ClaimFormDemo } from './ClaimForm';
import { Demo as ClaimProgressDemo } from './ClaimProgress';
import { Demo as AccidentReportDemo } from './AccidentReport';
import { Demo as PayoutBreakdownDemo } from './PayoutBreakdown';
import { Demo as CoverageOverlapDemo } from './CoverageOverlap';
import { Demo as PolicyRenewalDemo } from './PolicyRenewal';

// 보험·보상: WSDS 1.21.0 명세 예제.
export default {
  platform: 'mobile',
  group: '보험·보상',
  order: 67,
  items: [
    {
      id: "policy-list",
      name: "내 보험",
      english: "Policy list",
      description: "무슨 보험이 있고 언제 돈을 내는지 안다.",
      behavior: ["무엇을 위한 보험인지 쉬운 말로 먼저 쓴다.", "다음에 낼 돈과 날을 맨 위에 둔다.", "돈을 못 냈으면 언제까지 내면 이어지는지 쓴다.", "증권 번호는 뒤 네 자리만 보인다.", "더 들라고 권하지 않는다."],
      specs: [{ value: "뒤 네 자리만", label: "증권 번호" }, { value: "맨 위", label: "다음에 낼 날" }],
      a11y: ["보험마다 이름이 있는 목록이다.", "상태는 색과 글로 함께 쓴다.", "자세히 버튼 이름에 보험을 넣는다."],
      prompt: "내 보험(Policy list): 든 보험 수와 달마다 내는 돈, 다음에 내는 날, 보험마다 이름·누구·무엇·끝나는 날, 숨은 보험 찾기. 상태는 default, pay-due, unpaid, ending-soon, ended, loading, empty, offline, error. 다음에 낼 날을 먼저 쓴다.",
      source: 'mobile/PolicyList.tsx',
      Demo: PolicyListDemo,
    },
    {
      id: "coverage-check",
      name: "보장 확인",
      english: "Coverage check",
      description: "청구하기 전에 무엇이 되는지 짐작한다.",
      behavior: ["셋으로만 나누고 약관에 적힌 줄을 함께 보인다.", "받을 수 있다고 약속하지 않고 \"약관에 있어요\"라고 쓴다.", "헷갈리면 물어볼 말을 준다.", "없다고 나와도 청구할 수 있다고 쓴다."],
      specs: [{ value: "셋", label: "나누는 법" }, { value: "함께", label: "약관의 줄" }],
      a11y: ["결과는 그림과 글로 함께 쓰고 바뀌면 알린다.", "약관의 줄은 인용이다.", "복사 버튼 이름에 무엇인지 넣는다."],
      prompt: "보장 확인(Coverage check): 무슨 일인지, 있어요·없어요·물어봐야 해요, 약관의 그 줄, 물어볼 말, 청구하러 가기. 상태는 default, covered, not-covered, unsure, no-match, loading, offline, error. 약관 줄을 함께 보인다.",
      source: 'mobile/CoverageCheck.tsx',
      Demo: CoverageCheckDemo,
    },
    {
      id: "claim-form",
      name: "보험금 청구",
      english: "Claim form",
      description: "빠진 것 없이 한 번에 청구한다.",
      behavior: ["무슨 일인지에 따라 낼 서류가 바뀐다.", "보내기 전에 모두 읽어 보게 한다.", "계좌는 뒤 네 자리만 보인다.", "접수됐다고 하기 전까지는 보내는 중이다.", "못 보내면 쓴 것을 그대로 둔다.", "3년 안에 청구한다고 쓴다."],
      specs: [{ value: "3년 안에", label: "청구할 때" }, { value: "읽어 보기", label: "보내기 전" }],
      a11y: ["빠진 칸으로 초점을 옮긴다.", "단계가 바뀌면 제목으로 옮긴다.", "서류 버튼 이름에 서류를 넣는다."],
      prompt: "보험금 청구(Claim form): 무슨 일, 언제, 병원비, 서류마다 있음·없음, 받을 계좌, 읽어 보기, 청구하기, 접수 번호. 상태는 default, invalid, missing-document, reviewing, sending, sent, failed, blocked, offline. 보내기 전에 읽어 보게 한다.",
      source: 'mobile/ClaimForm.tsx',
      Demo: ClaimFormDemo,
    },
    {
      id: "claim-progress",
      name: "청구 진행",
      english: "Claim progress",
      description: "언제쯤 끝나고 내가 할 일이 있는지 안다.",
      behavior: ["내가 할 일이 있으면 맨 위에 쓴다.", "늦으면 까닭과 새로 정한 날을 쓴다.", "안 주기로 했으면 까닭과 약관의 줄, 다시 봐 달라고 하는 길을 함께 준다.", "줄 날은 \"원칙\"이라고 쓴다."],
      specs: [{ value: "맨 위", label: "내가 할 일" }, { value: "까닭과 길", label: "안 주기로 하면" }],
      a11y: ["단계는 순서 있는 목록이고 지금 단계를 알린다.", "상태는 숫자, 그림, 글로 함께 쓴다."],
      prompt: "청구 진행(Claim progress): 지금 단계와 내가 할 일, 접수·심사·조사·결과, 늦는 까닭, 더 낼 서류, 담당자, 결과와 까닭, 다시 봐 달라고 하기. 상태는 received, reviewing, needs-document, investigating, paid, partly-paid, refused, loading, offline, error. 늦는 까닭을 쓴다.",
      source: 'mobile/ClaimProgress.tsx',
      Demo: ClaimProgressDemo,
    },
    {
      id: "accident-report",
      name: "자동차 사고 접수",
      english: "Accident report",
      description: "놀랐을 때도 할 일을 빠뜨리지 않는다.",
      behavior: ["다친 사람부터 묻고, 있으면 119를 가장 크게 보인다.", "멈추기, 돕기, 알리기, 남기기를 한 걸음씩 보인다.", "누구 잘못인지 묻지도 정하지도 않는다.", "끊겨도 차례와 사진은 남고 이어지면 접수한다고 쓴다."],
      specs: [{ value: "다친 사람", label: "첫 물음" }, { value: "묻지 않음", label: "누구 잘못" }],
      a11y: ["버튼은 크고 한 줄에 하나다.", "전화 버튼 이름에 번호를 넣는다.", "다음 걸음으로 초점을 옮긴다."],
      prompt: "자동차 사고 접수(Accident report): 다친 사람이 있나요, 119와 112, 할 일 차례, 사진 네 가지, 상대 차, 접수하기, 접수 번호. 상태는 default, injured, step-done, missing-photo, sending, sent, failed, offline. 119를 가장 크게 둔다.",
      source: 'mobile/AccidentReport.tsx',
      Demo: AccidentReportDemo,
    },
    {
      id: "payout-breakdown",
      name: "보험금 내역",
      english: "Payout breakdown",
      description: "받은 돈이 낸 돈과 다른 까닭을 안다.",
      behavior: ["받은 돈을 가장 크게 쓰고 병원비에서 하나씩 빼 내려간다.", "뺀 돈마다 쉬운 까닭과 약관의 줄을 붙인다.", "셈은 원 단위까지 맞는다.", "0원이면 까닭을 먼저 쓴다."],
      specs: [{ value: "원 단위까지", label: "셈" }, { value: "하나마다", label: "뺀 까닭" }],
      a11y: ["이름과 값의 목록이다.", "빼는 돈은 \"빼기\"라고 읽는다.", "까닭을 여는 버튼은 열렸는지 알린다."],
      prompt: "보험금 내역(Payout breakdown): 받은 돈, 낸 병원비, 뺀 돈마다 까닭, 셈한 줄, 받은 날과 계좌, 물어보기. 상태는 default, expanded, not-paid-yet, nothing-paid, loading, offline, error. 뺀 까닭을 붙인다.",
      source: 'mobile/PayoutBreakdown.tsx',
      Demo: PayoutBreakdownDemo,
    },
    {
      id: "coverage-overlap",
      name: "겹치는 보장",
      english: "Coverage overlap",
      description: "둘을 내도 두 번 받지 않는 보장을 안다.",
      behavior: ["실제 낸 병원비를 주는 보험은 둘이어도 그 돈 안에서 나눠 준다고 셈으로 보인다.", "정한 돈을 주는 보험은 따로 받는다고 가른다.", "끊으라고 하지 않고, 멈추면 보장이 줄 수 있다고 함께 쓴다."],
      specs: [{ value: "나눠 받음", label: "실제 낸 돈" }, { value: "따로 받음", label: "정한 돈" }],
      a11y: ["나눠 받음과 따로 받음은 그림과 글로 쓴다.", "셈은 글로 읽힌다."],
      prompt: "겹치는 보장(Coverage overlap): 겹치는 보장 수, 보장마다 든 보험, 나눠 받음·따로 받음, 보기 셈, 물어볼 말. 상태는 has-overlap, no-overlap, expanded, loading, offline, error. 셈으로 보인다.",
      source: 'mobile/CoverageOverlap.tsx',
      Demo: CoverageOverlapDemo,
    },
    {
      id: "policy-renewal",
      name: "보험 갱신",
      english: "Policy renewal",
      description: "이어 갈지 정하기 전에 무엇이 바뀌는지 안다.",
      behavior: ["줄어드는 보장을 값보다 먼저 쓴다.", "오른 돈은 얼마와 몇 퍼센트로 함께 쓴다.", "아무것도 안 하면 무엇이 되는지 쓴다.", "이어 가라고도 바꾸라고도 하지 않는다.", "이어 가기 전에 한 번 묻는다."],
      specs: [{ value: "먼저", label: "줄어드는 보장" }, { value: "얼마와 %", label: "오른 돈" }],
      a11y: ["전과 뒤는 글로도 읽힌다.", "화살표는 숨긴다.", "끝난 뒤 제목으로 초점을 옮긴다."],
      prompt: "보험 갱신(Policy renewal): 갱신하는 날과 남은 날, 전과 뒤의 값, 바뀌는 보장, 왜 바뀌는지, 이어 가기, 생각해 보기, 물어보기. 상태는 default, price-up, coverage-changed, due-today, confirming, sending, renewed, failed, ended, offline. 아무것도 안 하면 어떻게 되는지 쓴다.",
      source: 'mobile/PolicyRenewal.tsx',
      Demo: PolicyRenewalDemo,
    },
  ],
} satisfies KitGroup;
