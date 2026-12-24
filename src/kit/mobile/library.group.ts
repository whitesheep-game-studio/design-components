import type { KitGroup } from '../types';
import { Demo as BookAvailabilityDemo } from './BookAvailability';
import { Demo as LoanListDemo } from './LoanList';
import { Demo as HoldListDemo } from './HoldList';
import { Demo as ReadingLogDemo } from './ReadingLog';
import { Demo as BookShelfDemo } from './BookShelf';
import { Demo as HighlightNotesDemo } from './HighlightNotes';
import { Demo as ReaderSettingsDemo } from './ReaderSettings';
import { Demo as ReadingClubDemo } from './ReadingClub';

// 도서관·독서: WSDS 1.18.0 명세 예제.
export default {
  platform: 'mobile',
  group: '도서관·독서',
  order: 59,
  items: [
    {
      id: "book-availability",
      name: "도서관마다 책 찾기",
      english: "Book availability",
      description: "지금 빌릴 수 있는 곳과 책이 꽂힌 자리를 안다.",
      behavior: ["지금 빌릴 수 있는 곳을 먼저 쓴다.", "책이 꽂힌 자리를 함께 쓴다.", "빌려 갔으면 돌아오는 날과 앞에 기다리는 사람을 쓴다.", "쉬는 날인지 쓴다.", "한 책은 한 곳에만 예약하고 거둘 수 있다."],
      specs: [{ value: "책 자리", label: "함께 쓰는 것" }, { value: "한 곳", label: "예약" }],
      a11y: ["도서관마다 제목이 있다.", "버튼 이름에 도서관을 넣는다.", "있는지는 색과 그림, 글로 함께 쓴다."],
      prompt: "도서관마다 책 찾기(Book availability): 책 이름, 몇 곳에 있는지, 도서관과 거리, 책 자리, 돌아오는 날, 예약. 상태는 available, all-out, held, loading, offline, error. 책 자리까지 쓴다.",
      source: 'mobile/BookAvailability.tsx',
      Demo: BookAvailabilityDemo,
    },
    {
      id: "loan-list",
      name: "빌린 책",
      english: "Loan list",
      description: "빌린 책을 늦지 않게 돌려준다.",
      behavior: ["돌려줄 날이 가까운 것부터 쓴다.", "남은 날을 글로 쓴다.", "늘릴 수 없으면 버튼 대신 까닭을 쓴다.", "늘리면 새 날짜를 바로 말한다.", "늦었으면 문을 닫은 뒤 돌려주는 길을 알린다."],
      specs: [{ value: "가까운 날부터", label: "차례" }, { value: "까닭", label: "늘릴 수 없으면" }],
      a11y: ["버튼 이름에 책 이름과 늘어나는 날을 넣는다.", "늦음은 색과 글로 함께 쓴다."],
      prompt: "빌린 책(Loan list): 빌린 수, 늦은 책, 책마다 돌려줄 날과 남은 날, 늘리기, 늘릴 수 없는 까닭. 상태는 due-soon, overdue, renewed, not-renewable, loading, empty, offline, error. 까닭을 쓴다.",
      source: 'mobile/LoanList.tsx',
      Demo: LoanListDemo,
    },
    {
      id: "hold-list",
      name: "예약한 책",
      english: "Hold list",
      description: "예약한 책이 왔는지, 언제까지 찾을지 안다.",
      behavior: ["찾아갈 책을 맨 위에 둔다.", "어디로 언제까지 갈지 쓴다.", "기다리는 때는 폭으로 어림한다.", "거두기 전에 다시 서면 맨 뒤라고 쓴다.", "지나면 다음 사람에게 간다고 미리 쓴다."],
      specs: [{ value: "맨 위", label: "찾아갈 책" }, { value: "폭으로", label: "기다릴 때" }],
      a11y: ["거두기를 물으면 그대로 두기로 초점을 옮긴다.", "거둔 뒤 제목으로 초점을 옮긴다.", "버튼 이름에 책 이름을 넣는다."],
      prompt: "예약한 책(Hold list): 찾아갈 책, 책이 있는 자리와 마지막 날, 앞에 기다리는 사람, 거두기 확인. 상태는 ready, waiting, confirming-cancel, cancelled, loading, empty, offline, error. 마지막 날을 쓴다.",
      source: 'mobile/HoldList.tsx',
      Demo: HoldListDemo,
    },
    {
      id: "reading-log",
      name: "읽은 쪽 적기",
      english: "Reading log",
      description: "마지막 쪽 하나로 읽은 만큼을 남긴다.",
      behavior: ["마지막으로 읽은 쪽 하나만 묻는다.", "숫자와 막대 둘 다로 바꾼다.", "앞으로 되돌아가도 나무라지 않고 고쳤다고 쓴다.", "쉰 날을 세지 않는다.", "다 읽으면 느낀 점을 쓰게 권하되 꼭 쓰게 하지 않는다."],
      specs: [{ value: "쪽 하나", label: "묻는 것" }, { value: "세지 않음", label: "쉰 날" }],
      a11y: ["막대에 이름과 쪽을 읽는 값이 있다.", "다 읽으면 제목으로 초점을 옮긴다."],
      prompt: "읽은 쪽 적기(Reading log): 책 이름, 읽은 쪽, 막대와 남은 쪽, 쪽 적기, 끝까지 읽었어요, 되돌리기. 상태는 reading, changed, finished, waiting-to-send, loading, offline, error. 쪽 하나만 묻는다.",
      source: 'mobile/ReadingLog.tsx',
      Demo: ReadingLogDemo,
    },
    {
      id: "book-shelf",
      name: "내 책장",
      english: "Book shelf",
      description: "책을 읽는 때에 따라 네 칸으로 나눈다.",
      behavior: ["읽는 중, 읽고 싶어요, 다 읽었어요, 그만 읽기로 나눈다.", "그만 읽은 책도 자리를 준다.", "옮기면 어디로 갔는지 말한다.", "되돌릴 수 있다.", "칸마다 몇 권인지 쓴다."],
      specs: [{ value: "네 칸", label: "나누는 법" }, { value: "자리가 있음", label: "그만 읽은 책" }],
      a11y: ["칸은 눌림 상태가 있는 버튼이다.", "옮기기는 책 이름이 든 고르기 칸이다.", "옮긴 뒤 제목으로 초점을 옮긴다."],
      prompt: "내 책장(Book shelf): 칸 고르기와 권수, 책과 지은이, 읽은 자리, 옮기기, 되돌리기. 상태는 default, moved, empty-shelf, undone, loading, empty, error. 그만 읽기 칸을 둔다.",
      source: 'mobile/BookShelf.tsx',
      Demo: BookShelfDemo,
    },
    {
      id: "highlight-notes",
      name: "밑줄과 메모",
      english: "Highlight notes",
      description: "마음에 남은 문장을 표시하고 나중에 다시 본다.",
      behavior: ["문장을 누르면 밑줄과 메모를 한 자리에서 한다.", "밑줄은 바탕색과 선으로 함께 보인다.", "메모는 안 써도 된다.", "복사하면 책 이름과 쪽을 함께 붙인다.", "지운 것은 되돌릴 수 있다."],
      specs: [{ value: "바탕과 선", label: "밑줄" }, { value: "책 이름과 쪽", label: "복사할 때" }],
      a11y: ["문장은 눌림 상태가 있는 버튼이다.", "열면 메모 칸으로, 닫으면 문장으로 초점을 옮긴다.", "복사하지 못하면 그렇게 알린다."],
      prompt: "밑줄과 메모(Highlight notes): 글, 문장 고르기, 밑줄 긋기, 메모, 그은 것 목록, 책 이름과 함께 복사, 되돌리기. 상태는 default, selected, marked, with-note, removed, copied, loading, offline, error. 출처를 함께 복사한다.",
      source: 'mobile/HighlightNotes.tsx',
      Demo: HighlightNotesDemo,
    },
    {
      id: "reader-settings",
      name: "글자 보기 설정",
      english: "Reader settings",
      description: "글자 크기와 줄 사이, 종이를 눈에 맞춘다.",
      behavior: ["바꾸는 대로 진짜 문장에서 보인다.", "줄 사이는 1.5배보다 좁게 하지 않는다.", "글은 왼쪽에 맞추고 양쪽을 맞추지 않는다.", "종이는 앱과 같게, 밝게, 어둡게 셋이다.", "처음대로 돌릴 수 있다."],
      specs: [{ value: "진짜 문장", label: "미리 보기" }, { value: "1.5배", label: "가장 좁은 줄 사이" }],
      a11y: ["막대마다 이름과 값이 있다.", "글자를 키워도 옆으로 밀어 읽지 않는다.", "종이 색에서도 글자 대비를 지킨다."],
      prompt: "글자 보기 설정(Reader settings): 미리 보기, 글자 크기, 줄 사이, 종이, 굵게, 처음대로. 상태는 default, changed, save-failed, loading. 바로 보여 준다.",
      source: 'mobile/ReaderSettings.tsx',
      Demo: ReaderSettingsDemo,
    },
    {
      id: "reading-club",
      name: "함께 읽기",
      english: "Reading club",
      description: "앞 내용을 미리 알지 않고 책 이야기를 나눈다.",
      behavior: ["내가 읽은 곳보다 뒤의 이야기는 가린다.", "가린 것에도 누가 몇 쪽 이야기인지 쓴다.", "보고 싶으면 하나씩 연다.", "내 글에는 읽은 쪽이 저절로 붙는다.", "쪽 차례로 늘어놓는다."],
      specs: [{ value: "하나씩", label: "가린 것 열기" }, { value: "읽은 쪽", label: "글에 붙음" }],
      a11y: ["가린 글은 읽히지 않고 가렸다고 읽힌다.", "열면 그 글로 초점을 옮긴다.", "버튼 이름에 누구와 쪽을 넣는다."],
      prompt: "함께 읽기(Reading club): 내가 읽은 쪽, 쪽마다 이야기, 가린 이야기, 그래도 보기, 글 쓰기. 상태는 default, hidden-ahead, revealed, posted, loading, empty, offline, error. 쪽을 붙여 가린다.",
      source: 'mobile/ReadingClub.tsx',
      Demo: ReadingClubDemo,
    },
  ],
} satisfies KitGroup;
