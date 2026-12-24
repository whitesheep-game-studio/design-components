import type { KitGroup } from '../types';
import { Demo as ContractReaderDemo } from './ContractReader';
import { Demo as ClauseCheckDemo } from './ClauseCheck';
import { Demo as ContractFillDemo } from './ContractFill';
import { Demo as SignOrderDemo } from './SignOrder';
import { Demo as LegalDeadlineDemo } from './LegalDeadline';
import { Demo as EvidenceLogDemo } from './EvidenceLog';
import { Demo as DemandLetterDemo } from './DemandLetter';
import { Demo as LegalHelpDemo } from './LegalHelp';

// 법률·계약: WSDS 1.19.0 명세 예제.
export default {
  platform: 'mobile',
  group: '법률·계약',
  order: 62,
  items: [
    {
      id: "contract-reader",
      name: "계약서 쉽게 읽기",
      english: "Contract reader",
      description: "계약서를 서명하기 전에 이해하고 물어볼 것을 모은다.",
      behavior: ["쉬운 말을 먼저 쓰고 원문은 늘 곁에서 연다.", "좋다, 나쁘다, 효력이 없다고 말하지 않는다.", "헷갈릴 만한 조항에는 물어볼 말을 준다.", "모은 질문은 한 번에 복사한다.", "약속은 원문을 따른다고 쓴다."],
      specs: [{ value: "쉬운 말 먼저", label: "조항" }, { value: "늘 곁에", label: "원문" }],
      a11y: ["원문 버튼은 열렸는지 알리고 이름에 조항을 넣는다.", "물어볼 것은 색과 그림, 글로 함께 쓴다.", "담은 것은 조용히 알린다."],
      prompt: "계약서 쉽게 읽기(Contract reader): 제목과 물어볼 것 수, 모두와 물어볼 것만, 조항마다 쉬운 말과 물어볼 말, 원문 보기, 질문에 담기, 질문 복사. 상태는 default, original-open, question-saved, copied, loading, offline, error. 물어볼 말을 그대로 보낼 수 있게 쓴다.",
      source: 'mobile/ContractReader.tsx',
      Demo: ContractReaderDemo,
    },
    {
      id: "clause-check",
      name: "빠진 조항 살피기",
      english: "Clause check",
      description: "계약서에 빠지거나 흐린 것을 찾아 물어본다.",
      behavior: ["있어요, 흐려요, 없어요 셋으로만 나눈다.", "없거나 흐린 것을 위에 둔다.", "흐리면 계약서의 그 말을 옮겨 쓴다.", "다 있어도 괜찮은 계약이라고 하지 않는다."],
      specs: [{ value: "셋", label: "나누는 법" }, { value: "물을 말", label: "빠졌을 때" }],
      a11y: ["셋은 그림과 글로 함께 쓴다.", "복사 버튼 이름에 항목을 넣는다.", "복사가 막히면 다른 길을 알린다."],
      prompt: "빠진 조항 살피기(Clause check): 물어볼 것 수, 계약 종류, 항목마다 있음·흐림·없음과 자리, 물을 말, 복사. 상태는 has-missing, all-present, copied, loading, error. 물을 말을 함께 준다.",
      source: 'mobile/ClauseCheck.tsx',
      Demo: ClauseCheckDemo,
    },
    {
      id: "contract-fill",
      name: "계약서 채우기",
      english: "Contract fill-in",
      description: "간단한 약속을 빠짐없는 글로 만든다.",
      behavior: ["한 칸을 쓸 때마다 글이 바로 바뀐다.", "빈 곳은 점선과 \"비어 있음\"으로 함께 보인다.", "돈은 숫자와 한글로 함께 쓴다.", "오늘보다 앞선 날은 받지 않는다.", "주민등록번호를 묻지 않는다."],
      specs: [{ value: "바로 바뀜", label: "약속하는 글" }, { value: "숫자와 한글", label: "돈" }],
      a11y: ["빈 채로 끝내면 첫 빈 칸으로 초점을 옮기고 까닭을 읽는다.", "다 쓰면 제목으로 옮긴다."],
      prompt: "계약서 채우기(Contract fill-in): 물음과 칸, 남은 수, 약속하는 글, 빈 곳 표시, 다 썼어요, 고치기. 상태는 empty, partly-filled, invalid, complete, offline. 돈을 한글로도 쓴다.",
      source: 'mobile/ContractFill.tsx',
      Demo: ContractFillDemo,
    },
    {
      id: "sign-order",
      name: "서명 차례",
      english: "Signing order",
      description: "여러 사람이 차례대로 서명하게 한다.",
      behavior: ["제목에 지금 누구 차례인지 쓴다.", "읽었다고 표시한 뒤에 서명한다.", "글이 바뀌면 앞선 서명을 쓰지 않고 처음부터 받으며 까닭을 쓴다.", "서명하지 않을 때는 무엇이 되는지 묻고 고쳐 달라는 길을 함께 준다.", "재촉은 하루에 한 번이다."],
      specs: [{ value: "읽은 뒤", label: "서명" }, { value: "다시 받음", label: "글이 바뀌면" }],
      a11y: ["차례는 순서 있는 목록이다.", "서명한 뒤 제목으로 초점을 옮긴다.", "상태는 숫자, 체크, 글로 함께 알린다."],
      prompt: "서명 차례(Signing order): 지금 차례, 서명한 수, 사람마다 상태와 때, 계약서 읽기, 끝까지 읽었어요, 서명하기, 서명하지 않기, 알리기. 상태는 my-turn, waiting, complete, changed, declining, declined, loading, offline, error. 바뀌면 다시 받는다.",
      source: 'mobile/SignOrder.tsx',
      Demo: SignOrderDemo,
    },
    {
      id: "legal-deadline",
      name: "답할 기한",
      english: "Legal deadline",
      description: "법원에서 온 종이에 언제까지 답할지 안다.",
      behavior: ["마지막 날을 가장 크게 쓴다.", "받은 날은 세지 않고, 마지막 날이 토요일이나 쉬는 날이면 다음 날로 넘긴다.", "어떻게 셌는지 차례로 쓴다.", "지났어도 끝났다고 하지 않고 바로 물어보게 한다.", "어림이라고 쓴다."],
      specs: [{ value: "받은 다음 날", label: "세는 첫날" }, { value: "다음 날로", label: "쉬는 날이면" }],
      a11y: ["바뀐 날은 조용히 알린다.", "날짜에 요일을 함께 쓴다.", "받은 날의 뜻을 칸 곁에 쓴다."],
      prompt: "답할 기한(Legal deadline): 받은 종이, 받은 날, 마지막 날과 남은 날, 이렇게 셌어요, 알림, 132에 묻기. 상태는 counting, moved-by-holiday, today, passed, invalid-date, reminder-on. 받은 날이 무엇인지 쓴다.",
      source: 'mobile/LegalDeadline.tsx',
      Demo: LegalDeadlineDemo,
    },
    {
      id: "evidence-log",
      name: "증거 모으기",
      english: "Evidence log",
      description: "나중에 보일 문자와 기록을 빠짐없이 모은다.",
      behavior: ["넣은 차례가 아니라 있었던 날 차례로 세운다.", "원본이 있는지 하나마다 쓴다.", "있었던 일만 짧게 쓰게 한다.", "남의 대화나 비밀번호를 모으라고 하지 않는다.", "지운 것은 되돌릴 수 있다."],
      specs: [{ value: "있었던 날", label: "차례" }, { value: "하나마다", label: "원본" }],
      a11y: ["날은 time 요소로 쓴다.", "버튼 이름에 날과 종류를 넣는다.", "적은 뒤 제목으로 초점을 옮긴다."],
      prompt: "증거 모으기(Evidence log): 모은 수와 원본 없는 수, 날짜마다 종류와 알 수 있는 것, 원본 넣기, 적기, 한 묶음으로 받기, 지우기, 되돌리기. 상태는 default, missing-original, adding, invalid, removed, undone, loading, empty, offline, error. 원본이 있는지 쓴다.",
      source: 'mobile/EvidenceLog.tsx',
      Demo: EvidenceLogDemo,
    },
    {
      id: "demand-letter",
      name: "내용증명 쓰기",
      english: "Demand letter",
      description: "있었던 일과 바라는 것을 차분히 글로 보낸다.",
      behavior: ["있었던 일, 바라는 것, 언제까지를 차례로 쓴다.", "보내기 전에 이름, 날, 돈을 읽어 보게 한다.", "똑같은 글 세 통과 우체국에서 할 일을 쓴다.", "보냈다는 증명일 뿐 돈을 받게 해 주지는 않는다고 쓴다.", "겁주는 말을 넣지 않는다."],
      specs: [{ value: "세 통", label: "뽑는 수" }, { value: "보냈다는 것", label: "증명" }],
      a11y: ["틀린 칸으로 초점을 옮긴다.", "단계가 바뀌면 제목으로 옮긴다.", "글은 이름이 있는 묶음이다."],
      prompt: "내용증명 쓰기(Demand letter): 빌려준 날, 받을 돈, 언제까지, 글 만들기, 보낼 글, 세 통 뽑기, 고치기, 이다음에 할 일. 상태는 writing, invalid, reading, printed, offline. 법적인 뜻을 과장하지 않는다.",
      source: 'mobile/DemandLetter.tsx',
      Demo: DemandLetterDemo,
    },
    {
      id: "legal-help",
      name: "물어볼 곳 찾기",
      english: "Legal help finder",
      description: "혼자 정하지 않고 알맞은 곳에 물어본다.",
      behavior: ["법 이름이 아니라 겪은 일로 고르게 한다.", "번호와 값, 묻는 길을 함께 쓴다.", "곁에 둘 것이 없어도 전화해도 된다고 쓴다.", "번호는 앱이 확인한 날을 함께 둔다.", "이길 수 있는지 말하지 않는다."],
      specs: [{ value: "겪은 일", label: "고르는 법" }, { value: "값과 길", label: "함께 쓰는 것" }],
      a11y: ["전화 버튼 이름에 곳과 번호를 넣는다.", "곁에 둘 것은 이름이 있는 묶음의 체크박스다."],
      prompt: "물어볼 곳 찾기(Legal help finder): 무슨 일인지, 곳마다 하는 일과 값과 길, 전화하기, 곁에 둘 것. 상태는 default, item-ready, loading, offline, error. 돈이 드는지 먼저 쓴다.",
      source: 'mobile/LegalHelp.tsx',
      Demo: LegalHelpDemo,
    },
  ],
} satisfies KitGroup;
