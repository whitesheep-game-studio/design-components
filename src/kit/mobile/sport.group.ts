import type { KitGroup } from '../types';
import { Demo as LiveScoreDemo } from './LiveScore';
import { Demo as MatchTimelineDemo } from './MatchTimeline';
import { Demo as LeagueTableDemo } from './LeagueTable';
import { Demo as BracketViewDemo } from './BracketView';
import { Demo as LineupBoardDemo } from './LineupBoard';
import { Demo as ScoreKeeperDemo } from './ScoreKeeper';
import { Demo as MatchJoinDemo } from './MatchJoin';
import { Demo as FixtureListDemo } from './FixtureList';

// 스포츠·경기 예제. 디자인 시스템(WSDS)에는 아직 이 묶음의 명세가 없다.
export default {
  platform: 'mobile',
  group: '스포츠·경기',
  order: 52,
  items: [
    {
      id: "live-score",
      name: "실시간 점수",
      english: "Live score",
      description: "지금 몇 대 몇이고 얼마나 남았는지 한눈에 본다.",
      behavior: ["점수가 바뀔 때만 알리고 시간은 읽지 않는다.", "끊기면 언제 받은 점수인지 점수 바로 아래에 쓴다.", "누가 앞서는지 글로도 쓴다.", "방송보다 먼저 알릴 수 있으니 알림을 언제 받을지 고르게 한다."],
      specs: [{ value: "점수만", label: "알리는 것" }, { value: "48", label: "점수 크기" }],
      a11y: ["점수는 팀 이름과 값의 목록이다.", "골은 \"71분, 파도 유나이티드 골\"처럼 알린다.", "팀은 색과 첫 글자, 이름으로 구분한다."],
      prompt: "실시간 점수(Live score): 대회와 라운드, 두 팀과 점수, 경기 시간, 앞선 팀, 골 넣은 사람, 알림 고르기(골만, 끝난 뒤에만), 받은 때. 상태는 live, goal, ended, stale, loading, empty, offline, error. 끊기면 언제 받은 점수인지 쓴다.",
      source: 'mobile/LiveScore.tsx',
      Demo: LiveScoreDemo,
    },
    {
      id: "match-timeline",
      name: "경기 흐름",
      english: "Match timeline",
      description: "경기에서 무슨 일이 언제 있었는지 차례로 본다.",
      behavior: ["취소된 골은 지우지 않고 줄을 긋고 까닭을 쓴다.", "새것부터와 처음부터를 바꿀 수 있다.", "전반과 후반을 제목으로 나눈다.", "거른 것이 없는 때도 없었다고 쓴다."],
      specs: [{ value: "까닭과 함께", label: "취소된 골" }, { value: "60", label: "줄 높이" }],
      a11y: ["전반과 후반은 제목이 있고 일은 순서 있는 목록이다.", "줄마다 때, 사람, 무슨 일, 팀을 읽는다.", "그림만으로 알리지 않는다."],
      prompt: "경기 흐름(Match timeline): 전반과 후반, 때, 무슨 일(골, 경고, 선수 바꿈, 골 취소), 사람과 팀, 그때 점수, 거르기, 늘어놓는 순서. 상태는 default, filtered, reversed, overturned, none-in-half, loading, empty, error. 취소된 골은 까닭과 함께 남긴다.",
      source: 'mobile/MatchTimeline.tsx',
      Demo: MatchTimelineDemo,
    },
    {
      id: "league-table",
      name: "순위표",
      english: "League table",
      description: "우리 팀이 몇 위이고 왜 그 자리인지 안다.",
      behavior: ["내 팀이 몇 위인지와 위 팀과의 차이를 표보다 먼저 쓴다.", "승점이 같으면 무엇으로 갈렸는지 쓴다.", "다음 대회에 나가는 자리와 내려가는 자리는 색과 글로 함께 쓴다.", "좁은 화면에서는 꼭 필요한 칸만 보이고 자세히 보기로 넓힌다."],
      specs: [{ value: "승점, 골 차이, 넣은 골", label: "순서를 가르는 차례" }, { value: "4칸", label: "처음 보이는 칸" }],
      a11y: ["표에 이름이 있고 팀은 줄의 제목이다.", "넓은 표는 키보드로 옆으로 밀 수 있다.", "최근 경기는 \"이김, 비김\"으로 읽는다."],
      prompt: "순위표(League table): 순위와 팀, 경기, 이김·비김·짐, 골 차이, 승점, 최근 5경기, 내 팀, 자리의 뜻, 같은 승점 설명, 자세히 보기. 상태는 default, detailed, tied, my-team, loading, empty, offline, error. 승점이 같으면 갈린 까닭을 쓴다.",
      source: 'mobile/LeagueTable.tsx',
      Demo: LeagueTableDemo,
    },
    {
      id: "bracket-view",
      name: "대진표",
      english: "Tournament bracket",
      description: "누가 누구와 만나고 이기면 다음이 누구인지 본다.",
      behavior: ["아직 모르는 자리는 \"8강 4경기 이긴 팀\"이라고 쓴다.", "승부차기 점수는 괄호 안에 쓴다.", "한 팀을 고르면 그 팀의 길만 또렷하게 보이고 다음 경기를 글로 쓴다.", "이긴 팀은 점수로 셈해 다음 자리에 채운다."],
      specs: [{ value: "210", label: "한 라운드 폭" }, { value: "빈칸 없음", label: "모르는 자리" }],
      a11y: ["라운드마다 제목이 있고 경기는 순서 있는 목록이다.", "경기는 \"4강 1경기\"로 읽는다.", "이긴 팀은 굵기와 숨은 글로 함께 알린다."],
      prompt: "대진표(Tournament bracket): 라운드와 경기, 두 팀과 점수, 승부차기, 때와 곳, 아직 모르는 자리, 한 팀의 길만 보기, 다음 경기나 떨어짐. 상태는 upcoming, finished, penalty, waiting, team-path, knocked-out, loading, empty, error. 빈칸 대신 누가 올지 쓴다.",
      source: 'mobile/BracketView.tsx',
      Demo: BracketViewDemo,
    },
    {
      id: "lineup-board",
      name: "선수 자리",
      english: "Lineup board",
      description: "누가 어디에 설지 정하고 바꾼다.",
      behavior: ["끌지 않고 선수 둘을 차례로 눌러도 바뀐다.", "다친 선수는 까닭과 돌아오는 때를 쓰고 못 고르게 둔다.", "원래 자리가 아니면 막지 않고 알려만 준다.", "바꾼 것은 한 번씩 되돌릴 수 있고, 저장했는지 늘 쓴다.", "저장과 알리기를 나누고, 아직 알리지 않았다고 쓴다."],
      specs: [{ value: "두 번 누르기", label: "바꾸는 법" }, { value: "80×64", label: "선수 칸" }],
      a11y: ["선수는 \"골키퍼 자리, 1번 정바위\"로 읽는 버튼이다.", "고른 선수는 aria-pressed로 알린다.", "바꾼 결과를 글로 알린다."],
      prompt: "선수 자리(Lineup board): 경기장 위 자리, 등번호와 이름, 기다리는 선수, 다친 까닭, 두 번 눌러 바꾸기, 자리가 다름 알림, 되돌리기, 저장. 상태는 default, picked, swapped, out-of-position, unavailable, unsaved, saved, readonly, loading, failed. 끌지 않아도 바꿀 수 있어야 한다.",
      source: 'mobile/LineupBoard.tsx',
      Demo: LineupBoardDemo,
    },
    {
      id: "score-keeper",
      name: "점수 적기",
      english: "Score keeper",
      description: "경기를 보면서 크게 눌러 점수를 적는다.",
      behavior: ["팀마다 큰 버튼 하나로 1점을 더한다.", "잘못 누르면 1점씩 되돌린다.", "2점 차 규칙을 셈해 세트가 끝나면 알리고, 적고 넘어가는 것은 사람이 누른다.", "서브할 차례와 마지막 한 점을 알린다.", "지우고 새로 할 때는 한 번 더 묻는다."],
      specs: [{ value: "190", label: "점수 버튼 높이" }, { value: "21점, 2점 차", label: "세트가 끝나는 때" }],
      a11y: ["버튼은 \"하늘 1점 더하기, 지금 12점\"으로 읽는다.", "누를 때마다 두 팀 점수를 알린다.", "세트 점수는 표로 있다."],
      prompt: "점수 적기(Score keeper): 두 팀 큰 버튼, 지금 점수, 서브할 차례, 세트, 마지막 한 점, 1점 되돌리기, 적고 넘어가기, 새 경기 확인, 세트 표. 상태는 playing, set-point, set-won, match-won, confirming-reset, offline. 잘못 누른 1점을 바로 되돌릴 수 있게 한다.",
      source: 'mobile/ScoreKeeper.tsx',
      Demo: ScoreKeeperDemo,
    },
    {
      id: "match-join",
      name: "함께 뛸 사람 모으기",
      english: "Pickup match",
      description: "가까운 모임을 보고 자리를 잡거나 기다린다.",
      behavior: ["남은 자리를 먼저 쓰고 버튼을 그 아래에 둔다.", "꽉 차면 몇 번째로 기다리는지와 자리가 나면 얼마 안에 답할지 쓴다.", "실력, 돈, 언제까지 거둘 수 있는지를 누르기 전에 쓴다.", "거두면 자리가 누구에게 가는지 쓴다."],
      specs: [{ value: "몇 번째", label: "기다리는 줄" }, { value: "하루 전", label: "거둘 수 있는 때" }],
      a11y: ["모임마다 제목이 있다.", "버튼 이름에 모임 이름을 넣는다.", "자리를 잡았는지 기다리는지 글과 그림으로 알린다."],
      prompt: "함께 뛸 사람 모으기(Pickup match): 모임 이름과 때, 곳, 실력, 돈, 남은 자리, 찾는 사람, 같이 하기, 기다리는 줄, 거두기 확인, 비 올 때 안내. 상태는 open, joined, full, waiting, confirming-leave, just-taken, loading, empty, failed, error. 꽉 차면 몇 번째로 기다리는지 쓴다.",
      source: 'mobile/MatchJoin.tsx',
      Demo: MatchJoinDemo,
    },
    {
      id: "fixture-list",
      name: "경기 일정",
      english: "Fixture list",
      description: "우리 팀이 언제 어디서 하는지 보고, 결과는 보고 싶을 때 본다.",
      behavior: ["결과는 처음부터 가리고, 보기를 누른 경기만 보인다.", "미룬 경기는 지우지 않고 까닭과 새 날을 언제 알지 쓴다.", "어느 나라 시각인지 쓴다.", "다음 경기를 테두리로 표시한다."],
      specs: [{ value: "가림", label: "결과의 처음 모습" }, { value: "한 시간 전", label: "알림" }],
      a11y: ["일정은 순서 있는 목록이고 경기마다 제목이 있다.", "가린 결과는 읽지 않는다.", "버튼 이름에 날을 넣는다."],
      prompt: "경기 일정(Fixture list): 날과 때(어느 시각인지), 상대와 곳, 우리 경기장인지, 보여 주는 방송, 결과 가리기와 보기, 미룸과 까닭, 알림, 달력에 넣기. 상태는 upcoming, next, hidden-result, revealed, postponed, home-only, loading, empty, offline, error. 결과는 누르기 전까지 가린다.",
      source: 'mobile/FixtureList.tsx',
      Demo: FixtureListDemo,
    },
  ],
} satisfies KitGroup;
