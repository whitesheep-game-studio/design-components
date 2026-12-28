import type { KitGroup } from '../types';
import { Demo as SwimReadyDemo } from './SwimReady';
import { Demo as LanePickDemo } from './LanePick';
import { Demo as SwimClassDemo } from './SwimClass';
import { Demo as GuardTurnDemo } from './GuardTurn';
import { Demo as PoolBreakDemo } from './PoolBreak';
import { Demo as PoolWaterDemo } from './PoolWater';
import { Demo as PoolClearDemo } from './PoolClear';
import { Demo as WaterWatchDemo } from './WaterWatch';

// 수영장: WSDS 1.42.0 명세 예제.
export default {
  platform: 'mobile',
  group: '수영장',
  order: 116,
  items: [
    {
      id: "swim-ready",
      name: "물에 들어가기 전에",
      english: "Swim ready",
      description: "아픈 날에는 부끄럽지 않게 쉬고 물은 깨끗하게 지킨다.",
      behavior: ["들어가기 전에 배탈, 술, 덧난 상처를 묻고 병 이름은 묻지 않는다.", "하나라도 있으면 오늘은 물에 들어가지 않는다고 하고 까닭을 한 줄로 쓴다.", "쉬는 사람에게 날 바꾸기와 돈 돌려받기를 같은 크기로 둔다.", "무엇에 답했는지는 직원에게 보내지 않고 화면을 닫으면 지운다.", "씻기는 물을 지키는 까닭과 함께 쓴다.", "아이가 있으면 같이 물에 들어갈 어른을 정한 뒤에만 들어간다.", "쉬는 기준은 앱이 넘긴다."],
      specs: [{ value: "배탈이 났으면", label: "오늘은 쉼" }, { value: "답한 것", label: "보내지 않음" }],
      a11y: ["묻는 것마다 한 묶음으로 읽는다.", "오늘 쉬어야 하면 까닭과 할 수 있는 일을 이어 읽는다."],
      prompt: "물에 들어가기 전에(Swim ready): 오늘 몸이 어떤지 묻기, 오늘은 쉬는 까닭, 날 바꾸기와 돈 돌려받기, 씻기와 화장실, 아이와 함께 들어갈 어른, 들어가기. 상태는 default, empty, washed, rest-today, with-child, no-adult, ready, moved, failed, offline. 답한 것을 지운다.",
      source: 'mobile/SwimReady.tsx',
      Demo: SwimReadyDemo,
    },
    {
      id: "lane-pick",
      name: "레인 고르기",
      english: "Lane picker",
      description: "따라잡히거나 막히지 않고 편하게 헤엄친다.",
      behavior: ["쉬지 않고 얼마나 가는지 묻고 맞는 레인을 알려 준다.", "미리 골라 두지는 않는다.", "느린 레인을 못하는 사람 자리라고 하지 않고, 걷는 레인을 같은 크기로 둔다.", "레인마다 지금 몇 명인지와 도는 쪽을 글로 쓴다.", "꽉 찬 레인은 까닭과 함께 고를 수 없게 하고, 모두 찼으면 자리가 날 때를 쓴다.", "앞지르기와 쉬기는 벽에서 한다고 고르기 전에 보인다.", "이용자끼리 순위나 기록을 비교하지 않는다.", "사람 수와 도는 쪽은 앱이 넘긴다."],
      specs: [{ value: "꽉 찬 레인", label: "까닭을 씀" }, { value: "앞지르기", label: "벽에서" }],
      a11y: ["레인 번호, 하는 것, 지금 몇 명, 도는 쪽, 고를 수 없는 까닭을 이어 읽는다."],
      prompt: "레인 고르기(Lane picker): 레인마다 하는 것·빠르기·지금 몇 명·도는 법, 쉬지 않고 가는 만큼 묻기, 맞는 레인, 앞지르는 법, 고르기. 상태는 default, asked, fits, full, class-using, picked, all-full, failed, offline. 걷는 레인도 같은 크기로 둔다.",
      source: 'mobile/LanePick.tsx',
      Demo: LanePickDemo,
    },
    {
      id: "swim-class",
      name: "수영 반 고르기",
      english: "Swim class",
      description: "이름만 보고 골랐다가 겁먹거나 지루해지지 않는다.",
      behavior: ["나이와 다닌 기간이 아니라 할 수 있는 것을 묻는다.", "\"물이 무서워요\"를 맨 앞에 같은 크기로 둔다.", "맞는 반은 까닭과 함께 알리고 고르는 것은 본인이 한다.", "반마다 물 깊이와 한 선생님이 맡는 수를 값 옆에 쓴다.", "첫날 해 보고 바꿀 수 있는지를 신청 전에 쓴다.", "다 찬 반은 기다릴 사람 수를 쓰고 기다리기를 둔다.", "언제까지 할 수 있게 된다고 약속하지 않는다.", "깊이, 수, 값은 앱이 넘긴다."],
      specs: [{ value: "물이 무서우면", label: "맨 앞에 둠" }, { value: "첫날 뒤", label: "바꿀 수 있음" }],
      a11y: ["할 수 있는 것은 하나씩 켜고 끈다.", "맞는 반이 바뀌면 이름만 조용히 알린다."],
      prompt: "수영 반 고르기(Swim class): 할 수 있는 것 고르기, 맞는 반과 까닭, 반마다 물 깊이·한 선생님이 맡는 수·때·값, 다른 반 보기, 바꿀 수 있는 날, 신청. 상태는 default, empty, afraid, matched, chosen, full, waiting, joined, failed, offline. 물이 무섭다는 답을 받는다.",
      source: 'mobile/SwimClass.tsx',
      Demo: SwimClassDemo,
    },
    {
      id: "guard-turn",
      name: "지키는 자리 바꾸기",
      english: "Guard rotation",
      description: "자리를 바꾸는 사이에 아무도 보지 않는 때를 없앤다.",
      behavior: ["지금 물을 보는 사람을 언제나 맨 앞에 쓴다.", "오는 사람이 물을 훑고, 지켜볼 것을 듣고, \"이제 제가 봐요\"를 누른 뒤에만 보는 사람이 바뀐다.", "떠나는 사람이 먼저 바꿀 수는 없다.", "넘길 말은 눈으로 물을 보며 말로 하고, 화면에 적는 것은 바꾼 뒤에 한다.", "바꿀 사람이 오지 않으면 자리를 비우지 않고 부른다.", "보는 사람 수가 모자라면 물에서 나오게 한다.", "늦은 사람을 적어 두지 않는다.", "바꾸는 때와 사람 수는 앱이 넘긴다."],
      specs: [{ value: "바꾸는 때", label: "오는 사람이 누름" }, { value: "한 사람이 모자라면", label: "물에서 나오게 함" }],
      a11y: ["지금 보는 사람이 바뀌면 바로 알린다.", "남은 때는 가까울 때 한 번만 알린다."],
      prompt: "지키는 자리 바꾸기(Guard rotation): 지금 물을 보는 사람, 남은 때, 오는 사람이 할 것, 넘길 말, 보는 사람 바뀜, 쉬러 가기, 늦어짐. 상태는 default, soon, coming, telling, taken, late, alone, done, failed, offline. 오는 사람이 넘겨받는다.",
      source: 'mobile/GuardTurn.tsx',
      Demo: GuardTurnDemo,
    },
    {
      id: "pool-break",
      name: "쉬는 때 물속 살피기",
      english: "Pool break",
      description: "사람이 있는지 모르는 채 다시 열지 않는다.",
      behavior: ["모두 나온 뒤에만 살피기를 시작한다.", "구역마다 바닥까지 보였는지 사람이 고르고, 안 보이는 구역이 있으면 열지 않는다.", "사람이 보이면 다른 것보다 먼저 꺼내고 119에 전화하게 한다.", "찾은 물건은 치운 뒤에 연다.", "다 보기 전에는 다시 여는 버튼이 까닭을 말한다.", "늦게 열어도 재촉하지 않는다.", "구역과 쉬는 때는 앱이 넘긴다."],
      specs: [{ value: "바닥이 안 보이면", label: "열지 않음" }, { value: "사람이 보이면", label: "먼저 꺼냄" }],
      a11y: ["구역과 본 것을 이어 읽는다.", "사람이 보인다고 누르면 할 일을 바로 읽는다."],
      prompt: "쉬는 때 물속 살피기(Pool break): 쉬는 때까지 남은 시간, 할 말, 모두 나왔는지, 구역마다 바닥까지 본 것, 찾은 것, 사람이 보일 때, 다시 열기. 상태는 default, soon, clearing, checking, found, person, cloudy, opened, failed, offline. 바닥이 보였는지 묻는다.",
      source: 'mobile/PoolBreak.tsx',
      Demo: PoolBreakDemo,
    },
    {
      id: "pool-water",
      name: "수영장 물 재기",
      english: "Pool water test",
      description: "눈이 따갑거나 탈이 나는 물에 사람을 들이지 않는다.",
      behavior: ["재는 것마다 알맞은 만큼을 칸 바로 아래에 쓴다.", "벗어나면 물에서 나오게 하고 다시 잴 때까지 닫는 것을 맨 앞에 쓴다.", "적은 숫자를 고치거나 반올림하지 않고, 나오기 어려운 숫자는 다시 보라고만 한다.", "약을 얼마 넣으라고 계산하지 않고 다루는 사람과 약의 설명서를 따르게 한다.", "다시 잰 숫자가 맞아야 연다.", "벗어난 숫자도 지우지 않고 함께 남긴다.", "알맞은 만큼은 앱이 지금 규정에서 넘긴다."],
      specs: [{ value: "벗어나면", label: "다시 잴 때까지 닫음" }, { value: "약의 양", label: "계산하지 않음" }],
      a11y: ["칸마다 이름, 숫자, 단위, 알맞은 만큼, 벗어났는지를 이어 읽는다."],
      prompt: "수영장 물 재기(Pool water test): 재는 것마다 숫자 칸과 알맞은 만큼, 벗어난 것, 할 일, 다시 재기, 닫음, 게시할 것, 잰 사람과 때. 상태는 default, empty, in-range, low, high, odd-number, closed, posted, failed, offline. 벗어난 숫자도 남긴다.",
      source: 'mobile/PoolWater.tsx',
      Demo: PoolWaterDemo,
    },
    {
      id: "pool-clear",
      name: "물에서 모두 나오게 하기",
      english: "Pool clear-out",
      description: "겁주거나 탓하지 않고 빨리 나오게 한다.",
      behavior: ["까닭을 고르면 그대로 읽을 말이 먼저 나온다.", "물이 더러워졌을 때 누가 그랬는지 묻지도 말하지도 않는다.", "모두 나왔는지는 구역마다 사람이 본다.", "다시 열 때를 까닭마다 다르게 쓰고, 천둥이 또 치면 기다리는 때를 처음부터 센다.", "설사로 더러워지면 오늘 안에 열 수 있다고 하지 않는다.", "다친 사람이 있으면 119 전화를 맨 앞에 둔다.", "돈을 돌려받는 길을 나온 사람에게 알린다.", "기다리는 때는 앱이 넘긴다."],
      specs: [{ value: "천둥이 또 치면", label: "처음부터 셈" }, { value: "누가 그랬는지", label: "말하지 않음" }],
      a11y: ["읽을 말은 한 문장씩 읽는다.", "남은 때는 1분마다 읽지 않고 바뀔 때만 알린다."],
      prompt: "물에서 모두 나오게 하기(Pool clear-out): 까닭 고르기, 읽을 말, 어디로 갈지, 구역마다 나왔는지, 다시 열 때, 천둥이 또 치면 처음부터, 다시 열기. 상태는 default, reason, telling, all-out, waiting, again, long-close, opened, failed, offline. 누가 그랬는지 말하지 않는다.",
      source: 'mobile/PoolClear.tsx',
      Demo: PoolClearDemo,
    },
    {
      id: "water-watch",
      name: "아이 지켜볼 사람 정하기",
      english: "Water watcher",
      description: "서로 본다고 믿다가 아무도 안 보는 때를 없앤다.",
      behavior: ["지금 보는 사람 이름을 가장 크게 쓰고, 정하지 않았으면 물에 들어가지 말라고 한다.", "넘길 때는 받는 사람이 \"이제 제가 봐요\"를 눌러야 바뀐다.", "받기 전까지는 앞사람이 계속 본다.", "보는 동안에는 알림을 띄우지 않고 화면을 보지 않게 짧게 쓴다.", "어린아이는 팔을 뻗으면 닿는 곳에서 본다고 쓴다.", "안전요원이 있어도 보는 사람을 정한다.", "아이가 안 보이면 물속부터 찾고 안전요원을 부르게 한다.", "물놀이 기구를 믿고 자리를 비우게 하지 않는다."],
      specs: [{ value: "넘길 때", label: "받는 사람이 누름" }, { value: "안 보이면", label: "물속부터" }],
      a11y: ["보는 사람이 바뀌면 이름을 바로 알린다.", "아이가 안 보인다고 누르면 할 일을 바로 읽는다."],
      prompt: "아이 지켜볼 사람 정하기(Water watcher): 지금 보는 사람, 보는 아이들, 지킬 것, 넘기기와 받기, 남은 때, 아이가 안 보일 때, 다 놀았음. 상태는 default, nobody, watching, soon, asking, missing, found, ended, offline. 받는 사람이 눌러야 바뀐다.",
      source: 'mobile/WaterWatch.tsx',
      Demo: WaterWatchDemo,
    },
  ],
} satisfies KitGroup;
