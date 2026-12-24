import type { KitGroup } from '../types';
import { Demo as ServiceFinderDemo } from './ServiceFinder';
import { Demo as EligibilityCheckDemo } from './EligibilityCheck';
import { Demo as DocumentChecklistDemo } from './DocumentChecklist';
import { Demo as ApplicationStatusDemo } from './ApplicationStatus';
import { Demo as CertificateIssueDemo } from './CertificateIssue';
import { Demo as StreetReportDemo } from './StreetReport';
import { Demo as TaxBillDemo } from './TaxBill';
import { Demo as DisasterAlertDemo } from './DisasterAlert';

// 민원·공공 서비스 예제. 디자인 시스템(WSDS)에는 아직 이 묶음의 명세가 없다.
export default {
  platform: 'mobile',
  group: '민원·공공 서비스',
  order: 53,
  items: [
    {
      id: "service-finder",
      name: "민원 찾기",
      english: "Service finder",
      description: "제도 이름을 몰라도 겪은 일로 필요한 민원을 찾는다.",
      behavior: ["\"이사했어요\"처럼 겪은 일로 고르거나 평소 말로 찾는다.", "제도 이름 아래에 무엇을 하는 것인지 쉬운 말로 쓴다.", "걸리는 시간과 돈, 가야 하는지를 누르기 전에 쓴다.", "없으면 다른 말과 물어볼 전화를 알린다."],
      specs: [{ value: "겪은 일", label: "찾는 법" }, { value: "시간·돈·장소", label: "누르기 전에" }],
      a11y: ["찾는 칸에 이름이 있다.", "몇 가지인지 알린다.", "버튼 이름에 민원 이름을 넣는다."],
      prompt: "민원 찾기(Service finder): 찾는 칸(평소 말), 겪은 일 고르기, 민원 이름과 쉬운 설명, 걸리는 시간, 돈, 집에서 되는지, 시작하기나 갈 곳 보기. 상태는 default, by-event, searching, no-result, visit-only, loading, offline, error. 제도 이름을 몰라도 찾을 수 있어야 한다.",
      source: 'mobile/ServiceFinder.tsx',
      Demo: ServiceFinderDemo,
    },
    {
      id: "eligibility-check",
      name: "받을 수 있는지 보기",
      english: "Eligibility check",
      description: "신청하기 전에 받을 수 있을지 짧은 물음으로 어림한다.",
      behavior: ["물음마다 묻는 까닭을 쓴다.", "결과는 \"받을 수 있을 것 같아요\"로 쓰고 정하는 곳은 기관이라고 밝힌다.", "조건마다 맞는지와 까닭을 쓰고 답을 바로 고칠 수 있다.", "어려울 것 같아도 신청을 막지 않고 비슷한 도움을 보인다.", "이름을 묻지 않고 답을 남기지 않는다."],
      specs: [{ value: "어림", label: "결과의 뜻" }, { value: "까닭", label: "물음마다" }],
      a11y: ["물음은 제목이고 답은 라디오다.", "단계가 바뀌면 제목으로 초점을 옮긴다.", "맞음과 안 맞음은 색, 그림, 글로 함께 쓴다."],
      prompt: "받을 수 있는지 보기(Eligibility check): 물음과 묻는 까닭, 답(잘 모르겠어요 포함), 몇 번째인지, 어림 결과, 조건마다 까닭, 답 고치기, 신청하러 가기, 비슷한 도움, 물어보기. 상태는 asking, answered, likely, check-needed, unlikely, loading, error. 정해진 것처럼 말하지 않는다.",
      source: 'mobile/EligibilityCheck.tsx',
      Demo: EligibilityCheckDemo,
    },
    {
      id: "document-checklist",
      name: "낼 서류 챙기기",
      english: "Document checklist",
      description: "무엇을 내야 하고 무엇은 안 내도 되는지 안다.",
      behavior: ["기관이 직접 볼 수 있는 서류는 안 내도 된다고 쓴다.", "내가 넣을 것만 몇 개 남았는지 센다.", "집을 빌렸는지처럼 답에 따라 필요한 서류를 바꾼다.", "흐린 사진은 내기 전에 알리고 어떻게 다시 찍을지 쓴다.", "동의하지 않아도 신청할 수 있다고 쓴다."],
      specs: [{ value: "남은 것만", label: "세는 것" }, { value: "내기 전", label: "흐린 사진 알리기" }],
      a11y: ["서류마다 제목과 상태가 있다.", "흐린 사진은 바로 알린다.", "버튼 이름에 서류 이름을 넣는다."],
      prompt: "낼 서류 챙기기(Document checklist): 마감, 상황 고르기, 서류 이름과 까닭, 기관이 확인하는 서류, 넣기, 흐림 알림, 빼기, 기관 확인 동의, 남은 수, 내기. 상태는 needed, not-needed, checking, blurry, added, consent-off, ready, sent, loading, offline, failed. 기관이 가진 서류는 다시 내라고 하지 않는다.",
      source: 'mobile/DocumentChecklist.tsx',
      Demo: DocumentChecklistDemo,
    },
    {
      id: "application-status",
      name: "신청 진행 보기",
      english: "Application status",
      description: "신청이 어디까지 왔고 내가 할 일이 있는지 안다.",
      behavior: ["내가 할 일이 있으면 맨 위에 마감과 함께 둔다.", "누가 보고 있고 언제쯤 끝나는지 쓴다.", "늦어지면 까닭과 새 날, 받는 돈이 줄지 않는지 쓴다.", "물어볼 곳과 말해 줄 번호를 함께 둔다.", "거두기는 묻고, 되돌릴 수 있다."],
      specs: [{ value: "맨 위", label: "내가 할 일" }, { value: "까닭과 새 날", label: "늦어질 때" }],
      a11y: ["단계는 순서 있는 목록이고 지금 단계는 aria-current다.", "할 일을 마치면 제목으로 초점을 옮긴다.", "이름과 통장은 가려서 보인다."],
      prompt: "신청 진행 보기(Application status): 신청 이름과 날, 내가 할 일과 마감, 단계와 담당, 끝나는 때 어림, 늦어짐, 전화와 받은 번호, 낸 내용, 거두기와 되돌리기. 상태는 needs-you, reviewing, delayed, confirming-withdraw, withdrawn, loading, empty, error. 내가 할 일을 맨 위에 둔다.",
      source: 'mobile/ApplicationStatus.tsx',
      Demo: ApplicationStatusDemo,
    },
    {
      id: "certificate-issue",
      name: "증명서 떼기",
      english: "Certificate issue",
      description: "필요한 증명서를 골라 꼭 필요한 내용만 넣어 뗀다.",
      behavior: ["주민등록번호 뒷자리는 처음부터 가린다.", "무엇이 나오는지 떼기 전에 미리 보인다.", "증명서마다 무엇이 나오는지 쉬운 말로 쓴다.", "버튼에 낼 돈을 쓰고, 언제까지 쓸 수 있는지 뗀 뒤에 쓴다.", "안 되면 돈이 나가지 않았다고 쓴다."],
      specs: [{ value: "가림", label: "뒷자리의 처음 모습" }, { value: "5통", label: "한 번에 떼는 수" }],
      a11y: ["증명서는 라디오이고 값을 함께 읽는다.", "미리 보기에 이름이 있다.", "뗀 뒤 제목으로 초점을 옮긴다."],
      prompt: "증명서 떼기(Certificate issue): 증명서 고르기와 쉬운 설명, 값, 뒷자리 가리기, 예전 주소, 미리 보기, 통 수, 떼기, 파일과 인쇄, 쓸 수 있는 날, 진짜인지 확인하는 번호. 상태는 default, full-number, free, paid, issuing, issued, loading, failed, offline. 뒷자리는 처음부터 가린다.",
      source: 'mobile/CertificateIssue.tsx',
      Demo: CertificateIssueDemo,
    },
    {
      id: "street-report",
      name: "동네 불편 알리기",
      english: "Street report",
      description: "길이나 가로등의 문제를 빨리 알리고 언제 고치는지 안다.",
      behavior: ["끊어진 전선처럼 급한 위험은 받지 않고 바로 전화하게 한다.", "같은 곳을 알린 사람이 있으면 고칠 날을 보이고 함께 알리게 한다.", "이름을 쓰지 않아도 알릴 수 있다.", "사진의 얼굴과 차 번호는 가린다고 쓴다.", "받은 번호와 언제 답할지 쓴다."],
      specs: [{ value: "바로 전화", label: "급한 위험" }, { value: "3일", label: "답하는 때" }],
      a11y: ["무슨 일인지는 라디오다.", "급한 안내는 바로 알린다.", "자리를 안 쓰면 그 칸으로 초점을 옮기고 까닭을 읽는다."],
      prompt: "동네 불편 알리기(Street report): 무슨 일인지, 어디인지(지금 여기), 더 알려 줄 것, 사진(얼굴 가림), 같은 곳 알림 합치기, 급한 위험 전화, 받은 번호와 답할 때. 상태는 default, urgent, duplicate, missing-place, sent, joined, saved-offline, offline, failed. 급한 위험은 전화로 보낸다.",
      source: 'mobile/StreetReport.tsx',
      Demo: StreetReportDemo,
    },
    {
      id: "tax-bill",
      name: "고지서",
      english: "Tax bill",
      description: "얼마를 언제까지 왜 내는지 알고 낸다.",
      behavior: ["낼 돈과 마지막 날을 한 문장으로 가장 크게 쓴다.", "지난번과 얼마나 왜 다른지 쓴다.", "날이 지나면 얼마가 더 붙는지 미리 쓴다.", "나누어 낼 수 있으면 더 내는 돈이 있는지 함께 쓴다.", "금액이 이상할 때 물어볼 길을 같은 화면에 둔다."],
      specs: [{ value: "한 문장", label: "돈과 마지막 날" }, { value: "왜", label: "지난번과 다른 까닭" }],
      a11y: ["셈은 이름과 값의 목록이다.", "내기 전에 한 번 묻고 제목으로 초점을 옮긴다.", "남은 날은 글로 쓴다."],
      prompt: "고지서(Tax bill): 이름과 때, 낼 돈과 마지막 날, 지난번과 다른 까닭, 늦으면 더 내는 돈, 한 번에나 나누어, 내기 확인, 영수증, 금액이 이상할 때. 상태는 due, overdue, split, confirming, paying, paid, dispute-open, loading, empty, failed, error. 지난번과 왜 다른지 쓴다.",
      source: 'mobile/TaxBill.tsx',
      Demo: TaxBillDemo,
    },
    {
      id: "disaster-alert",
      name: "재난 알림",
      english: "Emergency alert",
      description: "위험이 닥쳤을 때 지금 무엇을 할지 바로 안다.",
      behavior: ["지금 할 일 하나를 가장 크게 쓴다.", "내가 있는 곳이 들어가는지 쓴다.", "누가 언제 보냈는지 쓴다.", "쉬운 말과 영어로 바꿀 수 있다.", "대피소마다 자리가 있는지와 휠체어로 갈 수 있는지 쓴다.", "끝나면 끝났다고 알리고 돌아가서 조심할 것을 쓴다."],
      specs: [{ value: "22", label: "지금 할 일 크기" }, { value: "3", label: "고를 수 있는 말" }],
      a11y: ["위험과 할 일은 바로 읽는다.", "영어 글에는 lang=\"en\"을 붙인다.", "위험은 색, 그림, 글로 함께 알린다."],
      prompt: "재난 알림(Emergency alert): 위험 정도, 무슨 일, 지금 할 일(하나는 크게), 내가 있는 곳, 보낸 곳과 때, 말 고르기(한국어, 쉬운 말, 영어), 대피소와 자리, 안전하다고 알리기, 끝남. 상태는 danger, easy-words, english, safe-told, over, empty, offline. 지금 할 일 하나를 가장 크게 쓴다.",
      source: 'mobile/DisasterAlert.tsx',
      Demo: DisasterAlertDemo,
    },
  ],
} satisfies KitGroup;
