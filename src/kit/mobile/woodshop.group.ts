import type { KitGroup } from '../types';
import { Demo as SawReadyDemo } from './SawReady';
import { Demo as BladeSwapDemo } from './BladeSwap';
import { Demo as FingerLostDemo } from './FingerLost';
import { Demo as DustBinDemo } from './DustBin';
import { Demo as OilRagDemo } from './OilRag';
import { Demo as OldWoodDemo } from './OldWood';
import { Demo as WoodDryDemo } from './WoodDry';
import { Demo as SprayRoomDemo } from './SprayRoom';

// 목공소: WSDS 1.92.0 명세 예제.
export default {
  platform: 'mobile',
  group: '목공소',
  order: 166,
  items: [
    {
      id: "saw-ready",
      name: "테이블쏘",
      english: "Saw ready",
      description: "좁은 나무를 손으로 밀다 베이거나, 튄 나무에 맞는 일을 막는다.",
      behavior: ["폭은 안 잼에서 시작하고, 재기 전에는 다음으로 갈 수 없다.", "정한 폭보다 좁으면 밀대로 밀게 하고, 넓어도 끝부분은 밀대로 밀게 한다.", "덮개와 쪼갬날, 벗은 장갑과 여민 옷, 밀대, 톱날 앞뒤에 선 분을 다 봐야 켠다.", "자를 때는 톱날 옆으로 비켜서고 나무를 뒤로 빼지 않는다.", "다 자르면 톱날이 멈출 때까지 기다린다.", "끼었으면 나무를 잡은 채 톱부터 끄고, 멈춘 다음 처음 볼 것부터 다시 본다.", "나무가 튀었으면 맞은 분이 있는지 묻는다.", "베였거나 맞았다는 단추는 재기 전부터 마친 다음까지 둔다.", "누르면 톱을 끄고 세게 누르게 하며, 피가 멈춰도 그날 병원에 가게 한다.", "안 멈추거나 손가락이 잘렸거나 모르겠으면 전화한다.", "숨을 안 쉬면 가슴을 누르게 한다.", "다친 다음에는 톱을 다시 본 뒤에 쓴다.", "폭, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "좁은 나무는", label: "밀대로 밂" }, { value: "나무가 끼면", label: "톱부터 끔" }],
      a11y: ["잰 폭, 밀대로 밀어야 하는지, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "테이블쏘(Saw ready): 톱날, 덮개, 쪼갬날, 기준대, 나무 폭, 밀대, 비켜선 분, 다친 손, 전화. 상태는 default, narrow, wide-enough, checking, all-seen, cutting, stopping, stuck, flew-back, bleeding, hospital, not-used, calling, pressing, closed, offline. 끼면 톱부터 끈다.",
      source: 'mobile/SawReady.tsx',
      Demo: SawReadyDemo,
    },
    {
      id: "blade-swap",
      name: "톱날 바꾸기",
      english: "Blade swap",
      description: "바꾸는 동안 톱이 켜져 베이거나, 거꾸로 끼운 톱날이나 금이 간 톱날이 깨지는 일을 막는다.",
      behavior: ["코드를 뽑고, 톱날이 멈추고, 새 톱날이 이 톱에 맞고, 금이 없어야 바꾸기로 간다.", "이때 전기를 끊었다고 앱에 전한다.", "톱날과 톱의 화살표를 맞춰 끼운다.", "코드를 뽑은 채 손으로 돌려 보고, 닿거나 흔들리거나 모르겠으면 다시 끼운다.", "아니라고 해야 전기를 다시 이었다고 전하고, 옆에 서서 빈 채로 켜 본다.", "떨거나 소리가 이상하거나 모르겠으면 코드를 뽑고 처음부터 다시 본다.", "금이 갔거나 이가 빠졌다는 단추를 바꾸는 동안 두고, 누르면 그 톱날을 다시 쓰지 않게 한다.", "베였다는 단추는 모든 차례에 둔다.", "누르면 세게 누르게 하고, 피가 멈춰도 그날 병원에 가게 한다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "톱날을 빼기 전", label: "코드를 뽑음" }, { value: "금이 간 톱날은", label: "다시 안 씀" }],
      a11y: ["한 것과 남은 것의 수, 톱날에 손대도 되는지를 이어 읽는다."],
      prompt: "톱날 바꾸기(Blade swap): 톱날, 도는 방향 화살표, 뽑은 코드, 덮개, 금, 다친 손, 전화. 상태는 default, preparing, can-remove, fitting, turning-by-hand, running-empty, shaking, cracked, bleeding, hospital, not-used, calling, pressing, closed, offline. 손으로 먼저 돌려 본다.",
      source: 'mobile/BladeSwap.tsx',
      Demo: BladeSwapDemo,
    },
    {
      id: "finger-lost",
      name: "손가락이 잘렸을 때",
      english: "Finger lost",
      description: "손가락을 얼음에 바로 넣어 못 붙이게 되거나, 찾느라 피를 막지 못하거나, 사람만 보내고 손가락을 두고 오는 일을 막는다.",
      behavior: ["첫 화면은 묻지 않고 세게 누르게 한다.", "그다음에 전화하고 손가락을 찾는다.", "기계 전기를 끊은 다음에 손을 넣게 한다.", "촉촉한 거즈, 막은 봉지, 얼음물 봉지, 이름과 시간을 다 해야 다음으로 간다.", "얼음이나 물에 바로 넣었다는 단추를 두고, 누르면 꺼내서 다시 싸게 한다.", "못 찾아도 기다리기로 갈 수 있고, 나중에 찾으면 이어서 싼다.", "피가 안 멈추면 첫 천을 떼지 않고 더 세게 누른다.", "얼굴이 하얗거나 쓰러졌으면 숨을 본다.", "숨을 안 쉬면 가슴을 누르게 한다.", "구조대에 맡긴 다음에는 손가락도 함께 보냈는지 꼭 묻는다.", "안 보냈거나 못 찾았으면 찾아서 그 병원에 가져다주게 하고, 병원에서 그만 찾아도 된다고 한 때만 그만둔다.", "베이기만 했으면 그날 병원에 가게 한다.", "몇 시간 안에 붙일 수 있는지는 쓰지 않는다.", "번호와 할 것은 앱이 넘긴다."],
      specs: [{ value: "손가락은", label: "얼음에 안 닿게" }, { value: "구급차가 떠나면", label: "함께 보냈는지 물음" }],
      a11y: ["지금 할 일 하나, 한 것과 남은 것의 수, 손가락을 보냈는지를 이어 읽는다."],
      prompt: "손가락이 잘렸을 때(Finger lost): 다친 손, 누르는 천, 전화, 잘린 손가락, 거즈, 작은 봉지, 얼음물 봉지, 구급차. 상태는 default, calling-first, looking-for-finger, packing, packed, touched-ice, waiting, still-bleeding, asking-if-sent, bringing-it, only-cut, calling, pressing, closed, offline. 봉지를 얼음물 봉지에 넣는다.",
      source: 'mobile/FingerLost.tsx',
      Demo: FingerLostDemo,
    },
    {
      id: "dust-bin",
      name: "집진기 통",
      english: "Dust bin",
      description: "톱밥 속 불씨가 번지거나, 통을 열어 확 타오르는 일을 막는다.",
      behavior: ["찬 정도는 안 잼에서 시작하고, 보기 전에는 켤 수 없다.", "정한 만큼 찼으면 켜기를 없애고 먼저 비우게 한다.", "기계가 모두 멈추고, 연기가 없고, 가까이에 불이 없고, 마스크를 써야 통을 연다.", "톱밥은 뚜껑 있는 쇠통에 담아 밖에 둔다.", "일을 마치면 바닥과 선반에 톱밥이 남았는지 묻고, 남았거나 모르겠으면 불어 내지 않고 빨아들인 다음 다시 본다.", "연기, 불꽃, 탄 냄새가 난다는 단추를 모든 차례에 둔다.", "누르면 통을 열지 않고 정지 단추를 누르며 모두 나가고, 밖에서 전화한다.", "다친 분을 맡긴 다음에도 소방대가 다 꺼졌다고 할 때까지 그 차례에 머문다.", "그 뒤에는 기사가 본 다음에 쓴다.", "숨을 안 쉬면 가슴을 누르게 한다.", "정한 만큼, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "정한 만큼 차면", label: "먼저 비움" }, { value: "연기가 나면", label: "안 열고 나감" }],
      a11y: ["찬 정도, 먼저 비워야 하는지, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "집진기 통(Dust bin): 집진기, 통, 찬 정도, 톱밥, 쇠통, 연기, 밖에 선 분들, 전화. 상태는 default, can-use, full, running, checking, can-open, taking-out, checking-floor, vacuuming, smoking, everyone-out, not-used, calling, pressing, closed, offline. 연기가 나면 열지 않고 나간다.",
      source: 'mobile/DustBin.tsx',
      Demo: DustBinDemo,
    },
    {
      id: "oil-rag",
      name: "기름 묻은 걸레",
      english: "Oil rag",
      description: "뭉쳐 둔 걸레가 스스로 뜨거워져 밤에 불이 나는 일을 막는다.",
      behavior: ["마르면 굳는 기름인지 묻고, 그렇거나 모르겠으면 펴서 말린다.", "한 장씩 펴고, 밖에서 벽과 떨어뜨리고, 햇볕과 불에서 떼고, 뭉치지 않게 눌러야 시간을 센다.", "정한 시간이 지나도 말랐다고 하지 않고 만져 보게 한다.", "모두 뻣뻣해야 물과 세제를 채운 쇠통에 담근다.", "물렁한 것이 있거나 모르겠으면 다시 펴는 것부터 한다.", "뭉쳐 두었거나 쓰레기통에 있다는 단추를 두고, 만지지 않고 연기, 냄새, 더운지를 보게 한다.", "덥거나 연기가 나거나 모르겠으면 옮기거나 헤치지 않고 모두 나가 전화한다.", "다친 분을 맡긴 다음에도 소방대가 꺼졌다고 할 때까지 그 차례에 머물고, 그 뒤에는 다른 걸레도 찾게 한다.", "숨을 안 쉬면 가슴을 누르게 한다.", "시간, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "기름을 모르면", label: "펴서 말림" }, { value: "뭉치가 더우면", label: "안 건드리고 나감" }],
      a11y: ["편 것과 남은 것의 수, 말린 시간과 정한 시간, 지금 할 일을 이어 읽는다."],
      prompt: "기름 묻은 걸레(Oil rag): 기름통, 걸레, 빨랫줄, 말린 시간, 물을 채운 쇠통, 연기, 전화. 상태는 default, other-oil, spreading, all-spread, drying, feel-them, soaking, heap-found, warm-heap, everyone-out, looking-for-others, calling, pressing, closed, offline. 한 장씩 펴서 말린다.",
      source: 'mobile/OilRag.tsx',
      Demo: OilRagDemo,
    },
    {
      id: "old-wood",
      name: "헌 나무",
      english: "Old wood",
      description: "납이 든 칠이나 약 먹인 나무를 갈아 마시거나, 톱날이 못에 부딪혀 튀는 일을 막는다.",
      behavior: ["칠했거나 푸르스름하거나 약 냄새가 나거나 모르겠으면 갈지 않고 검사부터 한다.", "나왔거나 모르겠으면 그 나무를 자르거나 태우지 않는다.", "금속이 잡힌 곳은 안 잼에서 시작하고, 0군데는 재서 나온 수일 때만 쓴다.", "잡힌 곳을 다 빼야 다시 훑고, 아무것도 안 잡혀도 반대쪽에서 한 번 더 훑는다.", "또 울리거나 모르겠으면 그 자리를 표시하고 톱이 안 지나가게 한다.", "흙을 털고 보안경과 마스크를 써야 자른다.", "불꽃이나 쇳소리가 나면 톱을 끄고 다시 훑는다.", "못에 찔렸다는 단추는 모든 차례에 두고, 병원에서 파상풍 주사를 물어보게 한다.", "눈에 들어갔으면 비비지 않고, 박혔거나 많이 아프거나 모르겠으면 빼지 않고 병원에 간다.", "아니면 물로 씻고, 그래도 아프면 병원에 간다.", "숨을 안 쉬면 가슴을 누르게 한다.", "볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "칠을 모르면", label: "갈기 전에 검사" }, { value: "눈에 박히면", label: "빼지 않고 병원" }],
      a11y: ["금속이 잡힌 곳과 뺀 곳의 수, 잘라도 되는지를 이어 읽는다."],
      prompt: "헌 나무(Old wood): 헌 나무, 칠, 금속 탐지기, 못, 뺀 수, 표시, 보안경, 눈, 다친 발, 전화. 상태는 default, asking-paint, testing, do-not-use, scanning, metal-found, none-found, pulling, all-pulled, marked, scanning-again, before-sawing, sawing, sparked, poked, something-in-eye, rinsing-eye, hospital, calling, pressing, closed, offline. 다 뺀 다음 한 번 더 훑는다.",
      source: 'mobile/OldWood.tsx',
      Demo: OldWoodDemo,
    },
    {
      id: "wood-dry",
      name: "나무 수분",
      english: "Wood dry",
      description: "덜 마른 나무로 만든 가구가 벌어지고 휘거나, 쌓아 둔 나무에 깔리는 일을 막는다.",
      behavior: ["수분은 안 잼에서 시작하고, 재기 전에는 만들기로 갈 수 없다.", "정한 수보다 많거나 적으면 만들기를 없애고 더 두게 한다.", "막대를 끼우고, 바닥과 벽에서 떼고, 낮게 쌓아 묶어야 날을 센다.", "정한 날이 지나도 말랐다고 하지 않고 처음부터 다시 재게 한다.", "만들 때는 늘고 줄 자리를 남긴다.", "휘었거나 틈이 생겼으면 억지로 펴지 않고 다시 잰다.", "쌓은 나무가 넘어졌다는 단추를 모든 차례에 둔다.", "누르면 깔린 분이 있는지 묻고, 그렇거나 모르겠으면 전화한다.", "한 분을 맡긴 다음에도 다른 분이 깔렸는지 다시 묻는다.", "숨을 안 쉬면 가슴을 누르게 한다.", "두 수분, 날수, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "수분을 안 재면", label: "만들기 못 누름" }, { value: "쌓은 것이 넘어지면", label: "깔린 분부터 물음" }],
      a11y: ["잰 수분, 만들어도 되는지, 쌓아 둔 날과 정한 날을 이어 읽는다."],
      prompt: "나무 수분(Wood dry): 나무, 수분계, 잰 수분, 사이에 끼운 막대, 쌓아 둔 날, 탁자, 넘어진 나무, 전화. 상태는 default, too-wet, too-dry, fits, stacking, stacked, resting, measure-again, building, warped, stack-fell, calling, pressing, closed, offline. 날이 지나도 다시 잰다.",
      source: 'mobile/WoodDry.tsx',
      Demo: WoodDryDemo,
    },
    {
      id: "spray-room",
      name: "칠 뿌리는 방",
      english: "Spray room",
      description: "방에 찬 칠 기운에 불이 붙거나, 쓰러진 분을 구하러 들어간 분까지 쓰러지는 일을 막는다.",
      behavior: ["공기를 밖으로 빼지 않거나 모르겠으면 뿌리지 않고 방을 옮기거나 붓으로 바르는 칠을 고른다.", "불씨, 환풍기와 전등, 접지선, 마스크를 다 봐야 뿌린다.", "다 뿌리면 환풍기를 켠 채 나가 있고, 정한 시간이 돼야 들어간다.", "환풍기가 멈췄거나 냄새가 세면 스위치를 만지지 않고 나가고, 전기는 밖에서 끊는다.", "불이 붙었으면 모두 나가 밖에서 전화하며, 다친 분을 맡긴 다음에도 소방대가 꺼졌다고 할 때까지 그 차례에 머문다.", "어지럽다는 단추를 모든 일하는 차례에 두고, 누르면 총을 가지러 돌아가지 않고 나가게 한다.", "나아져도 그날은 뿌리지 않는다.", "더 아프거나 그대로거나 모르겠으면 전화한다.", "방 안에 쓰러진 분이 있으면 들어가지 않고 전화한다.", "숨을 안 쉬면 가슴을 누르게 한다.", "시간, 볼 것과 번호는 앱이 넘긴다."],
      specs: [{ value: "막힌 방이면", label: "안 뿌림" }, { value: "뿌린 다음에도", label: "환풍기를 켜 둠" }],
      a11y: ["뿌려도 되는 방인지, 본 것과 남은 것의 수, 환풍기를 켜 둔 시간을 이어 읽는다."],
      prompt: "칠 뿌리는 방(Spray room): 방, 환풍기, 스프레이건, 접지선, 지난 시간, 불, 쓰러진 분, 전화. 상태는 default, closed-room, preparing, all-ready, spraying, airing, can-enter, fan-stopped, on-fire, not-used, dizzy, enough-today, collapsed-inside, nobody-enters, calling, pressing, closed, offline. 뿌린 뒤에도 환풍기를 켜 둔다.",
      source: 'mobile/SprayRoom.tsx',
      Demo: SprayRoomDemo,
    },
  ],
} satisfies KitGroup;
