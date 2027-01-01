import type { KitGroup } from '../types';
import { Demo as StingerOutDemo } from './StingerOut';
import { Demo as SmokerOutDemo } from './SmokerOut';
import { Demo as QueenSeenDemo } from './QueenSeen';
import { Demo as MiteCountDemo } from './MiteCount';
import { Demo as HoneyRipeDemo } from './HoneyRipe';
import { Demo as StripDaysDemo } from './StripDays';
import { Demo as SwarmBoxDemo } from './SwarmBox';
import { Demo as BeeLossDemo } from './BeeLoss';

// 양봉장: WSDS 1.87.0 명세 예제.
export default {
  platform: 'mobile',
  group: '양봉장',
  order: 161,
  items: [
    {
      id: "stinger-out",
      name: "벌침 빼기",
      english: "Stinger out",
      description: "침을 그대로 둔 채 혼자 일하다 쓰러지는 일을 막는다.",
      behavior: ["맨 먼저 벌통에서 물러나며 침을 바로 긁어내게 한다.", "무엇으로 뺄지 고르느라 늦추지 않는다.", "다음에 숨이 찬지, 온몸에 두드러기가 났는지 묻고, 있거나 모르겠으면 전화하고 눕히게 한다.", "이 단추는 침을 빼기 전부터 마칠 때까지 늘 둔다.", "입 안이나 목이나 눈을 쏘였거나 여러 군데를 쏘였으면 증상이 없어도 병원으로 가게 한다.", "나머지는 정한 시간 동안 혼자 두지 않는다.", "지난 시간은 앱이 시계로 세어 넘기고, 더하고 빼는 단추는 고칠 때만 쓴다.", "정한 시간이 지나도 괜찮다고 하지 않고, 오늘 안에 다시 나타날 수 있다고 알린다.", "정한 시간은 앱이 넘긴다."],
      specs: [{ value: "숨이 차거나 모르면", label: "바로 119" }, { value: "입 안이나 목이면", label: "증상이 없어도 병원" }],
      a11y: ["지금 할 일, 지난 시간과 정한 시간, 전화했는지를 이어 읽는다."],
      prompt: "벌침 빼기(Stinger out): 쏘인 분, 벌침, 긁어내는 것, 쏘인 데, 지난 시간, 정한 시간, 주사기, 전화. 상태는 default, asking, asking-where, watching, time-passed, hospital, calling, pressing, ended, offline. 손톱이든 카드든 있는 것으로 바로 긁어낸다.",
      source: 'mobile/StingerOut.tsx',
      Demo: StingerOutDemo,
    },
    {
      id: "smoker-out",
      name: "훈연기 끄기",
      english: "Smoker out",
      description: "덜 꺼진 훈연기에서 마른 풀이나 차에 불이 옮겨붙는 일을 막는다.",
      behavior: ["훈연기가 땅이나 마른 풀 위에 있으면 먼저 쇠통에 옮기고 그 자리에 물을 붓게 한다.", "주둥이를 막고 정한 시간을 기다린다.", "시간이 지났다고 꺼졌다고 하지 않고, 손등을 가까이 대 보게 한다.", "아직 따뜻하면 시간을 처음부터 다시 센다.", "차가우면 재를 쇠통에 붓고 물로 적신 다음 뚜껑을 닫게 한다.", "불이 옮겨붙었다는 단추를 모든 단계에 둔다.", "누르면 사람부터 물러나 전화하게 하고, 불이 꺼진 다음에는 훈연기를 처음부터 다시 본다.", "지난 시간은 앱이 시계로 세고 정한 시간은 앱이 넘긴다."],
      specs: [{ value: "아직 따뜻하면", label: "시간을 처음부터 다시 셈" }, { value: "불이 옮겨붙으면", label: "사람부터 물러남" }],
      a11y: ["훈연기가 어디 있는지, 지난 시간과 정한 시간, 아직 따뜻한지를 이어 읽는다."],
      prompt: "훈연기 끄기(Smoker out): 훈연기, 주둥이, 마개, 쇠통, 재, 물, 지난 시간, 불. 상태는 default, on-grass, plugging, cooling, feeling, still-warm, wetting, packed, fire, offline. 쇠통 안에서 주둥이를 막는다.",
      source: 'mobile/SmokerOut.tsx',
      Demo: SmokerOutDemo,
    },
    {
      id: "queen-seen",
      name: "여왕벌 찾기",
      english: "Queen seen",
      description: "여왕벌을 찾느라 벌통을 오래 열어 두거나, 있는 벌통에 새 여왕벌을 넣는 일을 막는다.",
      behavior: ["판을 하나씩 들어 여왕벌이 보이는지, 알이 보이는지 고른다.", "어느 것이든 보이면 더 찾지 않고 덮게 한다.", "여왕벌이 붙은 판은 벌통 위에서 들고 천천히 제자리에 넣게 한다.", "한 칸에 알이 여러 개면 일벌이 낳은 것일 수 있어 새 여왕벌을 넣지 않게 한다.", "다 봐도 안 보이면 없다고 하지 않고, 병이 없는 다른 벌통에서 알이 든 판을 가져와 넣게 한다.", "정한 날이 지난 다음 그 판에 왕대를 지었는지 보고, 지었으면 여왕벌이 없는 것으로 본다.", "안 지었으면 있을 수 있다고만 말한다.", "지난 날은 앱이 세고 정한 날은 앱이 넘긴다."],
      specs: [{ value: "알이 보이면", label: "더 찾지 않고 덮음" }, { value: "다 봐도 안 보이면", label: "알이 든 판을 넣어 봄" }],
      a11y: ["본 판 수와 안 본 판 수, 본 것, 지난 날과 정한 날을 이어 읽는다."],
      prompt: "여왕벌 찾기(Queen seen): 벌집판, 여왕벌, 알, 본 판 수, 알이 든 판, 왕대, 지난 날. 상태는 default, looking, queen-found, one-egg, many-eggs, none-found, waiting, checking, no-queen, maybe-there, offline. 알이 보이면 바로 덮는다.",
      source: 'mobile/QueenSeen.tsx',
      Demo: QueenSeenDemo,
    },
    {
      id: "mite-count",
      name: "응애 세기",
      english: "Mite count",
      description: "여왕벌을 함께 흔들거나, 센 수를 그대로 기준과 견주는 일을 막는다.",
      behavior: ["판에 여왕벌이 없는지 먼저 묻는다.", "있거나 모르겠으면 그 판의 벌은 담지 않고 다른 판을 보게 한다.", "담은 다음에도 여왕벌이 들어갔다는 단추를 둔다.", "누르면 흔들지 말고 뚜껑을 열게 한다.", "떨어진 응애는 안 셈에서 시작하고, 센 다음에만 결과를 보인다.", "결과는 센 수를 일벌 수로 나누어 100마리당으로 바꾸어 보인다.", "정한 수보다 적으면 약을 치지 않고 다음에 다시 세게 하고, 정한 수가 되면 줄이는 일을 시작하게 한다.", "약은 꿀이 들어오는 때에 쓰지 않는다고 함께 말한다.", "잘못 셌으면 되돌아가 고친다.", "일벌 수와 정한 수는 앱이 넘긴다."],
      specs: [{ value: "여왕벌이 어디 있는지 모르면", label: "그 판의 벌은 안 담음" }, { value: "정한 수보다 적으면", label: "약을 치지 않고 다시 셈" }],
      a11y: ["센 응애 수, 일벌 수, 100마리당 수와 정한 수를 이어 읽는다."],
      prompt: "응애 세기(Mite count): 벌집판, 여왕벌, 일벌 통, 가루설탕, 떨어진 응애, 100마리당 수, 정한 수. 상태는 default, queen-here, filling, queen-inside, counting, under-limit, over-limit, offline. 여왕벌부터 찾아 따로 둔다.",
      source: 'mobile/MiteCount.tsx',
      Demo: MiteCountDemo,
    },
    {
      id: "honey-ripe",
      name: "꿀 수분 재기",
      english: "Honey ripe",
      description: "덜 익은 꿀이나 약이 든 벌통의 꿀을 떠서 섞는 일을 막는다.",
      behavior: ["벌통에 약이 들어 있거나 뺀 지 얼마 안 됐는지 먼저 묻고, 그렇거나 모르겠으면 수분을 재지 않고 꿀을 뜨지 않게 한다.", "수분계를 맞추고 꿀과 같은 데에 둔 다음 잰다.", "수분은 안 잼에서 시작하고, 판마다 처음부터 다시 잰다.", "정한 수분을 넘으면 벌통에 돌려놓게 한다.", "칸을 덮었다는 것만으로 익었다고 보지 않는다.", "눈금의 선이 흐리면 닦고 한 방울만 다시 올리게 한다.", "안 잰 판은 뜰 판에 넣지 않는다.", "앞 판을 잘못 쟀으면 처음부터 다시 잰다.", "판 수와 정한 수분은 앱이 넘긴다."],
      specs: [{ value: "약이 들었거나 모르면", label: "꿀을 뜨지 않음" }, { value: "정한 수분을 넘으면", label: "벌통에 돌려놓음" }],
      a11y: ["지금 재는 판과 남은 판, 잰 수분과 정한 수분, 뜰 판 수를 이어 읽는다."],
      prompt: "꿀 수분 재기(Honey ripe): 벌집판, 꿀 한 방울, 수분계, 잰 수분, 정한 수분, 뜰 판, 돌려놓을 판. 상태는 default, medicine-in, preparing, reading, blurry, too-wet, sorted, none-ready, offline. 판마다 한 방울씩 잰다.",
      source: 'mobile/HoneyRipe.tsx',
      Demo: HoneyRipeDemo,
    },
    {
      id: "strip-days",
      name: "약 스트립 날 세기",
      english: "Strip days",
      description: "약 스트립을 잊고 겨울까지 두거나, 약이 든 채 꿀을 받는 일을 막는다.",
      behavior: ["꿀 받을 통이 얹혀 있는지 먼저 묻고, 있으면 넣지 않게 한다.", "넣은 수는 안 셈에서 시작한다.", "지난 날이 가장 짧은 날보다 적으면 아직 빼지 않게 하고, 가장 긴 날을 넘으면 바로 빼게 한다.", "뺀 수가 넣은 수와 같아야 다 뺀 것으로 본다.", "하나가 안 보이면 바닥과 판 사이를 찾게 하고, 찾을 때까지 끝내지 않는다.", "다 뺀 다음에도 정한 날이 지나야 꿀 받을 통을 얹게 한다.", "그사이에 통을 얹었다는 단추를 둔다.", "누르면 그 꿀은 먹지도 팔지도 않게 따로 표시하게 하고, 하던 차례로 돌아간다.", "날은 앱이 달력으로 세고 정한 날은 앱이 넘긴다.", "약 봉투에 적힌 날이 먼저다."],
      specs: [{ value: "넣은 수와 뺀 수가 다르면", label: "끝내지 않음" }, { value: "꿀 받을 통이 있으면", label: "넣지 않음" }],
      a11y: ["지난 날과 정한 날, 넣은 수와 뺀 수, 꿀을 받을 수 있는지를 이어 읽는다."],
      prompt: "약 스트립 날 세기(Strip days): 벌통, 약 스트립, 꿀 받을 통, 넣은 수, 뺀 수, 지난 날, 가장 짧은 날과 가장 긴 날. 상태는 default, honey-box-on, placing, too-early, time-to-pull, overdue, pulling, one-missing, resting, rested, honey-marked, offline. 넣은 수를 세어 적어 둔다.",
      source: 'mobile/StripDays.tsx',
      Demo: StripDaysDemo,
    },
    {
      id: "swarm-box",
      name: "분봉 떼 담기",
      english: "Swarm box",
      description: "사다리 위에서 벌 떼를 털다 떨어지거나, 남은 벌을 두고 오는 일을 막는다.",
      behavior: ["사다리 없이 손이 닿는지 먼저 묻고, 높거나 전깃줄 가까이 있으면 담지 않고 사람만 물러나게 한다.", "땅 주인의 허락을 받고 둘레를 비운 다음 상자를 대고 한 번에 턴다.", "턴 다음에는 벌이 상자의 틈으로 들어가는지, 나뭇가지로 돌아가는지 보게 한다.", "돌아가면 여왕벌이 아직 밖에 있는 것으로 보고 다시 턴다.", "들어가면 저녁까지 그늘에 두었다가 다 들어간 다음에 옮긴다.", "어디서 온 떼인지 모르니 다른 벌통과 떨어진 데에 둔다.", "누가 쏘였다는 단추를 모든 단계에 둔다.", "누르면 숨이 찬지 묻고, 그렇거나 모르겠으면 전화하게 한다.", "돌아올 때는 하던 차례부터 잇는다.", "기다릴 주 수는 앱이 넘긴다."],
      specs: [{ value: "사다리가 있어야 닿으면", label: "담지 않음" }, { value: "벌이 가지로 돌아가면", label: "여왕벌이 밖에 있는 것으로 봄" }],
      a11y: ["지금 할 일, 벌이 어디로 가는지, 쏘인 분이 있는지를 이어 읽는다."],
      prompt: "분봉 떼 담기(Swarm box): 벌 떼, 나뭇가지, 상자, 틈, 벌통 자리, 둘레에 있는 분, 저녁. 상태는 default, too-high, clearing, shaking, watching-gap, going-back, waiting-dusk, set-apart, stung, ended, offline. 저녁까지 상자를 그 자리에 둔다.",
      source: 'mobile/SwarmBox.tsx',
      Demo: SwarmBoxDemo,
    },
    {
      id: "bee-loss",
      name: "벌이 한꺼번에 죽었을 때",
      english: "Bee loss",
      description: "죽은 벌을 쓸어 버려 까닭을 알 수 없게 되는 일을 막는다.",
      behavior: ["지금 약을 치고 있는지 먼저 묻고, 치고 있거나 약 냄새가 나거나 모르겠으면 사람부터 물러나게 한다.", "어지럽거나 토하는 분이 있다는 단추를 모든 단계에 둔다.", "누르면 옷을 벗기고 씻기며 전화하게 하고, 맡긴 다음에는 하던 차례로 돌아간다.", "벌통을 치우거나 열기 전에 사진을 찍게 한다.", "죽은 벌은 장갑을 끼고 담고, 담은 수는 안 셈에서 시작한다.", "정한 수만큼 없으면 있는 만큼 담고 적다고 적는다.", "담은 벌은 바로 얼리게 한다.", "알린 다음에는 보러 올 때까지 벌통을 치우지 않고 꿀도 뜨지 않게 한다.", "농약 때문이라고 정하지 않고, 누가 쳤는지 탓하는 말을 쓰지 않는다.", "정한 수와 알릴 데는 앱이 넘긴다."],
      specs: [{ value: "치우기 전에", label: "사진부터 찍음" }, { value: "담은 벌은", label: "바로 얼림" }],
      a11y: ["찍은 사진과 남은 사진의 수, 담은 수와 정한 수, 얼렸는지, 알렸는지를 이어 읽는다."],
      prompt: "벌이 한꺼번에 죽었을 때(Bee loss): 벌통 앞, 죽은 벌, 사진, 담은 수, 정한 수, 얼음, 알린 데, 쓰러진 분. 상태는 default, sick-person, spraying, taking-photos, gathering, few-bees, freezing, reporting, keeping, visited, offline. 치우기 전에 사진부터 찍는다.",
      source: 'mobile/BeeLoss.tsx',
      Demo: BeeLossDemo,
    },
  ],
} satisfies KitGroup;
