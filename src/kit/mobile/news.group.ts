import type { KitGroup } from '../types';
import { Demo as NewsArticleDemo } from './NewsArticle';
import { Demo as HeadlineListDemo } from './HeadlineList';
import { Demo as CorrectionNoticeDemo } from './CorrectionNotice';
import { Demo as LiveUpdatesDemo } from './LiveUpdates';
import { Demo as StorySoFarDemo } from './StorySoFar';
import { Demo as ArticleLimitDemo } from './ArticleLimit';
import { Demo as TopicFollowDemo } from './TopicFollow';
import { Demo as NewsTipDemo } from './NewsTip';

// 뉴스: WSDS 1.31.0 명세 예제.
export default {
  platform: 'mobile',
  group: '뉴스',
  order: 103,
  items: [
    {
      id: "news-article",
      name: "기사 읽기",
      english: "News article",
      description: "사실과 의견, 광고를 가른다.",
      behavior: ["제목 위에 기사, 의견, 광고를 글로 쓴다.", "낸 때와 고친 때를 함께 쓰고 무엇을 고쳤는지 볼 수 있다.", "오래된 글이면 몇 해 전 글인지 본문 앞에 쓴다.", "인공지능이 만든 글이나 그림이 있으면 무엇인지 쓴다.", "본문을 읽는 중에 창을 띄우지 않는다.", "사진에는 누가 언제 찍었는지 쓴다."],
      specs: [{ value: "제목 위에", label: "기사·의견·광고" }, { value: "고친 때", label: "무엇을 고쳤는지" }],
      a11y: ["종류, 제목, 쓴 사람 차례로 읽는다.", "글자를 두 배로 키워도 가로로 밀지 않는다."],
      prompt: "기사 읽기(News article): 종류, 제목, 쓴 사람, 낸 때와 고친 때, 무엇이 바뀌었는지, 인공지능이 도운 것, 본문, 글자 크기, 나누기. 상태는 default, opinion, sponsored, updated, corrected, ai-made, old, saved, loading, offline, error. 무엇을 고쳤는지 쓴다.",
      source: 'mobile/NewsArticle.tsx',
      Demo: NewsArticleDemo,
    },
    {
      id: "headline-list",
      name: "기사 목록",
      english: "Headline list",
      description: "같은 일을 여러 번 읽지 않는다.",
      behavior: ["제목은 줄이지 않고 끝까지 쓴다.", "같은 일을 다룬 것은 하나로 묶고 몇 편인지 쓴다.", "광고는 첫머리에 광고라고 쓴다.", "새 글이 와도 보던 자리를 밀지 않고 위에 알린다.", "지난번에 본 곳에 \"여기까지 봤어요\"를 둔다.", "끝이 있고 끝없이 이어지지 않는다.", "\"충격\"처럼 부추기는 말을 붙이지 않는다."],
      specs: [{ value: "같은 일은", label: "하나로 묶음" }, { value: "보던 자리", label: "밀지 않음" }],
      a11y: ["한 기사는 링크 하나이고 \"읽음\"을 함께 읽는다.", "새 글은 수만 한 번 알린다."],
      prompt: "기사 목록(Headline list): 제목, 언제, 어디서 낸 것, 읽음, 같은 일을 다룬 기사 수, 광고, 여기까지 봄, 줄여 보기. 상태는 default, read, grouped, sponsored, caught-up, muted, new-arrived, empty, loading, offline, error. 같은 일은 묶는다.",
      source: 'mobile/HeadlineList.tsx',
      Demo: HeadlineListDemo,
    },
    {
      id: "correction-notice",
      name: "바로잡습니다",
      english: "Correction notice",
      description: "고친 것을 모르는 사람이 없게 한다.",
      behavior: ["틀렸던 말과 맞는 말을 나란히 쓴다.", "\"일부 내용을 고쳤습니다\"로 끝내지 않는다.", "기사 위에 두고 본문보다 작게 쓰지 않는다.", "거둬들인 기사는 주소를 지우지 않고 까닭을 남긴다.", "상대의 말을 실은 것과 틀려서 고친 것을 가른다.", "바로잡아 달라고 할 길을 같은 곳에 둔다."],
      specs: [{ value: "틀린 것과 맞는 것", label: "나란히" }, { value: "거둔 기사", label: "까닭을 남김" }],
      a11y: ["\"틀린 내용\"과 \"맞는 내용\"을 먼저 읽는다.", "줄 긋기만으로 알리지 않는다."],
      prompt: "바로잡습니다(Correction notice): 무엇이 틀렸는지, 맞는 것, 언제 고쳤는지, 어느 기사, 까닭, 알리는 길, 바로잡아 달라기. 상태는 default, fixed, reply-added, withdrawn, asked, invalid, empty, failed, offline. 틀렸던 말을 그대로 쓴다.",
      source: 'mobile/CorrectionNotice.tsx',
      Demo: CorrectionNoticeDemo,
    },
    {
      id: "live-updates",
      name: "이어지는 소식",
      english: "Live updates",
      description: "확인된 것과 아직 모르는 것을 가른다.",
      behavior: ["맨 위에 지금까지 아는 것을 셋까지 쓴다.", "새 소식은 저절로 끼워 넣지 않고 \"새 소식 2개 보기\"로 연다.", "확인 중인 말은 누가 한 말인지 쓰고 확인되면 그 글을 고친다.", "때는 몇 분 전과 시각을 함께 쓴다.", "틀린 글은 지우지 않고 바로잡았다고 쓴다.", "끝나면 끝났다고 쓰고 정리한 기사로 잇는다."],
      specs: [{ value: "새 소식", label: "눌러야 열림" }, { value: "확인 중", label: "누가 한 말인지" }],
      a11y: ["새 소식은 수만 한 번 알리고 내용은 읽어 주지 않는다.", "열면 가장 새 글로 초점을 옮긴다."],
      prompt: "이어지는 소식(Live updates): 지금까지 한눈에, 새 소식 수, 때와 글, 확인됨·확인 중, 바뀐 글, 멈춰 두기, 끝남. 상태는 default, new-arrived, unconfirmed, corrected, paused, ended, old-first, loading, offline, error. 확인 중인 것을 가른다.",
      source: 'mobile/LiveUpdates.tsx',
      Demo: LiveUpdatesDemo,
    },
    {
      id: "story-so-far",
      name: "지금까지 이야기",
      english: "Story so far",
      description: "중간부터 읽어도 알아듣는다.",
      behavior: ["한 줄로 무슨 일인지 먼저 쓴다.", "있었던 일은 오래된 것부터 날짜와 함께 쓰고 기사로 잇는다.", "아직 모르는 것을 따로 쓴다.", "나오는 사람은 무슨 일을 하는 사람인지 쓴다.", "누가 옳은지 정하지 않는다.", "언제 정리한 것인지 쓰고 오래됐으면 알린다."],
      specs: [{ value: "한 줄로", label: "무슨 일인지" }, { value: "아직 모르는 것", label: "따로" }],
      a11y: ["날짜는 제목으로 건너뛸 수 있다.", "말 풀이는 누르면 그 자리에서 열린다."],
      prompt: "지금까지 이야기(Story so far): 한 줄 정리, 날마다 있었던 일, 아직 모르는 것, 나오는 사람과 말, 정리한 날, 처음부터. 상태는 default, expanded, updated, no-unknown, outdated, loading, offline, error. 모르는 것을 따로 쓴다.",
      source: 'mobile/StorySoFar.tsx',
      Demo: StorySoFarDemo,
    },
    {
      id: "article-limit",
      name: "더 읽으려면",
      english: "Article limit",
      description: "갑자기 막혀 당황하지 않는다.",
      behavior: ["막히기 전에 몇 편 남았는지 쓴다.", "막힐 때는 언제 다시 읽을 수 있는지 쓴다.", "값은 첫 달과 그다음 달을 같은 크기로 쓰고 끊는 길을 함께 쓴다.", "돈 안 내는 길(도서관, 다음 달)도 쓴다.", "재난처럼 꼭 알아야 할 기사는 막지 않는다.", "읽던 곳을 지키고 닫기를 숨기지 않는다."],
      specs: [{ value: "막히기 전에", label: "남은 편 수" }, { value: "첫 달과 다음 달", label: "같은 크기" }],
      a11y: ["열려도 초점을 가두지 않는다.", "제목이 \"이번 달 무료 기사를 다 읽었어요\"처럼 말이 된다."],
      prompt: "더 읽으려면(Article limit): 남은 편 수, 언제 다시 채워지는지, 읽던 곳, 값과 다음에 나갈 돈, 다른 길, 이미 구독 중, 닫기. 상태는 default, last-one, used-up, public-interest, subscribed, signed-out, failed, offline. 언제 다시 되는지 쓴다.",
      source: 'mobile/ArticleLimit.tsx',
      Demo: ArticleLimitDemo,
    },
    {
      id: "topic-follow",
      name: "관심 주제",
      english: "Topic follow",
      description: "힘든 소식을 쉬어 갈 수 있다.",
      behavior: ["보기와 알림을 따로 켠다.", "보기 싫은 것은 며칠만 쉬거나 계속 뺄 수 있다.", "쉬는 주제는 언제 돌아오는지 쓴다.", "왜 이 기사가 보이는지 한 줄로 쓰고 거기서 바로 고친다.", "정치 성향이나 병처럼 민감한 것을 짐작해 넣지 않는다.", "추천을 끄면 시간 차례로 보인다."],
      specs: [{ value: "보기와 알림", label: "따로" }, { value: "힘든 소식", label: "며칠 쉬기" }],
      a11y: ["스위치 이름에 주제와 하는 일을 넣는다.", "바꾸면 결과를 한 번 읽는다."],
      prompt: "관심 주제(Topic follow): 주제와 뜻, 보기·쉬기, 알림 받기, 며칠 쉬기, 왜 이 기사가 보이는지, 추천 끄기, 되돌리기. 상태는 default, following, muted, muted-until, reason-open, off, undone, empty, failed, offline. 며칠만 쉴 수 있게 한다.",
      source: 'mobile/TopicFollow.tsx',
      Demo: TopicFollowDemo,
    },
    {
      id: "news-tip",
      name: "제보하기",
      english: "News tip",
      description: "누가 볼지 알고 보낸다.",
      behavior: ["이름을 밝힐지 먼저 묻고 어느 쪽도 미리 고르지 않는다.", "누가 보고 얼마나 두는지 쓴다.", "숨긴다고 약속할 수 있는 만큼만 쓰고 절대 모른다고 하지 않는다.", "사진 파일에 찍은 곳이 들어 있으면 지울지 묻는다.", "위험한 일이면 112나 119가 먼저라고 쓴다.", "보낸 뒤 번호를 주고 기사가 된다고 약속하지 않는다."],
      specs: [{ value: "이름", label: "밝힐지 먼저 물음" }, { value: "찍은 곳", label: "지울지 물음" }],
      a11y: ["이름 칸은 밝히기를 골랐을 때만 나온다.", "틀린 첫 칸으로 초점을 옮긴다."],
      prompt: "제보하기(News tip): 무슨 일, 언제 어디서, 어떻게 알게 됐는지, 파일, 이름 밝히기, 누가 보는지, 급하면, 번호, 보내기. 상태는 default, invalid, anonymous, file-warning, uploading, sent, failed, offline. 누가 보는지 쓴다.",
      source: 'mobile/NewsTip.tsx',
      Demo: NewsTipDemo,
    },
  ],
} satisfies KitGroup;
