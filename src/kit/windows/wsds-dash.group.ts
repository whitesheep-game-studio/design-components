import type { KitGroup } from '../types';
import { Demo as DashboardGridDemo } from './DashboardGrid';
import { Demo as FilterBarDemo } from './FilterBar';
import { Demo as FunnelChartDemo } from './FunnelChart';
import { Demo as StatusBoardDemo } from './StatusBoard';

// WSDS 1.4.0 명세 예제.
export default {
  platform: 'windows',
  group: '대시보드',
  order: 29,
  items: [
    {
      id: "dashboard-grid",
      name: "대시보드 배치",
      english: "Dashboard grid",
      description: "여러 숫자·차트·목록 위젯을 한 화면에 놓고 순서와 크기를 바꾼다.",
      behavior: ["왼쪽 위부터 중요한 순서로 놓는다.", "위젯 하나에는 물음 하나만 담는다.", "하나를 불러오지 못해도 나머지는 보이고 그 자리에 다시 시도를 둔다.", "언제 기준인지 늘 쓴다.", "편집은 따로 켜고, 위젯은 앞으로·뒤로 버튼과 크기 버튼으로 옮긴다."],
      specs: [{ value: "4칸", label: "넓은 화면" }, { value: "16px", label: "칸 간격" }],
      a11y: ["위젯마다 이름 있는 영역이고 제목으로 옮겨 다닐 수 있다.", "읽는 순서는 보이는 순서와 같다.", "편집에서 옮기면 \"매출, 2번째로 이동\"을 알린다.", "스스로 새로고침해도 초점과 스크롤을 지킨다."],
      prompt: "대시보드 배치(Dashboard grid): 대시보드 이름, 기준 시각, 위젯 칸(제목·내용·메뉴), 편집 버튼, 위젯 추가, 처음 배치로. 상태는 loading, default, widget-error, stale, editing, empty. 맨 위 줄에서 지금 괜찮은지 알게 한다.",
      source: 'windows/DashboardGrid.tsx',
      height: 520,
      Demo: DashboardGridDemo,
    },
    {
      id: "filter-bar",
      name: "대시보드 조건 줄",
      english: "Dashboard filter bar",
      description: "기간·비교·조직 같은 조건을 한 번에 바꾸고 지금 조건을 보인다.",
      behavior: ["바꾸면 모든 위젯에 함께 걸리고, 따르지 않는 위젯에는 그렇다고 쓴다.", "고른 기간은 실제 날짜로도 보인다(\"최근 7일, 12월 16일~22일\"). 걸린 조건은 칩으로 보이고 하나씩 뺄 수 있다.", "조건은 주소에 남겨 같은 화면을 나눌 수 있게 하되 개인정보는 넣지 않는다."],
      specs: [{ value: "3가지", label: "기간" }, { value: "48px", label: "입력 높이" }],
      a11y: ["묶음의 이름은 \"대시보드 조건\"이다.", "조건을 바꾸면 \"최근 30일로 바꿨어요\"를 한 번 알린다.", "칩은 \"서울, 빼기\" 버튼이다.", "기간 고르기는 radiogroup이다."],
      prompt: "대시보드 조건 줄(Dashboard filter bar): 기간 고르기, 비교 기간, 조건 메뉴, 걸린 조건 칩, 초기화, 공유·내보내기. 상태는 default, applied, loading, no-data, invalid-range. 비교하는 기간을 함께 쓴다.",
      source: 'windows/FilterBar.tsx',
      height: 520,
      Demo: FilterBarDemo,
    },
    {
      id: "funnel-chart",
      name: "퍼널 차트",
      english: "Funnel chart",
      description: "가입·구매·합격처럼 이어진 단계의 남은 수와 빠진 비율을 본다.",
      behavior: ["막대 길이는 첫 단계를 100%로 한다.", "단계마다 수와 앞 단계 대비 비율을 함께 쓴다.", "가장 많이 빠진 단계를 글자로 짚는다.", "단계는 일곱 개까지 둔다.", "단계를 누르면 빠진 사람의 목록이나 이유로 간다."],
      specs: [{ value: "7단계", label: "가장 많이" }, { value: "16px", label: "막대 높이" }],
      a11y: ["목록으로 읽고 줄은 \"장바구니, 420명, 앞 단계의 35%, 가장 많이 빠짐\"이다.", "막대는 장식이라 숨긴다.", "색만으로 빠진 곳을 알리지 않는다."],
      prompt: "퍼널 차트(Funnel chart): 단계 이름, 막대(처음 대비), 수, 앞 단계에서 넘어온 비율, 가장 많이 빠진 곳. 상태는 default, selected, no-data, loading. 비율의 기준이 무엇인지 쓴다.",
      source: 'windows/FunnelChart.tsx',
      height: 520,
      Demo: FunnelChartDemo,
    },
    {
      id: "status-board",
      name: "상태판",
      english: "Status board",
      description: "서버·매장·설비처럼 여러 대상의 지금 상태와 바뀐 때를 보인다.",
      behavior: ["문제가 있는 것을 위로 올린다.", "맨 위에 \"12곳 가운데 2곳에 문제가 있어요\"를 쓴다.", "소식이 끊기면 정상으로 보이지 말고 \"확인 못 함\"과 마지막 시각을 쓴다.", "누르면 무슨 일인지와 할 일을 보인다.", "저절로 새로고침해도 순서가 갑자기 뒤바뀌지 않게 한다."],
      specs: [{ value: "60px", label: "줄 높이" }, { value: "5가지", label: "상태" }],
      a11y: ["상태는 색과 함께 다른 모양의 기호와 글자로 쓴다.", "줄은 \"결제 서버, 느려짐, 응답 820밀리초, 3분 전부터\"로 읽는다.", "새 문제만 알리고 나아진 것은 조용히 바꾼다."],
      prompt: "상태판(Status board): 전체 요약 문장, 대상 줄(이름·상태·값), 최근 기록 막대, 바뀐 시각, 문제 먼저 보기. 상태는 normal, degraded, down, maintenance, unknown, stale. 소식이 끊긴 것을 따로 알린다.",
      source: 'windows/StatusBoard.tsx',
      height: 520,
      Demo: StatusBoardDemo,
    },
  ],
} satisfies KitGroup;
