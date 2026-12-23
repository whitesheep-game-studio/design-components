import type { KitGroup } from '../types';
import { Demo as BabyLogDemo } from './BabyLog';
import { Demo as GrowthChartDemo } from './GrowthChart';
import { Demo as MilestoneListDemo } from './MilestoneList';
import { Demo as PickupPlanDemo } from './PickupPlan';
import { Demo as ChoreBoardDemo } from './ChoreBoard';
import { Demo as AllowanceJarDemo } from './AllowanceJar';
import { Demo as ScreenTimeDemo } from './ScreenTime';
import { Demo as SchoolNoticeDemo } from './SchoolNotice';

// WSDS 1.13.0 명세 예제.
export default {
  platform: 'mobile',
  group: '육아·가족',
  order: 47,
  items: [
    {
      id: "baby-log",
      name: "아기 기록",
      english: "Baby log",
      description: "마지막으로 언제 먹고 잤는지 알고 한 번에 적는다.",
      behavior: ["버튼은 한 번 누르면 지금 때로 적힌다.", "때와 양은 뒤에서 고친다.", "잠과 먹기는 시작과 끝을 재고 화면을 꺼도 이어진다.", "두 사람이 비슷한 때 같은 것을 적으면 하나인지 묻는다.", "얼마나 먹여야 하는지 말하지 않는다."],
      specs: [{ value: "한 번", label: "누르면 적힘" }, { value: "되돌리기", label: "바로" }],
      a11y: ["버튼 이름은 \"먹기 적기, 마지막은 2시간 10분 전\"이다.", "적으면 알리고 되돌리기로 갈 수 있다.", "재는 시간은 물을 때만 읽는다."],
      prompt: "아기 기록(Baby log): 마지막 때(먹기·잠·기저귀)와 지난 시간, 큰 버튼 셋, 재는 중 표시, 양 고치기, 오늘 목록, 누가 적었는지, 되돌리기. 상태는 default, running, just-added, editing, shared, empty, offline. 지난 시간을 버튼에 쓴다.",
      source: 'mobile/BabyLog.tsx',
      Demo: BabyLogDemo,
    },
    {
      id: "growth-chart",
      name: "성장 곡선",
      english: "Growth chart",
      description: "또래와 견주기보다 아이가 꾸준히 자라는지 본다.",
      behavior: ["\"100명 가운데 작은 쪽부터 42번째쯤\"처럼 말로 쓴다.", "순위나 점수처럼 보이지 않게 하고 칭찬이나 걱정을 붙이지 않는다.", "한 번 잰 값보다 이어진 선을 보인다.", "띠를 벗어나면 다음 진료 때 물어보라고만 쓴다.", "갑자기 줄거나 크게 뛴 값은 다시 확인을 묻는다."],
      specs: [{ value: "띠와 선", label: "순위 대신" }, { value: "해", label: "견주는 표" }],
      a11y: ["그림에는 한 줄 요약이 있고 모든 값을 표로도 볼 수 있다.", "점은 화살표로 옮기며 \"18달, 81.2cm\"로 읽는다.", "띠와 선은 색이 아니어도 구분된다."],
      prompt: "성장 곡선(Growth chart): 아이와 나이, 키·몸무게 고르기, 또래 범위 띠, 잰 점과 선, 고른 때의 값, 견주는 표의 이름과 해, 더하기, 표로 보기. 상태는 default, selected, one-point, outside-band, wrong-entry, empty, loading, error. 견주는 표의 이름과 해를 쓴다.",
      source: 'mobile/GrowthChart.tsx',
      Demo: GrowthChartDemo,
    },
    {
      id: "milestone-list",
      name: "아이가 하게 된 일",
      english: "Milestone list",
      description: "이맘때 많이 하는 일을 보고 본 것을 적는다.",
      behavior: ["\"아직이에요\"를 잘못처럼 보이지 않게 같은 크기와 색으로 둔다.", "몇 달에 꼭 해야 한다고 쓰지 않고 \"많은 아이가 이맘때\"라고 쓴다.", "점수나 퍼센트를 매기지 않는다.", "여럿이 아직이면 진료 때 물어볼 것으로 모으게 돕는다.", "일찍 태어난 아이는 나이를 고쳐 볼 수 있다."],
      specs: [{ value: "같은 모양", label: "아직이에요" }, { value: "점수 없음", label: "다 한 비율" }],
      a11y: ["항목마다 라디오 묶음이고 이름은 항목이다.", "답을 하면 다음 항목으로 저절로 넘기지 않는다.", "답하지 않은 수를 알린다."],
      prompt: "아이가 하게 된 일(Milestone list): 나이 고르기, 무리(몸·말·손·어울리기), 할 일과 그림, 해요·가끔 해요·아직이에요, 처음 본 날, 사진, 물어볼 것 모으기. 상태는 not-answered, yes, sometimes, not-yet, noted, empty, loading. \"아직\"을 다른 답과 같게 보인다.",
      source: 'mobile/MilestoneList.tsx',
      Demo: MilestoneListDemo,
    },
    {
      id: "pickup-plan",
      name: "데리러 가기",
      english: "Pickup plan",
      description: "오늘 누가 언제 어디로 가는지 모두가 같게 안다.",
      behavior: ["정해진 사람이 없는 날을 가장 먼저 보인다.", "바꿔 달라고 한 것은 상대가 받기 전까지 바뀐 것이 아니고, 그때까지 원래 사람이 맡는다고 쓴다.", "미리 적어 둔 사람만 고를 수 있다.", "데리고 온 것은 누가 언제 눌렀는지 모두에게 알린다.", "사람의 자리를 늘 따라다니지 않는다."],
      specs: [{ value: "먼저", label: "갈 사람 없는 날" }, { value: "받기 전까지", label: "바뀌지 않음" }],
      a11y: ["날마다 제목이 있고 \"수요일, 오후 4시, 아직 정한 사람이 없음\"으로 읽는다.", "바뀌면 누구에서 누구로 바뀌었는지 알린다."],
      prompt: "데리러 가기(Pickup plan): 날짜와 요일, 데리러 갈 사람, 때와 곳, 바꿔 달라고 하기, 확인한 사람, 데리고 옴, 맡겨도 되는 사람, 선생님께 알림. 상태는 planned, unassigned, change-asked, accepted, on-the-way, picked-up, late, offline. 받기 전까지 원래 사람이 맡는다고 쓴다.",
      source: 'mobile/PickupPlan.tsx',
      Demo: PickupPlanDemo,
    },
    {
      id: "chore-board",
      name: "집안일 나누기",
      english: "Chore board",
      description: "오늘 할 집안일과 맡은 사람을 보고 끝낸다.",
      behavior: ["나눔은 일의 수가 아니라 걸리는 시간으로 보인다.", "못 한 일은 벌을 주지 않고 오늘로 옮길지 묻는다.", "끝낸 일은 바로 되돌릴 수 있다.", "아이의 일에는 그림과 쉬운 말을 쓰고 어른이 확인할 일은 그렇게 표시한다.", "사람끼리 순위를 매기지 않는다."],
      specs: [{ value: "분", label: "나누는 기준" }, { value: "순위 없음", label: "사람끼리" }],
      a11y: ["사람마다 제목이 있고 일은 체크박스다.", "\"설거지, 하늘, 15분\"으로 읽는다.", "옮기기는 버튼으로도 된다."],
      prompt: "집안일 나누기(Chore board): 오늘 할 일, 맡은 사람, 얼마나 걸리는지, 되풀이, 끝냄, 바꾸기, 확인이 필요한 일, 한 주에 나눈 시간. 상태는 to-do, mine, done, waiting-check, swapped, overdue, all-done, empty. 걸리는 시간으로 나눈다.",
      source: 'mobile/ChoreBoard.tsx',
      Demo: ChoreBoardDemo,
    },
    {
      id: "allowance-jar",
      name: "용돈 통",
      english: "Allowance jar",
      description: "얼마가 있고 무엇을 위해 모으는지 아이가 안다.",
      behavior: ["숫자는 \"3,500원 더 모으면 돼요\"처럼 할 수 있는 말로 쓴다.", "통 사이로 옮기면 두 통의 새 값을 함께 보인다.", "있는 돈보다 많이 쓸 수 없고 모자란 값을 쓴다.", "부탁은 어른이 받을 때까지 돈이 움직이지 않는다.", "실제 돈이 오가지 않는 기록이면 그렇게 쓴다."],
      specs: [{ value: "얼마 더", label: "모으면 되는지" }, { value: "두 값", label: "옮긴 뒤" }],
      a11y: ["통마다 이름과 값이 있고 막대는 \"모을 돈, 20,000원 가운데 16,500원\"으로 읽는다.", "옮긴 뒤 두 값을 알린다."],
      prompt: "용돈 통(Allowance jar): 지금 있는 돈, 나눈 통(쓸 돈·모을 돈·나눌 돈), 모으는 것과 남은 돈, 받을 날, 쓰기 적기, 부탁하기, 지난 기록. 상태는 default, goal-near, goal-reached, not-enough, asked, approved, empty, loading. 얼마 더 모으면 되는지 쓴다.",
      source: 'mobile/AllowanceJar.tsx',
      Demo: AllowanceJarDemo,
    },
    {
      id: "screen-time",
      name: "화면 쓰는 시간",
      english: "Screen time",
      description: "얼마나 썼고 얼마 남았는지 알고 스스로 멈춘다.",
      behavior: ["끝나기 5분 앞에 알리고 하던 것을 저장할 틈을 준다.", "끝나도 전화와 급한 연락은 늘 된다.", "더 쓰게 해 달라고 하면 까닭을 고르고, 안 된다는 답에도 까닭을 쓴다.", "어른이 무엇을 보는지 아이에게도 똑같이 보인다.", "무엇을 보았는지는 모으지 않고 시간만 센다."],
      specs: [{ value: "5분", label: "끝나기 전 알림" }, { value: "전화", label: "끝나도 됨" }],
      a11y: ["남은 시간은 \"40분 남음, 2시간 가운데\"로 읽는다.", "5분 남으면 한 번 알린다.", "끝난 화면에서도 전화 버튼으로 갈 수 있다."],
      prompt: "화면 쓰는 시간(Screen time): 오늘 쓴 시간과 정한 시간, 앱 무리별 시간, 곧 끝남 알림, 더 쓰게 해 달라고 하기, 쉬는 때, 늘 되는 것(전화·지도), 한 주. 상태는 default, five-left, ended, asked, extended, denied, paused, no-limit, offline. 어른이 보는 것을 아이에게도 보인다.",
      source: 'mobile/ScreenTime.tsx',
      Demo: ScreenTimeDemo,
    },
    {
      id: "school-notice",
      name: "학교 알림",
      english: "School notice",
      description: "알림을 다 읽지 않아도 언제까지 무엇을 해야 하는지 안다.",
      behavior: ["답이 필요한 알림을 맨 위에 두고 마감을 날짜와 남은 날로 쓴다.", "준비물은 체크할 수 있는 목록으로 꺼낸다.", "앱이 뽑은 할 일은 그렇게 표시하고 원래 글을 바로 열 수 있다.", "답은 마감까지 바꿀 수 있다고 쓴다.", "한 사람이 답하면 다른 보호자에게도 보인다."],
      specs: [{ value: "마감", label: "맨 위" }, { value: "표시", label: "앱이 뽑은 할 일" }],
      a11y: ["알림마다 제목이 있고 \"답이 필요함, 12월 28일까지\"를 이름에 넣는다.", "읽지 않음은 점과 글로 알린다.", "답한 뒤 결과를 알린다."],
      prompt: "학교 알림(School notice): 보낸 사람과 때, 할 일과 마감, 준비물, 알림 글, 동의·참가 답하기, 붙은 파일, 누가 확인했는지, 달력에 넣기, 옮긴 말 표시. 상태는 unread, read, reply-needed, replied, due-soon, closed, translated, empty, loading, error. 답할 것과 마감을 맨 위에 둔다.",
      source: 'mobile/SchoolNotice.tsx',
      Demo: SchoolNoticeDemo,
    },
  ],
} satisfies KitGroup;
