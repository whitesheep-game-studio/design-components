import type { KitGroup } from '../types';
import { Demo as JumpTurnDemo } from './JumpTurn';
import { Demo as GuardianMatchDemo } from './GuardianMatch';
import { Demo as ChildSearchDemo } from './ChildSearch';
import { Demo as BumpWatchDemo } from './BumpWatch';
import { Demo as SickCleanDemo } from './SickClean';
import { Demo as BallWashDemo } from './BallWash';
import { Demo as PlayRoundDemo } from './PlayRound';
import { Demo as SmallPartDemo } from './SmallPart';

// 키즈카페: WSDS 1.61.0 명세 예제.
export default {
  platform: 'mobile',
  group: '키즈카페',
  order: 135,
  items: [
    {
      id: "jump-turn",
      name: "방방 차례",
      english: "Jump turn",
      description: "아이끼리 부딪혀 다치지 않게 한다.",
      behavior: ["한 칸에 한 아이만 둔다.", "두 아이가 한 칸에 있으면 다른 일보다 먼저 한 아이를 내려오게 하고 누가 잘못했는지 묻지 않는다.", "넘어진 아이가 있으면 옆 칸까지 멈추게 하고 아이를 일으켜 세우기 전에 아픈 데를 묻게 한다.", "어린아이 칸과 큰 아이 칸을 나누고 나이가 맞지 않는 칸은 고르지 못하게 하며 까닭을 쓴다.", "정한 나이보다 어리면 방방 대신 갈 수 있는 곳을 알린다.", "미끄럼을 막는 양말을 신었는지 본 뒤에만 올린다.", "시간이 다 되면 아이를 끌어내리라고 쓰지 않고 한 번 더 뛰고 내려오라고 말하게 한다.", "공중돌기를 권하는 말을 쓰지 않는다.", "기다리는 아이는 이름 대신 손목 번호로 부른다.", "나이와 시간은 앱이 넘긴다."],
      specs: [{ value: "한 칸에 두 아이가 있으면", label: "한 아이를 먼저 내려오게 함" }, { value: "넘어진 아이가 있으면", label: "옆 칸까지 멈춤" }],
      a11y: ["칸 번호와 뛰는 아이의 번호, 나이, 남은 시간을 이어 읽는다.", "두 아이가 있거나 넘어지면 바로 읽는다."],
      prompt: "방방 차례(Jump turn): 방방 칸, 칸마다 뛰는 아이, 나이, 남은 시간, 빈 칸, 기다리는 아이, 어린아이 칸, 두 아이, 넘어진 아이, 비운 칸, 미끄럼 막는 양말. 상태는 default, all-free, some-free, full, two-on-one, fallen, wrong-age, no-socks, turn-over, closed, failed, offline. 한 칸에 한 아이만 올린다.",
      source: 'mobile/JumpTurn.tsx',
      Demo: JumpTurnDemo,
    },
    {
      id: "guardian-match",
      name: "보호자 맞추기",
      english: "Guardian match",
      description: "다른 어른이 아이를 데리고 나가지 않게 한다.",
      behavior: ["아이와 어른의 번호를 나란히 크게 쓰고 같을 때만 문 열기를 보인다.", "다르면 문을 열지 않고 아이를 안쪽에 두게 하며 어른을 의심하는 말을 쓰지 않는다.", "함께 들어온 아이가 더 있으면 남은 아이의 번호를 문을 열기 전에 알린다.", "다른 어른이 데리러 오면 들어올 때 적은 사람에게 전화로 물어 맞다고 한 뒤에만 연다.", "전화는 들어올 때 적은 번호로만 걸고 온 어른이 불러 준 번호로 걸지 않는다.", "전화를 받지 않으면 맞다고 여기지 않는다.", "아이에게 이 사람 아느냐고 묻는 것으로 끝내지 않는다.", "손목띠를 잃어버렸으면 들어올 때 적은 것으로 맞춘다.", "화면에 아이의 이름과 사진을 띄워 두지 않는다.", "사람 수와 번호는 앱이 넘긴다."],
      specs: [{ value: "번호가 다르면", label: "문을 열지 않음" }, { value: "전화를 받지 않으면", label: "맞다고 여기지 않음" }],
      a11y: ["아이 번호와 어른 번호, 같은지, 남은 아이 수를 이어 읽는다.", "다르면 바로 읽는다."],
      prompt: "보호자 맞추기(Guardian match): 아이 손목 번호, 어른 손목 번호, 맞음, 다름, 함께 온 아이 수, 아직 안 나온 아이, 미리 적은 다른 어른, 전화로 묻기, 신분증, 문, 기다림. 상태는 default, scanning, matched, different, sibling-left, other-adult, calling, confirmed, not-confirmed, no-band, left, failed, offline. 번호가 같을 때만 문을 연다.",
      source: 'mobile/GuardianMatch.tsx',
      Demo: GuardianMatchDemo,
    },
    {
      id: "child-search",
      name: "아이 찾기",
      english: "Child search",
      description: "찾는 동안 아이가 밖으로 나가지 않게 한다.",
      behavior: ["가장 먼저 나가는 문을 맡을 사람을 정하게 한다.", "문을 맡은 사람이 없으면 찾을 곳을 보이지 않는다.", "불이 났을 때 열려야 하는 문이라 잠그지 않고 사람이 서서 본다고 쓴다.", "옷과 신발은 본 것만 적고 짐작을 쓰지 않는다.", "찾을 곳은 다칠 수 있는 곳, 숨을 수 있는 곳 차례로 보이고 맡은 사람과 본 때를 남긴다.", "한 번 본 곳도 아이가 옮겨 다닐 수 있다고 쓴다.", "정한 시간이 되면 다른 일을 접고 112 전화를 가장 크게 보인다.", "그전에도 언제든 걸 수 있다.", "아이를 데려간 사람을 봤으면 기다리지 않고 바로 112를 보인다.", "안내 방송에는 아이 이름을 부르지 않는다.", "찾으면 보호자를 만난 뒤에만 문을 푼다.", "보호자를 탓하지 않는다.", "화면은 저절로 전화하지 않는다.", "시간은 앱이 넘긴다."],
      specs: [{ value: "문을 맡은 사람이 없으면", label: "찾기보다 문부터" }, { value: "정한 시간이 됐으면", label: "112를 가장 크게 보임" }],
      a11y: ["지금 할 일과 지난 시간, 아직 안 본 곳의 수를 이어 읽는다.", "시간이 되면 바로 읽는다."],
      prompt: "아이 찾기(Child search): 안 보인다는 말, 마지막으로 본 곳과 때, 옷과 신발, 문 막기, 찾을 곳, 맡은 사람, 본 곳, 지난 시간, 112, 찾음, 보호자와 만남, 문 열기. 상태는 default, told, doors-held, asking, searching, spot-seen, time-near, call-police, called, found, reunited, over, failed, offline. 문부터 맡기고 찾는다.",
      source: 'mobile/ChildSearch.tsx',
      Demo: ChildSearchDemo,
    },
    {
      id: "bump-watch",
      name: "머리 부딪힌 아이 보기",
      english: "Bump watch",
      description: "늦게 알아서 나빠지지 않게 한다.",
      behavior: ["위험한 표시를 하나씩 묻고 하나라도 있으면 다른 것을 건너뛰어 119를 보인다.", "잠이 들어 깨우기 어려움, 되풀이해 토함, 몸이 떨림, 말이나 걸음이 이상함, 달래지지 않는 울음을 묻는다.", "모르겠다는 답도 표시가 있는 것처럼 다룬다.", "머리와 목이 아프다고 하면 움직이지 않게 한다.", "표시가 없어도 다시 놀게 하지 않고 보호자를 부르게 한다.", "괜찮다고 정하지 않고 병원에 갈지는 보호자가 정하게 하며 볼 표시를 종이로 건넨다.", "약을 먹이라고 쓰지 않는다.", "울지 않으니 괜찮다고 쓰지 않는다.", "보호자가 올 때까지 정한 사이마다 다시 묻게 한다.", "적는 말은 본 것과 때만 쓰고 누구 탓인지 적지 않는다.", "화면은 저절로 전화하지 않는다.", "시간은 앱이 넘긴다."],
      specs: [{ value: "위험한 표시가 하나라도 있으면", label: "119부터 보임" }, { value: "표시가 없으면", label: "다시 놀게 하지 않고 보호자를 부름" }],
      a11y: ["물음과 답, 지금 할 일, 지난 시간을 이어 읽는다.", "위험한 표시가 있으면 바로 읽는다."],
      prompt: "머리 부딪힌 아이 보기(Bump watch): 부딪힌 때와 곳, 위험한 표시, 119, 놀이 멈추기, 보호자 부르기, 찬 찜질, 지켜본 시간, 다시 묻기, 알릴 종이, 적어 두기. 상태는 default, asking, danger, called, still, parent-told, watching, asked-again, changed, handed, failed, offline. 표시가 하나라도 있으면 119부터.",
      source: 'mobile/BumpWatch.tsx',
      Demo: BumpWatchDemo,
    },
    {
      id: "sick-clean",
      name: "토한 자리 치우기",
      english: "Sick clean",
      description: "다른 아이에게 옮기지 않게 한다.",
      behavior: ["아이를 먼저 돌보게 하고 자리를 막은 뒤에 치우기를 보인다.", "막은 넓이를 바닥 그림에 그리고 튄 데까지 넓게 잡는다.", "장갑과 마스크를 끼었다고 하기 전에는 다음으로 넘기지 않는다.", "마른 채로 쓸거나 빨아들이는 청소기를 쓰지 않게 한다.", "걷어 내고 씻은 다음에만 소독액을 보인다.", "소독액은 넣을 물과 약의 양을 함께 쓰고 다른 세제와 섞지 않으며 뿌리지 않고 적신 천으로 닦게 한다.", "젖은 채 둔 시간이 차기 전에는 물로 닦기를 보이지 않는다.", "볼풀에 토했으면 그 볼풀을 닫고 공 씻기로 넘긴다.", "봉투를 묶어 버리고 비누로 손을 씻은 뒤에만 다시 열기를 보인다.", "아이 이름이나 병 이름을 다른 손님에게 말하지 않는다.", "시간과 묽기는 앱이 넘긴다."],
      specs: [{ value: "볼풀에 토했으면", label: "볼풀을 닫고 공 씻기로" }, { value: "젖은 채 둔 시간이 안 찼으면", label: "다시 열지 않음" }],
      a11y: ["지금 할 일 하나와 남은 시간, 막은 자리를 이어 읽는다."],
      prompt: "토한 자리 치우기(Sick clean): 막은 자리, 넓이, 장갑과 마스크, 덮기, 걷어 내기, 씻기, 소독액 만들기, 젖은 채 두기, 물로 닦기, 말리기, 버리는 봉투, 손 씻기, 다시 열기, 아이 돌보기. 상태는 default, told, blocked, dressed, covered, removed, washed, mixed, waiting, rinsed, thrown, reopened, balls-near, failed, offline. 막고 걷어 낸 다음 소독한다.",
      source: 'mobile/SickClean.tsx',
      Demo: SickCleanDemo,
    },
    {
      id: "ball-wash",
      name: "볼풀 공 씻기",
      english: "Ball wash",
      description: "더러운 공이나 단단한 것이 섞이지 않게 한다.",
      behavior: ["공을 모두 꺼내고 바닥을 닦기 전에는 다시 넣기를 보이지 않는다.", "씻은 자루와 씻지 않은 자루를 같은 줄에 그리지 않고 글과 테두리로 나눈다.", "젖은 자루는 넣지 못한다.", "금이 가거나 눌린 공은 골라 버리고 그 수를 남긴다.", "바닥에서 나온 것은 종류를 고르게 하고 바늘이나 유리면 손으로 집지 않게 하며 볼풀을 그대로 닫아 둔다.", "동전 모양 건전지가 나오면 잃어버린 물건에 넣지 않고 아이가 삼켰는지 바로 알아보게 한다.", "넣은 수와 버린 수가 꺼낸 수와 다르면 그 수를 쓴다.", "냄새가 안 나니 깨끗하다고 쓰지 않는다.", "모두 넣기 전에는 문을 여는 단추를 두지 않는다.", "씻는 때와 말리는 시간은 앱이 넘긴다."],
      specs: [{ value: "바닥에서 날카로운 것이 나왔으면", label: "볼풀을 닫아 둠" }, { value: "자루가 젖었으면", label: "넣지 못함" }],
      a11y: ["자루마다 어디까지 했는지와 남은 자루 수, 바닥에서 나온 것을 이어 읽는다."],
      prompt: "볼풀 공 씻기(Ball wash): 볼풀, 공 자루, 꺼냄, 씻음, 말림, 넣음, 깨진 공, 바닥에서 나온 것, 바닥 닦기, 남은 자루, 닫아 둠, 다시 열기. 상태는 default, closed, taking-out, floor-found, floor-clean, washing, drying, wet, cracked, putting-back, count-short, reopened, failed, offline. 꺼내고 바닥부터 닦는다.",
      source: 'mobile/BallWash.tsx',
      Demo: BallWashDemo,
    },
    {
      id: "play-round",
      name: "놀이기구 아침 살피기",
      english: "Play round",
      description: "고장 난 기구에 아이가 오르지 않게 한다.",
      behavior: ["기구마다 볼 곳을 다 보기 전에는 괜찮다고 쓰지 못한다.", "모두 괜찮음을 한 번에 누르는 단추를 두지 않는다.", "하나라도 이상하면 그 기구를 닫고 줄로 막은 것을 본 뒤에 다음으로 간다.", "조심해서 쓰라는 종이를 붙이고 열어 두지 못한다.", "테이프로 감아 두는 것을 고쳤다고 하지 않는다.", "고친 뒤에는 고친 사람이 아닌 사람이 다시 봐야 열 수 있다.", "아직 안 본 기구가 있으면 문 열기를 감춘다.", "닫은 기구가 있어도 다른 기구는 열 수 있고 닫힌 곳을 손님에게 알리는 글을 함께 보인다.", "날마다 보는 것이 법에서 정한 검사를 대신하지 않는다고 쓴다.", "본 사람과 때를 남긴다.", "볼 곳과 때는 앱이 넘긴다."],
      specs: [{ value: "볼 곳이 하나라도 이상하면", label: "그 기구를 닫음" }, { value: "고친 사람과 다시 본 사람이 같으면", label: "열지 못함" }],
      a11y: ["기구 이름과 본 곳의 수, 이상한 곳, 닫혔는지를 이어 읽는다."],
      prompt: "놀이기구 아침 살피기(Play round): 놀이방 그림, 놀이기구, 볼 곳, 괜찮음, 이상함, 닫음, 막는 줄, 사진, 고치는 사람, 고친 뒤 다시 보기, 남은 기구, 열기. 상태는 default, not-seen, looking, fine, problem, closed, fixing, fixed, checked-again, all-seen, opened, failed, offline. 이상한 기구만 닫고 나머지를 연다.",
      source: 'mobile/PlayRound.tsx',
      Demo: PlayRoundDemo,
    },
    {
      id: "small-part",
      name: "작은 조각 재기",
      english: "Small part",
      description: "어린아이가 삼키지 않게 한다.",
      behavior: ["재는 통에 넣어 본 답만 받고 눈으로 어림한 크기를 받지 않는다.", "어떻게 눕혀도 통에 다 들어가면 어린아이 방에서 치우게 한다.", "통에 안 들어가도 끈이나 날카로운 데가 있는지 함께 묻는다.", "동전 모양 건전지와 센 자석은 재지 않고 바로 치우게 한다.", "건전지 뚜껑이 열려 있거나 수가 모자라면 아이가 삼켰는지부터 알아보게 한다.", "삼킨 것 같으면 다른 일을 건너뛰어 119를 보이고 아픈지 기다려 보게 하지 않으며 토하게 하지 않는다.", "숨을 못 쉬면 숨 막힘 차례로 넘긴다.", "짝이 맞는 조각 수가 모자라면 그 장난감을 다시 내놓지 않는다.", "부러진 장난감을 붙여서 내놓지 않는다.", "큰 아이 방으로 옮길 수 있는지 함께 보인다.", "통의 크기와 나이는 앱이 넘긴다."],
      specs: [{ value: "건전지나 자석이면", label: "재지 않고 바로 치움" }, { value: "삼킨 것 같으면", label: "기다리지 않고 119" }],
      a11y: ["조각과 통에 들어가는지, 둘 곳을 이어 읽는다.", "삼킨 것 같으면 바로 읽는다."],
      prompt: "작은 조각 재기(Small part): 재는 통, 조각, 통에 들어감, 안 들어감, 장난감, 놀이방 나이, 짝이 맞는 조각 수, 빠진 조각, 건전지, 자석, 치움, 삼킨 것 같음, 119. 상태는 default, picking, fits, too-big, broken, count-short, battery, magnet, swallowed, called, moved, thrown, failed, offline. 통에 들어가면 어린아이 방에서 치운다.",
      source: 'mobile/SmallPart.tsx',
      Demo: SmallPartDemo,
    },
  ],
} satisfies KitGroup;
