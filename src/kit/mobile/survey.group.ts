import type { KitGroup } from '../types';
import { Demo as FormBuilderDemo } from './FormBuilder';
import { Demo as QuestionBranchDemo } from './QuestionBranch';
import { Demo as MatrixQuestionDemo } from './MatrixQuestion';
import { Demo as RankQuestionDemo } from './RankQuestion';
import { Demo as ScaleQuestionDemo } from './ScaleQuestion';
import { Demo as FormResumeDemo } from './FormResume';
import { Demo as CheckAnswersDemo } from './CheckAnswers';
import { Demo as SurveyResultsDemo } from './SurveyResults';

// 설문·양식: WSDS 1.29.0 명세 예제.
export default {
  platform: 'mobile',
  group: '설문·양식',
  order: 96,
  items: [
    {
      id: "form-builder",
      name: "양식 만들기",
      english: "Form builder",
      description: "받는 사람이 막히지 않는 양식을 만든다.",
      behavior: ["물음마다 왜 묻는지 만드는 사람만 보는 칸을 둔다.", "새 물음은 답하지 않아도 되는 것으로 시작한다.", "위·아래 버튼으로 옮기고 끌기는 덤이다.", "걸리는 때를 어림해 5분이 넘으면 알린다.", "답이 온 뒤에 물음을 지우면 온 답이 어떻게 되는지 먼저 쓴다.", "지운 것은 되돌릴 수 있다."],
      specs: [{ value: "위·아래", label: "끌지 않아도" }, { value: "5분 넘으면", label: "알려 줌" }],
      a11y: ["옮긴 뒤 \"3번째로 옮겼어요\"라고 읽고 초점을 그 물음에 둔다.", "버튼 이름에 물음 번호를 넣는다."],
      prompt: "양식 만들기(Form builder): 양식 이름, 물음마다 종류·글·꼭 답하기, 왜 묻는지, 더하기, 위로, 아래로, 지우기, 미리 보기, 걸리는 분. 상태는 default, editing, empty, invalid, too-long, reordered, removed, undone, preview, published, failed, offline. 왜 묻는지 적는다.",
      source: 'mobile/FormBuilder.tsx',
      Demo: FormBuilderDemo,
    },
    {
      id: "question-branch",
      name: "답에 따라 갈라지기",
      english: "Question branch",
      description: "나와 상관없는 물음을 만나지 않는다.",
      behavior: ["답마다 어디로 가는지 글로 고른다.", "아무도 못 가는 물음과 끝이 없는 길을 저장하기 전에 찾는다.", "앞 물음으로는 돌아가지 못한다.", "따라가 보기에서 답을 눌러 실제 차례를 본다.", "갈라진 뒤에는 \"모두 몇 개\"를 쓰지 않는다."],
      specs: [{ value: "답마다", label: "갈 곳" }, { value: "저장 전", label: "못 가는 물음 찾기" }],
      a11y: ["그림 대신 \"예이면 4번으로\"를 목록으로 준다.", "못 가는 물음은 이름과 까닭을 함께 읽는다."],
      prompt: "답에 따라 갈라지기(Question branch): 물음, 답마다 다음 갈 곳, 아무도 못 가는 물음, 끝, 따라가 보기. 상태는 default, editing, unreachable, backward, testing, saved, failed, offline. 못 가는 물음을 찾는다.",
      source: 'mobile/QuestionBranch.tsx',
      Demo: QuestionBranchDemo,
    },
    {
      id: "matrix-question",
      name: "표로 묻기",
      english: "Matrix question",
      description: "비슷한 물음을 빨리 답한다.",
      behavior: ["보기는 다섯까지, 줄은 일곱까지만 둔다.", "좁은 화면에서는 표 대신 줄마다 묶음으로 바꾼다.", "안 써 본 것을 가운데 답으로 고르지 않게 따로 둔다.", "빠진 줄을 짚어 준다.", "처음부터 골라 두지 않는다."],
      specs: [{ value: "좁으면", label: "줄마다 묶음" }, { value: "안 써 봄", label: "따로 둠" }],
      a11y: ["줄마다 이름이 있는 라디오 묶음이다.", "보기를 점이 아니라 말로 읽는다."],
      prompt: "표로 묻기(Matrix question): 물음, 줄마다 물을 것, 보기 이름, 안 써 봤어요, 남은 수, 다음. 상태는 default, partly-answered, invalid, complete, narrow, sent, failed, offline. 좁으면 줄마다 묶는다.",
      source: 'mobile/MatrixQuestion.tsx',
      Demo: MatrixQuestionDemo,
    },
    {
      id: "rank-question",
      name: "순서로 답하기",
      english: "Rank question",
      description: "무엇이 먼저인지 분명히 답한다.",
      behavior: ["모두가 아니라 바라는 것 셋까지만 고르게 한다.", "누른 차례대로 1, 2, 3이 붙는다.", "옮기는 버튼을 늘 보인다.", "안 고른 것은 싫다는 뜻이 아니라고 쓴다.", "보기의 처음 차례는 사람마다 섞는다."],
      specs: [{ value: "셋까지", label: "바라는 것만" }, { value: "위·아래", label: "늘 보임" }],
      a11y: ["옮긴 뒤 몇째가 됐는지 읽고 초점을 지킨다.", "끌기 없이 다 된다."],
      prompt: "순서로 답하기(Rank question): 물음, 고른 것의 차례, 위로, 아래로, 빼기, 안 고른 것, 몇 개까지. 상태는 default, empty, ranked, moved, limit-reached, removed, invalid, sent, failed, offline. 셋까지만 묻는다.",
      source: 'mobile/RankQuestion.tsx',
      Demo: RankQuestionDemo,
    },
    {
      id: "scale-question",
      name: "숫자로 묻기",
      english: "Scale question",
      description: "느낌을 한 번에 답한다.",
      behavior: ["양 끝이 무슨 뜻인지 글로 쓴다.", "수에 따라 색을 달리하지 않아 답을 이끌지 않는다.", "처음부터 골라 두지 않는다.", "고른 뒤 까닭을 묻되 쓰지 않아도 된다.", "낮은 수를 골라도 다시 묻지 않는다."],
      specs: [{ value: "양 끝", label: "뜻을 씀" }, { value: "색 없음", label: "답을 이끌지 않음" }],
      a11y: ["라디오 묶음이고 0과 10은 뜻을 이름에 넣는다.", "좁으면 두 줄로 나누고 차례를 지킨다."],
      prompt: "숫자로 묻기(Scale question): 물음, 0~10, 양 끝의 말, 고른 수, 까닭 한 줄, 답하지 않기, 보내기. 상태는 default, chosen, changed, skipped, invalid, sent, failed, offline. 양 끝의 뜻을 쓴다.",
      source: 'mobile/ScaleQuestion.tsx',
      Demo: ScaleQuestionDemo,
    },
    {
      id: "form-resume",
      name: "쓰던 답 이어 쓰기",
      english: "Form resume",
      description: "긴 양식을 처음부터 다시 쓰지 않는다.",
      behavior: ["이어 쓰기를 먼저 두고 처음부터는 둘째로 둔다.", "어디에 저장됐는지와 언제 지워지는지 쓴다.", "그사이 양식이 바뀌었으면 바뀐 물음만 다시 답하게 한다.", "함께 쓰는 기기인지 묻고, 그렇다면 남기지 않는다.", "버린 것은 잠깐 되돌릴 수 있다."],
      specs: [{ value: "멈춘 곳", label: "바로 그 물음" }, { value: "지워지는 날", label: "먼저 씀" }],
      a11y: ["어디까지 했는지를 \"12개 가운데 7개 답함\"으로 읽는다.", "이어 쓰면 멈춘 물음의 제목으로 초점을 옮긴다."],
      prompt: "쓰던 답 이어 쓰기(Form resume): 쓰던 때, 어디까지 했는지, 남은 물음과 분, 언제까지 남는지, 이어 쓰기, 처음부터, 다른 기기로. 상태는 default, has-draft, changed-form, expiring, expired, discarded, undone, loading, offline, error. 지워지는 날을 쓴다.",
      source: 'mobile/FormResume.tsx',
      Demo: FormResumeDemo,
    },
    {
      id: "check-answers",
      name: "보내기 전 답 보기",
      english: "Check answers",
      description: "잘못 쓴 채 보내지 않는다.",
      behavior: ["물음을 짧은 이름으로 바꿔 답과 나란히 둔다.", "고치고 나면 처음이 아니라 이 화면으로 돌아온다.", "안 해도 되는 물음은 \"답하지 않음\"이라고 쓴다.", "고친 답 때문에 새 물음이 생기면 그것만 묻는다.", "보낸 뒤 고칠 수 있는지와 받은 번호를 쓴다."],
      specs: [{ value: "고치면", label: "여기로 돌아옴" }, { value: "받은 번호", label: "보낸 뒤" }],
      a11y: ["고치기 버튼 이름에 물음을 넣는다.", "고친 뒤 그 줄로 초점이 돌아온다."],
      prompt: "보내기 전 답 보기(Check answers): 묶음마다 물음과 답, 고치기, 답 안 한 것, 보내면 어떻게 되는지, 보내기, 받은 번호. 상태는 default, optional-missing, required-missing, edited, changed-after, sending, sent, failed, offline. 고치고 바로 돌아온다.",
      source: 'mobile/CheckAnswers.tsx',
      Demo: CheckAnswersDemo,
    },
    {
      id: "survey-results",
      name: "답 모아 보기",
      english: "Survey results",
      description: "적은 답을 모두의 뜻으로 읽지 않는다.",
      behavior: ["퍼센트 곁에 사람 수를 늘 쓴다.", "부탁한 사람 가운데 몇 명이 답했는지 먼저 쓴다.", "답이 적으면 어림이라고 쓴다.", "이름 없이 받은 설문은 다섯 명보다 적은 묶음을 보이지 않는다.", "안 답한 사람을 0점으로 세지 않는다.", "글로 쓴 답은 사람을 알 수 있는 말을 가린다."],
      specs: [{ value: "사람 수", label: "퍼센트 곁에" }, { value: "다섯 명보다 적으면", label: "보이지 않음" }],
      a11y: ["막대마다 \"쉬웠어요 18명, 60%\"로 읽는다.", "표로도 볼 수 있다."],
      prompt: "답 모아 보기(Survey results): 답한 사람과 부탁한 사람, 물음마다 답의 수와 퍼센트, 안 답한 수, 묶음 거르기, 글로 쓴 답, 내려받기. 상태는 default, few-answers, group-hidden, filtered, open-text, closed, empty, loading, failed, offline, error. 사람 수를 함께 쓴다.",
      source: 'mobile/SurveyResults.tsx',
      Demo: SurveyResultsDemo,
    },
  ],
} satisfies KitGroup;
