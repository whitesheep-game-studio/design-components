import type { KitGroup } from '../types';
import { Demo as LabNotebookDemo } from './LabNotebook';
import { Demo as ProtocolRunDemo } from './ProtocolRun';
import { Demo as ChemicalLabelDemo } from './ChemicalLabel';
import { Demo as SampleTrackerDemo } from './SampleTracker';
import { Demo as InstrumentBookingDemo } from './InstrumentBooking';
import { Demo as ReadingEntryDemo } from './ReadingEntry';
import { Demo as PaperListDemo } from './PaperList';
import { Demo as StudyConsentDemo } from './StudyConsent';

// 연구·실험: WSDS 1.31.0 명세 예제.
export default {
  platform: 'mobile',
  group: '연구·실험',
  order: 102,
  items: [
    {
      id: "lab-notebook",
      name: "연구 노트",
      english: "Lab notebook",
      description: "나중에 다른 사람이 똑같이 해 볼 수 있다.",
      behavior: ["적은 때는 저절로 붙고 사람이 바꾸지 못한다.", "안 된 것도 똑같이 남긴다.", "고치면 앞의 글을 줄 그어 남기고 까닭과 사람과 때를 쓴다.", "지우는 버튼을 두지 않는다.", "확인은 적은 사람이 아닌 사람이 한다.", "확인한 뒤에는 잠기고 덧붙이기만 된다."],
      specs: [{ value: "고치기 전 글", label: "줄 그어 남김" }, { value: "확인", label: "다른 사람이" }],
      a11y: ["앞의 글은 \"고치기 전\"이라고 먼저 읽는다.", "고친 뒤 그 글로 초점을 옮긴다."],
      prompt: "연구 노트(Lab notebook): 실험 이름, 적은 때와 사람, 적은 글, 안 된 것, 고친 줄과 앞의 글, 까닭, 확인한 사람, 잠김. 상태는 default, invalid, corrected, waiting-check, checked, locked, empty, failed, offline. 안 된 것도 남긴다.",
      source: 'mobile/LabNotebook.tsx',
      Demo: LabNotebookDemo,
    },
    {
      id: "protocol-run",
      name: "실험 순서 따라가기",
      english: "Protocol run",
      description: "빠뜨리지 않고, 달라진 까닭을 안다.",
      behavior: ["지금 할 하나를 크게 쓴다.", "조심할 것은 하기 전에 보인다.", "기다리는 때는 끝나는 시각도 함께 쓴다.", "때가 지나도 저절로 넘어가지 않고 얼마나 지났는지 쓴다.", "다르게 한 것은 잘못이라 하지 않고 정한 것과 한 것을 나란히 남긴다.", "끝난 뒤 다르게 한 것을 모아 보인다."],
      specs: [{ value: "지금 할 하나", label: "크게" }, { value: "다르게 한 것", label: "나란히 남김" }],
      a11y: ["남은 때는 1분마다 읽는다.", "다음으로 가면 그 제목으로 초점을 옮긴다."],
      prompt: "실험 순서 따라가기(Protocol run): 몇 번째, 지금 할 일, 양과 때, 조심할 것, 기다리는 때, 다르게 했어요, 다음, 지난 것. 상태는 default, waiting, time-over, deviated, stopped, done, failed, offline. 정한 것과 한 것을 나란히 쓴다.",
      source: 'mobile/ProtocolRun.tsx',
      Demo: ProtocolRunDemo,
    },
    {
      id: "chemical-label",
      name: "시약 표지",
      english: "Chemical label",
      description: "만지기 전에 갖출 것을 안다.",
      behavior: ["신호어(위험·경고)를 이름 곁에 글로 쓴다.", "위험한 점은 그림만 두지 않고 말로 쓴다.", "갖출 것을 다루는 법보다 먼저 둔다.", "눈이나 살에 닿았을 때 할 일을 접지 않는다.", "안전 자료가 없으면 없다고 쓰고 쓰지 말라고 한다.", "섞어도 된다고 말하지 않는다.", "병에 붙은 표지와 다르면 병의 것을 따르라고 쓴다."],
      specs: [{ value: "신호어", label: "이름 곁에" }, { value: "닿았을 때", label: "접지 않음" }],
      a11y: ["신호어를 이름 다음에 바로 읽는다.", "그림은 뜻을 글로 읽는다."],
      prompt: "시약 표지(Chemical label): 이름, 신호어, 위험한 점, 갖출 것, 닿았을 때, 같이 두면 안 되는 것, 연 날과 쓸 수 있는 날, 안전 자료. 상태는 default, danger, warning, expired, opened-long, no-sheet, unknown, loading, offline, error. 갖출 것을 먼저 쓴다.",
      source: 'mobile/ChemicalLabel.tsx',
      Demo: ChemicalLabelDemo,
    },
    {
      id: "sample-tracker",
      name: "시료 자리",
      english: "Sample tracker",
      description: "잃거나 녹이지 않는다.",
      behavior: ["자리는 \"2번 냉동고, 셋째 칸, B4\"처럼 가는 차례로 쓴다.", "꺼낸 때부터 얼마나 지났는지 쓴다.", "넣을 때는 꺼낸 자리를 먼저 보이고 다르면 묻는다.", "녹은 횟수는 넣을 때 저절로 더한다.", "정한 횟수에 이르면 알리되 버리라고 하지 않는다.", "못 찾은 것은 목록에서 지우지 않는다."],
      specs: [{ value: "자리는", label: "가는 차례로" }, { value: "녹은 횟수", label: "저절로 더함" }],
      a11y: ["줄은 \"S-102, 꺼냄, 하늘 님, 25분째\"로 읽는다.", "넣은 뒤 그 줄로 초점을 지킨다."],
      prompt: "시료 자리(Sample tracker): 번호와 이름, 칸 자리, 꺼낸 사람과 때, 녹은 횟수와 정한 횟수, 꺼내기, 넣기, 찾기. 상태는 default, out, out-long, thaw-limit, not-found, wrong-place, undone, empty, failed, offline. 가는 차례로 자리를 쓴다.",
      source: 'mobile/SampleTracker.tsx',
      Demo: SampleTrackerDemo,
    },
    {
      id: "instrument-booking",
      name: "장비 쓰는 때",
      english: "Instrument booking",
      description: "덥히고 치우는 때까지 넣어 겹치지 않는다.",
      behavior: ["쓰는 때 앞뒤로 준비와 치우는 때를 함께 잡는다.", "겹치면 누구와 몇 분 겹치는지와 가까운 빈 때를 쓴다.", "교육을 받지 않았으면 잡기 전에 알리고 받을 길을 쓴다.", "고장이면 언제까지인지 쓰고 모르면 모른다고 쓴다.", "안 쓰게 되면 바로 내놓을 수 있다.", "누가 오래 썼는지 줄 세우지 않는다."],
      specs: [{ value: "준비와 치우기", label: "함께 잡음" }, { value: "겹치면", label: "빈 때를 권함" }],
      a11y: ["칸은 \"오전 10시부터 11시 30분, 비어 있음\"으로 읽는다.", "겹치면 때로 초점을 옮긴다."],
      prompt: "장비 쓰는 때(Instrument booking): 장비와 상태, 하루의 칸, 준비·쓰기·치우기, 교육을 받았는지, 잡기, 넘기기, 기다리기. 상태는 default, overlap, no-training, broken, checking, booked, released, waiting, failed, offline. 준비와 치우는 때를 함께 잡는다.",
      source: 'mobile/InstrumentBooking.tsx',
      Demo: InstrumentBookingDemo,
    },
    {
      id: "reading-entry",
      name: "측정값 적기",
      english: "Reading entry",
      description: "잘못 적은 것과 튀는 값을 가른다.",
      behavior: ["단위는 칸마다 곁에 쓴다.", "정한 폭 밖의 값도 막지 않고 다시 볼지 묻는다.", "튀는 값은 알리기만 하고 저절로 빼지 않는다.", "뺄 때는 까닭을 쓰고 값은 줄 그어 남긴다.", "평균 곁에 몇 번 잰 것인지 쓴다.", "빈 칸을 0으로 세지 않는다."],
      specs: [{ value: "튀는 값", label: "저절로 빼지 않음" }, { value: "빈 칸", label: "0으로 세지 않음" }],
      a11y: ["칸 이름은 \"3번째 값, 밀리그램\"이다.", "평균이 바뀌면 멈춘 뒤 한 번 읽는다."],
      prompt: "측정값 적기(Reading entry): 무엇을, 단위, 몇 번째 값, 평균과 벌어진 폭, 정한 폭, 튀는 값, 빼기와 까닭, 보내기. 상태는 default, invalid, out-of-range, apart, excluded, sent, failed, offline. 튀는 값도 남긴다.",
      source: 'mobile/ReadingEntry.tsx',
      Demo: ReadingEntryDemo,
    },
    {
      id: "paper-list",
      name: "논문 목록",
      english: "Paper list",
      description: "거둬들인 논문을 모르고 쓰지 않는다.",
      behavior: ["거둬들인 논문은 제목 바로 곁에 쓰고 까닭을 볼 길을 둔다.", "심사 전 글은 심사 전이라고 쓴다.", "인용한 수로 줄 세우지 않는다.", "거둬들인 것의 인용 글을 복사할 때는 거둬들였다는 말이 함께 간다.", "메모는 내 말로 한 줄만 받는다.", "거르기가 걸려 있으면 몇 편이 가려졌는지 쓴다."],
      specs: [{ value: "거둬들임", label: "제목 바로 곁에" }, { value: "복사해도", label: "그 말이 함께" }],
      a11y: ["제목 다음에 상태를 먼저 읽는다.", "복사하면 무엇을 복사했는지 알린다."],
      prompt: "논문 목록(Paper list): 제목, 지은이와 해, 심사 전·거둬들임·바로잡음, 읽음, 한 줄 메모, 인용 글 복사, 거르기. 상태는 default, preprint, retracted, corrected, copied, no-match, empty, loading, offline, error. 거둬들인 것을 제목 곁에 쓴다.",
      source: 'mobile/PaperList.tsx',
      Demo: PaperListDemo,
    },
    {
      id: "study-consent",
      name: "연구 참여 동의",
      english: "Study consent",
      description: "모르고 서명하지 않고, 언제든 그만둔다.",
      behavior: ["일곱 가지를 쉬운 말로 한 장에 하나씩 쓴다.", "위험한 점과 얻는 것을 같은 크기로 쓴다.", "안 할게요를 할게요와 같은 크기로 둔다.", "꼭 있어야 하는 것과 골라도 되는 것을 가르고 미리 고르지 않는다.", "그만두는 길과 그때 내 정보가 어떻게 되는지 쓴다.", "하지 않아도 손해가 없다고 쓴다.", "내용이 바뀌면 다시 묻는다."],
      specs: [{ value: "하지 않기", label: "같은 크기" }, { value: "그만두면", label: "내 정보가 어떻게" }],
      a11y: ["제목마다 건너뛸 수 있다.", "버튼 이름은 \"참여할게요\"처럼 말이 된다."],
      prompt: "연구 참여 동의(Study consent): 왜 하는지, 무엇을 하고 얼마나 걸리는지, 불편하거나 위험한 점, 얻는 것, 내 정보, 다치면, 그만두기, 물어볼 곳, 따로 고르기, 동의. 상태는 default, not-read, partial, invalid, agreed, declined, withdrawn, changed, failed, offline. 그만두는 길을 함께 쓴다.",
      source: 'mobile/StudyConsent.tsx',
      Demo: StudyConsentDemo,
    },
  ],
} satisfies KitGroup;
