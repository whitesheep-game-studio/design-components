import type { KitGroup } from '../types';
import { Demo as WordEntryDemo } from './WordEntry';
import { Demo as SayAlongDemo } from './SayAlong';
import { Demo as SentenceBuilderDemo } from './SentenceBuilder';
import { Demo as RolePlayDemo } from './RolePlay';
import { Demo as GrammarNoteDemo } from './GrammarNote';
import { Demo as ListenLinesDemo } from './ListenLines';
import { Demo as CourseMapDemo } from './CourseMap';
import { Demo as PhrasebookDemo } from './Phrasebook';

// 언어 배우기: WSDS 1.19.0 명세 예제.
export default {
  platform: 'mobile',
  group: '언어 배우기',
  order: 65,
  items: [
    {
      id: "word-entry",
      name: "낱말 풀이",
      english: "Word entry",
      description: "낱말을 찾아 뜻과 쓰는 법을 안다.",
      behavior: ["뜻마다 보기 문장을 하나씩 둔다.", "헷갈리는 짝을 한 줄로 가른다.", "누르기 전에는 소리를 내지 않는다.", "없는 낱말이면 기본꼴로 찾게 알린다.", "배우는 말에는 언어를 표시한다."],
      specs: [{ value: "뜻마다 하나", label: "보기 문장" }, { value: "한 줄", label: "헷갈리는 짝" }],
      a11y: ["배우는 말에 lang을 붙여 그 말로 읽게 한다.", "듣기 이름에 낱말을 넣는다.", "담기는 눌림 상태로 알린다."],
      prompt: "낱말 풀이(Word entry): 낱말, 소리와 갈래, 듣기, 담기, 뜻과 보기 문장, 바뀐 꼴, 헷갈리는 짝. 상태는 default, playing, saved, loading, not-found, offline, error. 보기 문장을 함께 둔다.",
      source: 'mobile/WordEntry.tsx',
      Demo: WordEntryDemo,
    },
    {
      id: "say-along",
      name: "따라 말하기",
      english: "Say along",
      description: "소리 내어 말하는 연습을 부담 없이 한다.",
      behavior: ["듣기, 말하기, 견줘 듣기 세 걸음이다.", "점수나 별을 매기지 않고 다음으로 갈지 스스로 정한다.", "목소리를 어디에 두고 언제 지우는지 먼저 쓴다.", "마이크가 없어도 이어 할 수 있다.", "녹음은 10초에 멈춘다."],
      specs: [{ value: "매기지 않음", label: "점수" }, { value: "이 기기에만", label: "목소리" }],
      a11y: ["녹음하는 때를 색과 초, 글로 알린다.", "문장에 lang을 붙인다.", "다음 문장이면 제목으로 초점을 옮긴다."],
      prompt: "따라 말하기(Say along): 몇 번째, 문장과 뜻과 도움말, 본보기 듣기, 말하기, 내 목소리 듣기, 비슷해요, 나중에 다시. 상태는 ready, playing, recording, recorded, mic-denied, finished. 다시 할 문장을 모아 준다.",
      source: 'mobile/SayAlong.tsx',
      Demo: SayAlongDemo,
    },
    {
      id: "sentence-builder",
      name: "문장 만들기",
      english: "Sentence builder",
      description: "말의 차례를 손으로 익힌다.",
      behavior: ["눌러서 놓고 다시 눌러 뺀다.", "틀리면 몇 번째 낱말부터 다른지 알린다.", "맞는 차례가 여럿이면 다 받는다.", "안 쓰는 낱말도 있다고 미리 쓴다.", "맞으면 까닭을 한 줄로 쓴다."],
      specs: [{ value: "눌러서", label: "놓는 법" }, { value: "어디부터인지", label: "틀리면" }],
      a11y: ["놓는 자리는 지금 문장을 읽는다.", "낱말에 lang을 붙인다.", "틀린 곳은 색, 밑줄, 글로 함께 알린다."],
      prompt: "문장 만들기(Sentence builder): 뜻, 놓는 자리, 낱말, 맞는지 보기, 맞는 문장 보기, 다음 문장. 상태는 empty, building, wrong-order, correct, revealed, loading, error. 다른 맞는 차례도 받는다.",
      source: 'mobile/SentenceBuilder.tsx',
      Demo: SentenceBuilderDemo,
    },
    {
      id: "role-play",
      name: "상황 대화 연습",
      english: "Role play",
      description: "실제로 쓸 말을 상황 속에서 연습한다.",
      behavior: ["상황과 내가 누구인지 먼저 쓴다.", "맞고 틀림보다 뜻이 통하는지, 더 자연스러운 말은 무엇인지 알린다.", "뜻은 처음에 가려 둔다.", "끝나면 다시 읽을 말을 알린다.", "AI가 답하면 AI라고 쓴다."],
      specs: [{ value: "통하는지", label: "알리는 것" }, { value: "가려 둠", label: "뜻" }],
      a11y: ["말마다 누가 했는지 읽는다.", "새 말로 초점을 옮긴다.", "배우는 말에 lang을 붙인다."],
      prompt: "상황 대화 연습(Role play): 상황과 내 역할, 상대 말과 내 말, 알림, 뜻 보기, 뭐라고 할까요, 마친 뒤 돌아보기. 상태는 choosing, answered, meaning-shown, finished, loading, error. 더 좋은 말을 함께 준다.",
      source: 'mobile/RolePlay.tsx',
      Demo: RolePlayDemo,
    },
    {
      id: "grammar-note",
      name: "문법 한 가지",
      english: "Grammar note",
      description: "헷갈리는 규칙 하나를 바로 알고 풀어 본다.",
      behavior: ["한 번에 규칙 하나만 다룬다.", "설명은 한 줄이다.", "틀린 문장은 가운데 줄과 그림, 글로 함께 알린다.", "바로 하나 풀어 보게 하고 틀리면 볼 곳을 알린다.", "어려운 문법 말을 쓰지 않는다."],
      specs: [{ value: "하나", label: "한 번에 다루는 규칙" }, { value: "바로 풀기", label: "익히는 법" }],
      a11y: ["틀린 문장 앞에 \"이렇게 쓰지 않아요\"를 읽는다.", "배우는 말에 lang을 붙인다.", "답은 눌림 상태로 알린다."],
      prompt: "문법 한 가지(Grammar note): 규칙 이름, 한 줄 설명, 맞는 문장과 틀린 문장, 까닭, 풀어 보기. 상태는 default, wrong, correct, loading, error. 틀린 까닭을 쓴다.",
      source: 'mobile/GrammarNote.tsx',
      Demo: GrammarNoteDemo,
    },
    {
      id: "listen-lines",
      name: "문장마다 듣기",
      english: "Line-by-line listening",
      description: "못 알아들은 문장만 골라 다시 듣는다.",
      behavior: ["글은 가린 채로 시작한다.", "문장마다 다시 듣고 글과 뜻을 따로 연다.", "빠르기는 느리게, 보통, 빠르게 셋이다.", "저절로 틀지 않는다.", "끝나면 못 알아들은 줄만 열라고 한다."],
      specs: [{ value: "가린 채", label: "시작" }, { value: "셋", label: "빠르기" }],
      a11y: ["버튼 이름에 몇 번째인지 넣는다.", "지금 줄은 바탕과 글로 알린다.", "글을 볼 수 있는 길을 늘 둔다."],
      prompt: "문장마다 듣기(Line-by-line listening): 이어 듣기, 빠르기, 문장마다 다시 듣기·글 보기·뜻 보기, 지금 듣는 줄. 상태는 idle, playing, single-line, text-shown, meaning-shown, finished, loading, offline, error. 글을 볼 길을 늘 둔다.",
      source: 'mobile/ListenLines.tsx',
      Demo: ListenLinesDemo,
    },
    {
      id: "course-map",
      name: "배움길",
      english: "Course map",
      description: "어디까지 왔고 다음에 무엇을 할지 안다.",
      behavior: ["점수 대신 할 수 있게 된 일을 쓴다.", "앞의 것을 잠그지 않는다.", "아는 것은 묻고 건너뛰게 하며 되돌릴 수 있다.", "쉰 날을 세거나 이어 온 날이 끊겼다고 하지 않는다."],
      specs: [{ value: "할 수 있는 일", label: "묶음 설명" }, { value: "잠그지 않음", label: "먼저 보기" }],
      a11y: ["차례 있는 목록이고 지금 것에 aria-current를 붙인다.", "버튼 이름에 묶음을 넣는다.", "건너뛴 뒤 제목으로 옮긴다."],
      prompt: "배움길(Course map): 이어서 할 것, 남은 걸음, 묶음마다 할 수 있는 일, 다시 보기, 먼저 보기, 아는 내용이에요, 되돌리기. 상태는 default, asking-skip, skipped, undone, finished, loading, offline, error. 할 수 있는 일로 쓴다.",
      source: 'mobile/CourseMap.tsx',
      Demo: CourseMapDemo,
    },
    {
      id: "phrasebook",
      name: "여행 회화장",
      english: "Phrasebook",
      description: "말이 막힐 때 화면으로 뜻을 전한다.",
      behavior: ["쓰는 곳으로 나눈다.", "빈칸은 골라서 바꾼다.", "상대에게 보일 때는 그 말만 아주 크게 쓴다.", "인터넷이 없어도 쓰게 미리 받아 둔다.", "알레르기처럼 몸에 관한 말은 미리 확인하라고 쓴다."],
      specs: [{ value: "아주 크게", label: "보여 줄 때" }, { value: "미리 받음", label: "인터넷 없이" }],
      a11y: ["배우는 말에 lang을 붙인다.", "크게 보기에서 닫으면 눌렀던 버튼으로 돌아온다.", "듣기 이름에 문장을 넣는다."],
      prompt: "여행 회화장(Phrasebook): 어디에서 쓰는지, 문장과 뜻, 바꿔 넣기, 듣기, 크게 보여 주기, 자주 쓰는 말. 상태는 default, slot-changed, playing, showing, starred, loading, offline, error. 상대가 읽을 크기로 띄운다.",
      source: 'mobile/Phrasebook.tsx',
      Demo: PhrasebookDemo,
    },
  ],
} satisfies KitGroup;
