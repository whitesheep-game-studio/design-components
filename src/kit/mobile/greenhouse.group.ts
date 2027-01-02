import type { KitGroup } from '../types';
import { Demo as HotHouseDemo } from './HotHouse';
import { Demo as HeaterFumeDemo } from './HeaterFume';
import { Demo as SnowRoofDemo } from './SnowRoof';
import { Demo as WindTieDemo } from './WindTie';
import { Demo as FrostNightDemo } from './FrostNight';
import { Demo as FeedMixDemo } from './FeedMix';
import { Demo as BeeShutDemo } from './BeeShut';
import { Demo as RollMotorDemo } from './RollMotor';

// 비닐하우스: WSDS 1.89.0 명세 예제.
export default {
  platform: 'mobile',
  group: '비닐하우스',
  order: 163,
  items: [
    {
      id: "hot-house",
      name: "하우스 더위",
      english: "Hot house",
      description: "더운 하우스에서 쉬지 않고 일하다 쓰러지는 일을 막는다.",
      behavior: ["안 온도는 안 잼에서 시작하고, 재기 전에는 들어가기를 누를 수 없다.", "정한 온도 이상이면 나눠서 일하게 하고 몇 분 일하고 몇 분 쉴지 보인다.", "정한 시간이 되면 나와서 쉬게 하고, 정한 만큼 쉬어야 다시 잰다.", "어지럽다는 단추는 재기 전에도 누를 수 있다.", "누르면 데리고 나와 이름을 부르고, 또렷이 대답하면 식히고 아니거나 모르겠으면 전화한다.", "전화할 때는 마실 것을 주지 않게 한다.", "식혔던 날은 더 일하지 않게 한다.", "숨을 안 쉬면 가슴을 누르게 한다.", "온도, 시간과 번호는 앱이 넘긴다."],
      specs: [{ value: "정한 시간이 되면", label: "나와서 쉼" }, { value: "대답이 또렷하지 않으면", label: "마실 것을 안 줌" }],
      a11y: ["안 온도, 일한 시간과 쉰 시간, 정한 시간을 이어 읽는다."],
      prompt: "하우스 더위(Hot house): 하우스, 온도계, 일한 시간, 쉰 시간, 어지러운 분, 전화. 상태는 default, over-limit, measured, working, time-to-rest, resting, asking-answer, cooling, calling, pressing, done, stopped, handed-over, offline. 어지러우면 재던 것을 멈추고 나온다.",
      source: 'mobile/HotHouse.tsx',
      Demo: HotHouseDemo,
    },
    {
      id: "heater-fume",
      name: "온풍기 가스",
      english: "Heater fume",
      description: "일산화탄소가 찬 하우스에 끄러 들어가다 함께 쓰러지는 일을 막는다.",
      behavior: ["켜기 전에 굴뚝, 바람이 들어올 틈, 경보기를 다 봐야 켤 수 있다.", "경보가 울리거나 머리가 아프면 모두 나오게 하고, 끄거나 물건을 챙기러 들어가지 않게 한다.", "안에 사람이 남았으면 들어가지 말고 전화하게 한다.", "나온 다음 한 분씩 몸이 어떤지 묻고, 머리가 아프거나 어지럽거나 쓰러졌으면 전화한다.", "가스를 재고 기사가 온풍기를 본 다음에만 다시 켠다.", "구급대에 맡긴 다음에도, 숨을 잘 쉬어 지켜본 다음에도 나온 다른 분의 몸을 차례로 묻는다.", "다 묻고 가스를 빼는 동안에도 머리가 아프다는 단추를 둔다.", "아직이면 쓰지 않는다고 써 붙이게 한다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "경보가 울리면", label: "아무도 안 들어감" }, { value: "기사가 본 다음", label: "다시 켬" }],
      a11y: ["본 것과 남은 것의 수, 모두 나왔는지, 들어가도 되는지를 이어 읽는다."],
      prompt: "온풍기 가스(Heater fume): 하우스, 온풍기, 굴뚝, 경보기, 나온 분들, 안에 남은 분, 전화. 상태는 default, checking, all-seen, running, everyone-out, someone-inside, asking-body, calling, pressing, airing, closed, off, offline. 경보가 울리면 모두 나온다.",
      source: 'mobile/HeaterFume.tsx',
      Demo: HeaterFumeDemo,
    },
    {
      id: "snow-roof",
      name: "눈 쌓인 지붕",
      english: "Snow roof",
      description: "눈을 치우거나 비닐을 찢으러 갔다가 무너진 하우스에 묻히는 일을 막는다.",
      behavior: ["안에 있는 분부터 모두 나오게 한다.", "밖에서 봐서 삐걱거리거나 휘었거나 모르겠으면 가까이 가지 않고 전화하게 한다.", "휘었는지 모르겠다고 한 것은 다 쓴 뒤에도 기억해서 볼 줄 아는 분이 보게 한다.", "아니면 안쪽 커튼과 비닐을 열고 온풍기를 켠 다음 바로 나오게 한다.", "눈은 밖에서 긴 막대로 쓸고 지붕에 올라가지 않는다.", "삐걱거린다는 단추와 안에 못 나온 분이 있다는 단추를 하는 동안 늘 둔다.", "전화했거나 구급대에 맡긴 하우스는 볼 줄 아는 분이 볼 때까지 들어가지 않는다.", "누가 다쳤다는 단추를 모든 단계에 둔다.", "번호는 앱이 넘긴다."],
      specs: [{ value: "사람부터", label: "모두 나옴" }, { value: "휘었거나 모르면", label: "가까이 안 감" }],
      a11y: ["사람이 모두 나왔는지, 지붕이 휘었는지, 한 것과 남은 것의 수를 이어 읽는다."],
      prompt: "눈 쌓인 지붕(Snow roof): 하우스, 지붕의 눈, 기둥, 온풍기, 안쪽 커튼, 긴 막대, 안에 남은 분. 상태는 default, looking, sagging, melting, all-done, sweeping, trapped, kept-shut, cleared, hurt, offline. 휘었으면 떨어져서 전화한다.",
      source: 'mobile/SnowRoof.tsx',
      Demo: SnowRoofDemo,
    },
    {
      id: "wind-tie",
      name: "강풍 전에 묶기",
      english: "Wind tie",
      description: "부는 바람 속에서 비닐을 잡거나 지붕에 오르다 다치는 일을 막는다.",
      behavior: ["벌써 세게 부는지 먼저 묻고, 그렇거나 모르겠으면 묶으러 나가지 않게 한다.", "아니면 볼 것을 다 해야 끝난다.", "묶는 동안과 기다리는 동안 바람이 세졌다는 단추와 비닐이 날린다는 단추를 둔다.", "세지면 남은 것을 두고 튼튼한 건물로 가게 한다.", "날리는 비닐은 잡으러 가지 않는다.", "전깃줄에 걸렸으면 다가가지 않고 전화하게 하고, 전화했다고 누른 때만 알렸다고 한다.", "비닐이 한번 날렸으면 \"잘못 눌렀어요\"를 두지 않고, 전깃줄에 걸렸던 것은 돌아보고 끝날 때까지 기억해서 그 둘레에 가지 않게 한다.", "바람이 지나가면 밖에서 먼저 돌아보고, 휘었으면 들어가지 않는다.", "누가 다쳤다는 단추를 모든 단계에 둔다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "불기 시작하면", label: "건물로 감" }, { value: "전깃줄에 걸리면", label: "다가가지 않음" }],
      a11y: ["한 것과 남은 것의 수, 밖에 나가도 되는지를 이어 읽는다."],
      prompt: "강풍 전에 묶기(Wind tie): 하우스, 끈, 창과 문, 환풍기, 날아갈 물건, 비닐, 전깃줄. 상태는 default, tying, all-tied, waiting, strong-wind, film-flying, on-power-line, looking-around, bent, done, hurt, offline. 불기 시작하면 남은 것을 둔다.",
      source: 'mobile/WindTie.tsx',
      Demo: WindTieDemo,
    },
    {
      id: "frost-night",
      name: "난방이 멈춘 밤",
      english: "Frost night",
      description: "추운 밤에 급하다고 하우스 안에서 숯이나 불을 피우다 쓰러지는 일을 막는다.",
      behavior: ["전등도 꺼졌는지 먼저 묻는다.", "온풍기는 기름과 단추만 보고 뜯지 않게 한다.", "안 켜지면 창과 문을 닫고 커튼을 치고 작물을 덮게 한다.", "온도는 안 잼에서 시작하고, 정한 온도 아래면 덮개를 더하거나 굴뚝 있는 온풍기를 빌리게 한다.", "덮개를 더한 다음에는 온도를 비우고 다시 재게 한다.", "영하 온도도 넣을 수 있다.", "숯이나 불을 피우려 한다는 단추를 켜질 때까지 둔다.", "누르면 안에서 피우지 않는 까닭을 말하고, 이미 피웠으면 모두 나오게 한다.", "머리가 아프거나 쓰러졌으면 전화한다.", "숨을 안 쉬면 가슴을 누르게 한다.", "정한 온도, 볼 것과 번호는 앱이 넘긴다.", "한 분을 구급대에 맡긴 다음에는 남은 분이 모두 나왔는지부터 다시 본다."],
      specs: [{ value: "안 잰 온도는", label: "안 잼으로 보임" }, { value: "숯과 불은", label: "안에서 안 피움" }],
      a11y: ["무엇이 꺼졌는지, 작물 곁의 온도, 정한 온도 아래인지를 이어 읽는다."],
      prompt: "난방이 멈춘 밤(Frost night): 하우스, 전등, 온풍기, 안쪽 커튼, 작은 터널, 온도계, 불. 상태는 default, power-out, heater-out, covering, not-measured, below-limit, holding, heat-back, fire-wanted, everyone-out, calling, pressing, morning, offline. 덮고 지켜본다.",
      source: 'mobile/FrostNight.tsx',
      Demo: FrostNightDemo,
    },
    {
      id: "feed-mix",
      name: "양액 섞기",
      english: "Feed mix",
      description: "진한 액끼리 섞여 굳거나, 산이 튀어 눈을 다치는 일을 막는다.",
      behavior: ["눈과 손을 가리고 씻을 물을 둬야 시작한다.", "A액은 A통, B액은 B통에 넣고, 섞였으면 그 통을 쓰지 않는다.", "EC를 먼저 맞추고 그다음 pH를 본다.", "낮으면 A액과 B액을 같은 만큼 더하고, 높으면 물을 더한다.", "더한 다음에는 저어서 다시 잰다.", "pH가 높으면 물에 산을 조금씩 넣고, 산에 물을 붓지 않게 한다.", "튀었다는 단추를 모든 단계에 둔다.", "누르면 정한 시간 동안 씻고 병원에 가게 한다.", "숨이 답답하거나 삼켰으면 씻는 동안에도 바로 전화하고, 쓰러지면 숨을 보고 안 쉬면 가슴을 누르게 한다.", "돌아오면 하던 차례로 간다.", "정한 범위와 시간은 앱이 넘긴다."],
      specs: [{ value: "EC 다음", label: "pH를 봄" }, { value: "튀면", label: "섞던 것을 두고 씻음" }],
      a11y: ["지금 재는 것과 정한 범위, 씻은 시간을 이어 읽는다."],
      prompt: "양액 섞기(Feed mix): 보안경, 장갑, A통과 B통, 섞는 통, EC, pH, 산, 씻는 물. 상태는 default, covering-eyes, filling, mixed-up, measuring-ec, ec-low, ec-high, measuring-ph, ph-low, ph-high, ready, rinsing, rinsed, hospital, calling, pressing, offline. 튀면 먼저 씻는다.",
      source: 'mobile/FeedMix.tsx',
      Demo: FeedMixDemo,
    },
    {
      id: "bee-shut",
      name: "약 치기 전 벌통",
      english: "Bee shut",
      description: "약이 남은 하우스에 벌을 들여 벌이 죽는 일을 막는다.",
      behavior: ["떼어 놓을 날은 안 봄에서 시작하고, 봉지에서 읽어 넣어야 시작한다.", "벌이 있으면 쓰지 말라고 적힌 약은 다른 약을 찾게 한다.", "해 지기 전에 들어오는 쪽만 열고, 아직 밖에 많으면 약을 치지 않게 한다.", "옮긴 다음 약을 쳤다고 누르면 그날부터 세고, 옮긴 날부터 세지 않는다.", "약을 또 쳤거나 모르겠으면 봉지의 날수를 다시 읽고 처음부터 센다.", "정한 날이 지나도 고인 물이나 젖은 잎이 있으면 들이지 않는다.", "쏘였다는 단추를 벌통을 다루는 동안 늘 둔다.", "숨이 답답하거나 얼굴이 부으면 전화하고, 쏘인 데만 아프면 한동안 곁에 있게 한다.", "보고 나면 하던 차례로 돌아간다.", "날수를 미리 넣어 두지 않는다."],
      specs: [{ value: "날수는", label: "봉지에서 읽음" }, { value: "젖은 데가 있으면", label: "안 들임" }],
      a11y: ["떼어 놓을 날과 지난 날, 벌이 들어왔는지를 이어 읽는다."],
      prompt: "약 치기 전 벌통(Bee shut): 벌통, 입구, 벌, 약 봉지, 떼어 놓을 날, 지난 날, 쏘인 분. 상태는 default, label-read, other-spray, closing, still-out, moving, away, sprayed, sprayed-again, time-to-return, looking-wet, drying, back-in-place, open, stung, watching, calling, pressing, offline. 봉지에 적힌 날을 센다.",
      source: 'mobile/BeeShut.tsx',
      Demo: BeeShutDemo,
    },
    {
      id: "roll-motor",
      name: "비닐 개폐기",
      english: "Roll motor",
      description: "도는 축에 소매나 손이 말려 들어가는 일을 막는다.",
      behavior: ["누르기 전에 소매와 목수건, 머리를 묶게 한다.", "비닐이 걸리면 단추, 차단기, 자물쇠를 차례로 하고 눌러서 안 도는지 봐야 만질 수 있다.", "축이 움직이면 처음부터 다시 한다.", "다 고치면 모두 물러나고, 자물쇠는 건 분만 푼다.", "말려 들어갔다는 단추를 모든 단계에 둔다.", "누르면 전원부터 끄고, 잡아당기거나 거꾸로 돌리지 않게 한다.", "\"잘못 봤어요\"는 전원을 끊기 전에만 두고, 사람이 말려 들어간 다음에는 두지 않는다.", "아프거나 안 빠지면 전화하고, 숨을 안 쉬면 가슴을 누르게 한다.", "맡긴 다음에는 전원을 끊는 차례로 돌아간다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "만지기 전에", label: "전원을 끊음" }, { value: "자물쇠는", label: "건 분만 풂" }],
      a11y: ["전원을 끊었는지, 한 것과 남은 것의 수, 만져도 되는지를 이어 읽는다."],
      prompt: "비닐 개폐기(Roll motor): 개폐기, 도는 축, 비닐, 차단기, 자물쇠와 이름표, 말려 들어간 분. 상태는 default, cutting-power, locked, fixing, stepping-back, caught, looking-body, calling, pressing, open, offline. 눌러 봐서 안 돌 때 만진다.",
      source: 'mobile/RollMotor.tsx',
      Demo: RollMotorDemo,
    },
  ],
} satisfies KitGroup;
