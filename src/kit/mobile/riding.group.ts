import type { KitGroup } from '../types';
import { Demo as HelmetFitDemo } from './HelmetFit';
import { Demo as HorseMoodDemo } from './HorseMood';
import { Demo as GirthCheckDemo } from './GirthCheck';
import { Demo as MountBlockDemo } from './MountBlock';
import { Demo as HoofPickDemo } from './HoofPick';
import { Demo as ColicWatchDemo } from './ColicWatch';
import { Demo as LooseHorseDemo } from './LooseHorse';
import { Demo as RiderDownDemo } from './RiderDown';

// 승마장: WSDS 1.88.0 명세 예제.
export default {
  platform: 'mobile',
  group: '승마장',
  order: 162,
  items: [
    {
      id: "helmet-fit",
      name: "안전모 맞추기",
      english: "Helmet fit",
      description: "속이 눌린 안전모나 헐거운 안전모를 쓰고 말에 오르는 일을 막는다.",
      behavior: ["부딪힌 적이 있는지 먼저 묻고, 있거나 모르겠으면 쓰지 않고 따로 표시하게 한다.", "금이 안 보인다고 쓰게 하지 않는다.", "아니면 턱끈을 채우고 하나씩 보게 한다.", "볼 것을 다 봐야 다음으로 간다.", "헐겁거나 꽉 끼면 끈만 조이지 않고 크기를 바꾸게 하고, 바꾼 안전모는 부딪힌 적이 있는지부터 다시 묻는다.", "벗었다가 다시 쓰면 다시 본다.", "볼 것은 앱이 바꿀 수 있다."],
      specs: [{ value: "부딪혔거나 모르면", label: "쓰지 않음" }, { value: "크기를 바꾸면", label: "처음부터 다시 물음" }],
      a11y: ["안전모를 써도 되는지, 본 것과 남은 것의 수를 이어 읽는다."],
      prompt: "안전모 맞추기(Helmet fit): 안전모, 부딪힌 적, 눈썹 위, 옆 끈, 턱끈, 신, 남은 수. 상태는 default, was-hit, fitting, all-seen, loose, ready, offline. 부딪힌 안전모는 따로 표시해 둔다.",
      source: 'mobile/HelmetFit.tsx',
      Demo: HelmetFitDemo,
    },
    {
      id: "horse-mood",
      name: "말 기분 보기",
      english: "Horse mood",
      description: "귀를 눕힌 말에게 다가가다 차이거나 물리는 일을 막는다.",
      behavior: ["옆에서 떨어져 귀를 먼저 보게 한다.", "귀가 앞이나 옆이면 말을 걸며 어깨 쪽으로 가고, 줄은 손에 감지 않고 접어 잡게 한다.", "귀를 눕히거나 엉덩이를 돌리거나 놀라면 물러난다.", "정한 횟수만큼 싫어하면 오늘은 수업을 쉬게 하고 까닭을 찾게 한다.", "말을 나무라거나 쫓으라고 하지 않는다.", "땀을 흘리거나 배를 돌아보면 수업에서 빼고 수의사에게 전화하게 한다.", "누가 다쳤다는 단추를 모든 단계에 둔다.", "사람을 다치게 한 말은 그날 쉬게 하고, 잘못 봤다는 단추로 수업에 돌아가지 못하게 한다.", "수의사에게 전화하던 말이면 맡긴 다음 그 전화로 돌아간다.", "잘못 봤으면 센 횟수도 되돌린다.", "횟수는 앱이 넘긴다."],
      specs: [{ value: "귀를 눕히면", label: "물러남" }, { value: "정한 횟수가 되면", label: "오늘은 쉼" }],
      a11y: ["말의 귀가 어떤지, 지금 할 일, 본 횟수를 이어 읽는다."],
      prompt: "말 기분 보기(Horse mood): 말, 귀, 엉덩이, 어깨, 줄, 본 횟수, 다친 분. 상태는 default, going-near, holding-rope, led-out, ears-flat, resting, sore-belly, hurt, offline. 귀를 보고 어깨 쪽으로 간다.",
      source: 'mobile/HorseMood.tsx',
      Demo: HorseMoodDemo,
    },
    {
      id: "girth-check",
      name: "뱃대끈 다시 조이기",
      english: "Girth check",
      description: "말이 부풀렸던 배가 돌아와 안장이 옆으로 돌아가는 일을 막는다.",
      behavior: ["타기 전에 한 번 보고, 몇 걸음 끌고 걸은 다음 다시 본다.", "태우고 정한 시간 천천히 걸은 다음 말을 세우고 세 번째로 본다.", "그 전에는 뛰지 않게 한다.", "헐거우면 한 칸만 조이고 같은 차례를 다시 보게 한다.", "조였다는 것만으로 넘어가지 않는다.", "끈이 해졌으면 쓰지 않고, 탄 분이 있으면 먼저 내린 다음 다른 끈으로 처음부터 본다.", "탄 다음에는 안장이 돌아갔다는 단추를 늘 둔다.", "누르면 말을 세우고 내리게 한다.", "누가 다쳤다는 단추를 모든 단계에 둔다.", "맡긴 다음에는 처음부터 보되, 해진 끈이나 돌아간 안장이 남았으면 그것부터 한다.", "걸은 시간은 앱이 시계로 세고, 정한 시간은 앱이 넘긴다."],
      specs: [{ value: "조인 다음", label: "손가락을 다시 넣음" }, { value: "안장이 돌아가면", label: "말을 세우고 내림" }],
      a11y: ["세 번 중 몇 번 봤는지, 걸은 시간과 정한 시간, 헐거운지를 이어 읽는다."],
      prompt: "뱃대끈 다시 조이기(Girth check): 말, 안장, 뱃대끈, 손가락, 본 횟수, 걸은 시간, 정한 시간. 상태는 default, walking, second-look, riding, time-to-look, third-look, done, loose, worn, slipped, hurt, offline. 걸은 다음 다시 만져 본다.",
      source: 'mobile/GirthCheck.tsx',
      Demo: GirthCheckDemo,
    },
    {
      id: "mount-block",
      name: "발판에서 태우기",
      english: "Mount block",
      description: "움직이는 말에 오르거나, 깊이 낀 발이 떨어질 때 안 빠지는 일을 막는다.",
      behavior: ["둘레를 다 봐야 태울 수 있다.", "말이 움직이면 발을 빼고 발판으로 돌아오게 하고, 다시 섰으면 둘레부터 다시 본다.", "앉으면 발이 발볼까지만 들어갔는지 묻고, 깊거나 헐거우면 발을 빼고 발걸이를 맞추게 한다.", "말 머리는 교관이 말할 때까지 잡는다.", "올라탈 때부터 발이 낀 채 말이 움직인다는 단추를 늘 둔다.", "누르면 말부터 세우게 하고 쫓거나 소리치지 않게 한다.", "발을 뺀 다음에는 다친 데가 있는지 묻고, 없으면 둘레부터 다시 본다.", "누가 다쳤다는 단추를 모든 단계에 둔다.", "전화할 번호는 앱이 넘긴다."],
      specs: [{ value: "말이 움직이면", label: "발판으로 돌아옴" }, { value: "발이 끼면", label: "말부터 세움" }],
      a11y: ["둘레에서 본 것과 남은 것의 수, 말이 서 있는지, 발이 얼마나 들어갔는지를 이어 읽는다."],
      prompt: "발판에서 태우기(Mount block): 말, 발판, 말 머리를 잡은 분, 타는 분, 발걸이, 발, 남은 수. 상태는 default, preparing, ready, getting-on, horse-moves, feet, too-deep, seated, foot-caught, hurt, offline. 한 분이 끝까지 말 머리를 잡는다.",
      source: 'mobile/MountBlock.tsx',
      Demo: MountBlockDemo,
    },
    {
      id: "hoof-pick",
      name: "발굽 파기",
      english: "Hoof pick",
      description: "박힌 못을 뽑아 들어간 자리를 잃거나, 편자가 헐거운 말을 태우는 일을 막는다.",
      behavior: ["지금 볼 발을 이름으로 말하고 본 발과 남은 발을 보인다.", "꼬리 쪽을 보고 옆에 서서 뒤꿈치에서 앞으로 파게 한다.", "발을 안 들면 억지로 들지 않고, 계속 안 들면 깨끗하다고 하지 않고 보여야 할 발로 적는다.", "편자가 헐겁거나 냄새가 나도 적는다.", "보여야 할 발이 하나라도 있으면 그날은 태우지 않는다.", "못이 박혔으면 뽑지 말고 세워 둔 채 사진을 찍고 수의사에게 전화하게 한다.", "이미 빠졌어도 못을 두고 자리를 표시해 보이게 한다.", "수의사에게 맡긴 다음에도 장제사에게 보일 발을 함께 보이고, 잘못 눌렀으면 돌아간다.", "앞에 본 발을 다시 볼 수 있다.", "누가 다쳤다는 단추를 모든 단계에 두고, 맡긴 다음에는 하던 발로 돌아간다."],
      specs: [{ value: "못이 박혔으면", label: "뽑지 않고 세워 둠" }, { value: "보여야 할 발이 있으면", label: "오늘은 태우지 않음" }],
      a11y: ["지금 보는 발, 본 발과 남은 발의 수, 보여야 할 발의 이름을 이어 읽는다."],
      prompt: "발굽 파기(Hoof pick): 말, 발굽, 지금 보는 발, 본 발 수, 편자, 못, 보여야 할 발. 상태는 default, picking, wont-lift, to-show, nail, nail-out, done, farrier, vet, hurt, offline. 못이 박힌 채 세워 둔다.",
      source: 'mobile/HoofPick.tsx',
      Demo: HoofPickDemo,
    },
    {
      id: "colic-watch",
      name: "배앓이 보기",
      english: "Colic watch",
      description: "지칠 때까지 말을 끌고 다니거나, 구르는 말 곁에 들어가 다치는 일을 막는다.",
      behavior: ["먹이부터 치우게 한다.", "맥박은 안 잼에서 시작하고, 못 쟀어도 전화할 수 있다.", "정한 수를 넘으면 전화에서 그 말부터 하게 한다.", "약은 수의사가 정한다.", "걷게 하라는 말을 들었을 때만 걷게 하고, 아니거나 못 들었으면 지켜보게 한다.", "걷게 한 시간은 모두 더하고, 정한 시간이 되면 멈추게 한다.", "구르거나 날뛴다는 단추를 수의사가 올 때까지 늘 둔다.", "누르면 사람이 마방에서 나오게 한다.", "가라앉아도 다시 걷게 하지 않고 지켜보고, 먹이를 안 치웠거나 전화를 안 했으면 그것부터 한다.", "전화한 적이 없으면 다시 전화하라고 쓰지 않는다.", "수의사가 오면 맥박과 걷게 한 시간을 그대로 보인다.", "누가 다쳤다는 단추를 모든 단계에 둔다.", "걷는 시간과 맥박의 정한 수는 앱이 넘긴다."],
      specs: [{ value: "맥박을 못 쟀어도", label: "바로 전화함" }, { value: "구르면", label: "사람이 나옴" }],
      a11y: ["지금 할 일, 맥박을 쟀는지, 걷게 한 시간과 정한 시간을 이어 읽는다."],
      prompt: "배앓이 보기(Colic watch): 말, 먹이통, 맥박, 전화, 걷게 한 시간, 정한 시간, 마방 문, 수의사. 상태는 default, calling, fast-pulse, asking-walk, watching, walking, time-to-rest, rolling, vet-here, hurt, offline. 먹이를 치우고 바로 전화한다.",
      source: 'mobile/ColicWatch.tsx',
      Demo: ColicWatchDemo,
    },
    {
      id: "loose-horse",
      name: "풀려난 말",
      english: "Loose horse",
      description: "달아나는 말을 쫓아 더 빨리 달리게 하거나 찻길로 내보내는 일을 막는다.",
      behavior: ["크게 알리고 탄 분들이 모두 말을 세우게 한다.", "바깥 문이 닫혔는지 묻고, 나갔으면 찻길로 갈 수 있으니 전화하게 한다.", "쫓지 않고 서서 기다리게 하고, 걷거나 멈추면 어깨 쪽으로 천천히 간다.", "다시 달아나면 기다리는 단계로 돌아간다.", "줄을 건 다음 말과 안장과 탄 분들을 모두 봐야 끝난다.", "말이 다쳤으면 태우지 않고 수의사에게 알린 다음, 안장과 탄 분들도 마저 본다.", "이어서 탈지는 탄 분이 정한다.", "어떻게 풀렸는지는 적되 누구 탓인지는 적지 않게 한다.", "누가 다쳤다는 단추를 모든 단계에 두고, 맡긴 다음에는 하던 차례로 돌아간다.", "전화할 번호는 앱이 넘긴다."],
      specs: [{ value: "밖으로 나가면", label: "바로 전화함" }, { value: "다시 달아나면", label: "서서 기다림" }],
      a11y: ["말이 어디 있는지, 지금 할 일, 한 것과 남은 것의 수를 이어 읽는다."],
      prompt: "풀려난 말(Loose horse): 말, 탄 분들, 바깥 문, 먹이통, 줄, 살펴본 것, 전화. 상태는 default, gate, outside, waiting, going-near, looking-over, all-seen, horse-hurt, ended, hurt, offline. 서서 기다렸다가 어깨 쪽으로 간다.",
      source: 'mobile/LooseHorse.tsx',
      Demo: LooseHorseDemo,
    },
    {
      id: "rider-down",
      name: "말에서 떨어진 분",
      english: "Rider down",
      description: "괜히 일으켜 세워 목을 더 다치게 하거나, 멍한 분을 다시 태우는 일을 막는다.",
      behavior: ["다른 말을 세우고 떨어진 분께 가게 한다.", "안전모를 벗기지 않고 누운 채로 묻는다.", "또렷이 대답하는지, 목이나 등이 아프거나 저린지 묻고, 아니거나 모르겠으면 움직이지 않게 하고 전화하게 한다.", "머리를 부딪혔거나 멍하거나 모르겠으면 그날은 다시 타지 않고 혼자 보내지 않는다.", "쉰 다음 다시 탈지는 본인이 정한다.", "병원을 잘못 눌렀으면 누르기 전 단계로 돌아간다.", "쓰러지거나 이상해 보인다는 단추를 마칠 때까지 둔다.", "숨을 안 쉬면 가슴을 누르게 하고, 숨이 멎은 적이 있으면 전화를 잘못 눌렀다고 되돌리지 못한다.", "마칠 때는 부딪힌 안전모를 바꾸게 한다.", "전화할 번호는 앱이 넘긴다."],
      specs: [{ value: "목이 아프거나 모르면", label: "움직이지 않고 전화" }, { value: "멍하거나 모르면", label: "오늘은 안 탐" }],
      a11y: ["지금 묻는 것, 전화했는지, 한 것과 남은 것의 수를 이어 읽는다."],
      prompt: "말에서 떨어진 분(Rider down): 떨어진 분, 안전모, 목과 등, 머리, 말, 전화, 곁에 있는 분. 상태는 default, asking-answer, asking-neck, asking-head, resting, hospital, calling, pressing, ended, handed-over, offline. 누운 채로 목부터 묻는다.",
      source: 'mobile/RiderDown.tsx',
      Demo: RiderDownDemo,
    },
  ],
} satisfies KitGroup;
