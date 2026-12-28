import type { KitGroup } from '../types';
import { Demo as SiteDiaryDemo } from './SiteDiary';
import { Demo as DrawingViewerDemo } from './DrawingViewer';
import { Demo as PunchListDemo } from './PunchList';
import { Demo as ConcretePourDemo } from './ConcretePour';
import { Demo as ToolboxTalkDemo } from './ToolboxTalk';
import { Demo as SiteEntryDemo } from './SiteEntry';
import { Demo as LiftPlanDemo } from './LiftPlan';
import { Demo as ProgressPhotoDemo } from './ProgressPhoto';

// 건설 현장: WSDS 1.32.0 명세 예제.
export default {
  platform: 'mobile',
  group: '건설 현장',
  order: 104,
  items: [
    {
      id: "site-diary",
      name: "작업 일보",
      english: "Site diary",
      description: "나중에 물었을 때 그날을 그대로 안다.",
      behavior: ["어제 것에서 사람과 장비를 불러오되 오늘 맞는지 하나씩 누르게 한다.", "날씨는 저절로 넣고 고칠 수 있다.", "멈춘 때는 몇 시부터 몇 시까지와 까닭을 쓴다.", "보낸 뒤에는 지우지 않고 덧붙인다.", "뒤늦게 쓰면 쓴 때를 함께 남긴다."],
      specs: [{ value: "어제 것에서", label: "하나씩 확인" }, { value: "보낸 뒤", label: "덧붙이기만" }],
      a11y: ["사람 수 버튼 이름에 하는 일과 수를 넣는다.", "빠진 첫 칸으로 초점을 옮긴다."],
      prompt: "작업 일보(Site diary): 날짜와 날씨, 온 사람 수, 한 일과 자리, 쓴 장비와 들어온 자재, 멈춘 때와 까닭, 내일 할 일, 보내기. 상태는 default, prefilled, stopped, invalid, late, sending, sent, added-later, failed, offline. 멈춘 까닭을 쓴다.",
      source: 'mobile/SiteDiary.tsx',
      Demo: SiteDiaryDemo,
    },
    {
      id: "drawing-viewer",
      name: "도면 보기",
      english: "Drawing viewer",
      description: "옛 도면으로 짓지 않는다.",
      behavior: ["판 번호와 날짜를 도면보다 먼저 쓴다.", "옛 판이면 도면을 흐리게 하고 새 판을 여는 버튼을 준다.", "바뀐 곳은 구름 테두리와 번호, 글 목록으로 함께 보인다.", "치수가 없는 곳은 화면으로 재지 않고 물어보게 한다.", "신호가 없으면 받아 둔 때를 쓴다."],
      specs: [{ value: "판과 날짜", label: "먼저" }, { value: "바뀐 곳", label: "번호와 글로" }],
      a11y: ["크기 조절은 버튼과 키보드로도 된다.", "바뀐 곳은 목록에서 하나씩 그 자리로 간다."],
      prompt: "도면 보기(Drawing viewer): 도면 번호와 이름, 몇 번째 판과 날짜, 새 판 알림, 바뀐 곳, 크게 보기, 자리 표시와 물음, 받아 두기. 상태는 default, outdated, zoomed, changes-on, pin-open, asking, asked, saved-copy, loading, offline, error. 몇 번째 판인지 크게 쓴다.",
      source: 'mobile/DrawingViewer.tsx',
      Demo: DrawingViewerDemo,
    },
    {
      id: "punch-list",
      name: "고칠 곳 목록",
      english: "Punch list",
      description: "빠뜨린 채 넘기지 않는다.",
      behavior: ["고쳤어요와 확인했어요를 가른다.", "고친 사람과 확인하는 사람은 다르다.", "자리는 \"2층 욕실, 문 왼쪽 벽\"처럼 찾아갈 수 있게 쓴다.", "다시 고칠 때는 까닭을 쓴다.", "확인을 기다리는 것과 늦은 것을 위에 둔다."],
      specs: [{ value: "고침과 확인", label: "따로" }, { value: "자리는", label: "찾아갈 수 있게" }],
      a11y: ["상태는 글로 읽고 버튼 이름에 자리를 넣는다.", "확인하면 다음 것으로 초점을 옮긴다."],
      prompt: "고칠 곳 목록(Punch list): 남은 수, 자리와 무엇, 사진, 맡은 곳과 날, 고쳤어요, 확인했어요, 다시 고치기와 까닭. 상태는 default, late, fixed-waiting, checked, reopened, adding, invalid, all-done, empty, failed, offline. 확인한 사람이 닫는다.",
      source: 'mobile/PunchList.tsx',
      Demo: PunchListDemo,
    },
    {
      id: "concrete-pour",
      name: "레미콘 받기",
      english: "Concrete delivery",
      description: "늦거나 다른 것을 붓지 않는다.",
      behavior: ["시킨 것과 온 것을 나란히 쓰고 다르면 다른 것만 표시한다.", "비빈 때부터 지난 시간과 정한 끝 시각을 함께 쓴다.", "정한 때는 앱이 넘기고 어디서 정했는지 쓴다.", "넘으면 저절로 받지 않고 책임자에게 묻게 한다.", "돌려보낼 때는 까닭을 남긴다.", "물을 더 넣는 칸을 두지 않는다."],
      specs: [{ value: "시킨 것과 온 것", label: "나란히" }, { value: "정한 때", label: "앱이 넘김" }],
      a11y: ["남은 때는 5분마다만 알린다.", "다른 것은 \"슬럼프, 시킨 것 150, 온 것 180, 다름\"으로 읽는다."],
      prompt: "레미콘 받기(Concrete delivery): 차 번호와 몇 번째, 시킨 것과 온 것, 비빈 때와 지난 시간, 남은 때, 재 본 값, 받기, 돌려보내기. 상태는 default, close-to-limit, over-limit, wrong-mix, test-failed, accepted, sent-back, waiting-next, failed, offline. 끝 시각을 쓴다.",
      source: 'mobile/ConcretePour.tsx',
      Demo: ConcretePourDemo,
    },
    {
      id: "toolbox-talk",
      name: "일하기 전 이야기",
      english: "Toolbox talk",
      description: "모르는 채 일을 시작하지 않는다.",
      behavior: ["위험은 셋까지만 고르고 막는 법과 짝을 짓는다.", "읽어 주고 끝내지 않고 한 사람에게 다시 말해 보게 한다.", "몸이 안 좋으면 까닭을 묻지 않고 다른 일을 맡길 수 있게 한다.", "함께하지 못한 사람은 따로 남긴다.", "말마다 쉬운 말과 다른 나라 말을 함께 연다."],
      specs: [{ value: "위험은", label: "셋까지" }, { value: "막는 법과", label: "짝" }],
      a11y: ["위험과 막는 법을 짝으로 읽는다.", "이름 확인은 체크로 하고 서명 그림을 시키지 않는다."],
      prompt: "일하기 전 이야기(Toolbox talk): 오늘 할 일, 위험한 것과 막는 법, 몸이 안 좋은 사람, 물어본 것, 함께한 사람, 우리말이 어려운 사람, 마치기. 상태는 default, risk-changed, someone-unwell, question-open, joined, finishing, finished, invalid, offline. 막는 법을 짝으로 쓴다.",
      source: 'mobile/ToolboxTalk.tsx',
      Demo: ToolboxTalkDemo,
    },
    {
      id: "site-entry",
      name: "현장 들어가기",
      english: "Site entry",
      description: "준비 없이 들어가지 않고 안에 누가 있는지 안다.",
      behavior: ["안 되면 까닭과 풀 길을 먼저 쓴다.", "여러 사람 앞에서 까닭이 크게 보이지 않게 문 쪽 화면에는 \"안내소로 와 주세요\"만 쓴다.", "건강 정보는 되고 안 되고만 보인다.", "저녁에 안 나간 사람을 찾는다.", "얼굴 대신 카드나 번호로도 들어간다."],
      specs: [{ value: "안 되면", label: "풀 길 먼저" }, { value: "건강 정보", label: "보이지 않음" }],
      a11y: ["결과는 소리만으로 알리지 않는다.", "다음 사람이 오면 앞사람의 화면을 지운다."],
      prompt: "현장 들어가기(Site entry): 이름과 회사, 들어갈 수 있음·없음, 빠진 것과 푸는 길, 보호구, 들어온 때, 안에 있는 사람 수, 나가기. 상태는 default, missing, expired-soon, entered, left, not-left, full, emergency-count, failed, offline. 푸는 길을 쓴다.",
      source: 'mobile/SiteEntry.tsx',
      Demo: SiteEntryDemo,
    },
    {
      id: "lift-plan",
      name: "크레인으로 들기",
      english: "Lift plan",
      description: "무리하게 들지 않는다.",
      behavior: ["무게에는 줄과 고리의 무게도 더해 쓴다.", "들 수 있는 무게는 거리와 함께 쓰고 앱이 장비 표에서 넘긴다.", "넘으면 시작 버튼을 두지 않는다.", "멈춤은 누구나 언제든 누르고 까닭은 나중에 쓴다.", "다 맞아도 안전하다고 쓰지 않고 \"확인할 것을 다 봤어요\"라고 쓴다."],
      specs: [{ value: "줄과 고리", label: "무게에 더함" }, { value: "멈춤은", label: "누구나" }],
      a11y: ["비율은 숫자와 글로 함께 쓴다.", "멈춤 버튼은 가장 크고 늘 같은 자리에 있다."],
      prompt: "크레인으로 들기(Lift plan): 들 것과 무게, 거리마다 들 수 있는 무게, 바람, 신호하는 사람, 사람 없는 자리, 다 봤어요, 멈춤. 상태는 default, near-limit, over-limit, windy, missing-check, ready, lifting, stopped, done, offline. 줄 무게를 더한다.",
      source: 'mobile/LiftPlan.tsx',
      Demo: LiftPlanDemo,
    },
    {
      id: "progress-photo",
      name: "같은 자리 사진",
      english: "Progress photo",
      description: "벽 속에 무엇이 있는지 나중에도 안다.",
      behavior: ["지난 사진을 흐리게 겹쳐 같은 자리에 서게 한다.", "두 날짜는 나란히 두고 끌어서만 보게 하지 않는다.", "벽이나 바닥을 덮기 전 사진은 따로 표시하고 빠지면 덮기 전에 알린다.", "찍힌 사람 얼굴은 올리기 전에 가린다.", "찍은 날은 고치지 못한다."],
      specs: [{ value: "지난 사진", label: "흐리게 겹침" }, { value: "덮기 전", label: "따로 표시" }],
      a11y: ["사진에는 자리, 방향, 날짜를 글로 붙인다.", "견주는 막대는 키보드로도 움직인다."],
      prompt: "같은 자리 사진(Progress photo): 자리와 방향, 지난 사진 겹치기, 찍기, 두 날짜 나란히, 덮기 전 표시, 사람 얼굴 가리기, 빠진 자리. 상태는 default, overlay-on, taken, compare, before-cover, missing-spot, face-found, uploading, failed, offline. 덮기 전에 찍는다.",
      source: 'mobile/ProgressPhoto.tsx',
      Demo: ProgressPhotoDemo,
    },
  ],
} satisfies KitGroup;
