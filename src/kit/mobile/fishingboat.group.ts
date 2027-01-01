import type { KitGroup } from '../types';
import { Demo as SailCheckDemo } from './SailCheck';
import { Demo as DeckNamesDemo } from './DeckNames';
import { Demo as VestFitDemo } from './VestFit';
import { Demo as LineTangleDemo } from './LineTangle';
import { Demo as HookStuckDemo } from './HookStuck';
import { Demo as FishStingDemo } from './FishSting';
import { Demo as ManOverDemo } from './ManOver';
import { Demo as FuelBackDemo } from './FuelBack';

// 낚싯배: WSDS 1.83.0 명세 예제.
export default {
  platform: 'mobile',
  group: '낚싯배',
  order: 157,
  items: [
    {
      id: "sail-check",
      name: "나가기 전 바다 보기",
      english: "Sail check",
      description: "센 바람이나 안개 속에 배를 내보내는 일을 막는다.",
      behavior: ["바람과 파도와 시야의 예보를 하나씩 적는다.", "안 본 것은 0이 아니라 안 봄으로 보이고, 셋을 모두 볼 때까지 떠나기를 열지 않는다.", "하나라도 금을 넘거나 특보가 있으면 떠나는 단추를 두지 않고 손님께 까닭을 말하게 한다.", "바다에 나간 뒤에도 바람이 세졌다는 단추와 안개가 낀다는 단추를 둔다.", "누르면 줄을 걷고 돌아가게 한다.", "금은 앱이 그 배와 바다에 맞춰 넘긴다."],
      specs: [{ value: "하나라도 넘으면", label: "떠나는 단추 없음" }, { value: "바다에서 바람이 세지면", label: "줄을 걷고 돌아감" }],
      a11y: ["본 예보와 안 본 것의 수, 넘은 것을 이어 읽는다."],
      prompt: "나가기 전 바다 보기(Sail check): 바람, 파도, 시야, 나갈 수 있는 금, 특보, 떠난 배, 돌아오는 배. 상태는 default, unseen, ready, windy, foggy, warning, at-sea, heading-back, offline. 안 본 예보가 있으면 떠나지 않는다.",
      source: 'mobile/SailCheck.tsx',
      Demo: SailCheckDemo,
    },
    {
      id: "deck-names",
      name: "승선 명부 맞추기",
      english: "Deck names",
      description: "사고가 났을 때 누가 탔는지 모르는 일을 막는다.",
      behavior: ["손님마다 신분증과 명부가 같은지 본다.", "다르면 손님과 같이 고쳐 적고, 신분증이 없으면 태우지 않는다.", "혼자 온 14세 미만은 보호자가 오기 전까지 태우지 않는다.", "모두 본 다음에 배에 탄 사람을 세어 적는다.", "안 센 수는 비워 두고 명부의 수로 채우지 않는다.", "두 수가 다르면 떠나기를 숨기고 다시 세게 한다.", "이름과 전화번호는 화면에 크게 띄우지 않고 번호로 부른다.", "정원은 앱이 넘긴다."],
      specs: [{ value: "명부와 센 수가 다르면", label: "떠나지 않고 다시 셈" }, { value: "14세 미만이 혼자면", label: "보호자를 기다림" }],
      a11y: ["확인한 손님과 못 탄 손님, 명부의 수와 센 수를 이어 읽는다."],
      prompt: "승선 명부 맞추기(Deck names): 손님, 신분증, 명부의 수, 배에 탄 사람의 수, 못 탄 손님, 정원. 상태는 default, checking, mismatch, child-alone, counting, over-capacity, count-differs, matched, offline. 배에 탄 사람을 눈으로 센다.",
      source: 'mobile/DeckNames.tsx',
      Demo: DeckNamesDemo,
    },
    {
      id: "vest-fit",
      name: "구명조끼 입혀 드리기",
      english: "Vest fit",
      description: "큰 조끼가 물에서 벗겨지는 일을 막는다.",
      behavior: ["어른인지 어린이인지부터 고른다.", "버클과 다리 끈을 모두 채운 다음에 어깨를 위로 당겨 보게 한다.", "턱까지 올라오면 그대로 두지 않고 작은 것으로 바꿔 처음부터 채운다.", "안 입겠다고 하면 입을 때까지 떠나지 않는다.", "바다에서 벗었다는 단추를 두고, 누르면 배를 멈추고 다시 입힌다.", "몸무게를 소리 내어 묻거나 화면에 적지 않는다."],
      specs: [{ value: "턱까지 올라오면", label: "작은 것으로 바꿈" }, { value: "안 입겠다고 하면", label: "떠나지 않음" }],
      a11y: ["채운 끈과 남은 끈, 맞는지를 이어 읽는다."],
      prompt: "구명조끼 입혀 드리기(Vest fit): 손님, 구명조끼, 버클, 다리 끈, 들어 보는 어깨, 작은 조끼. 상태는 default, strapping, lifting, too-big, refused, fits, taken-off, offline. 어깨를 들어 본다.",
      source: 'mobile/VestFit.tsx',
      Demo: VestFitDemo,
    },
    {
      id: "line-tangle",
      name: "엉킨 줄 풀기",
      english: "Line tangle",
      description: "엉킨 줄을 당기다 바늘에 다치거나 스크루가 멈추는 일을 막는다.",
      behavior: ["줄이 어디에 걸렸는지부터 묻고 누구 탓인지는 묻지 않는다.", "두 사람이 모두 감기를 멈춘 다음에 푼다.", "정한 시간이 지나면 한 줄만 자르게 하고, 자를 줄은 선장이 정한다.", "스크루에 걸렸다는 단추를 줄을 푸는 내내 둔다.", "누르면 엔진을 끄고 전화하고 닻을 내리는 차례로 보인다.", "물에 들어가 줄을 빼는 길은 두지 않는다.", "시간은 앱이 넘긴다."],
      specs: [{ value: "정한 시간이 지나면", label: "한 줄만 자름" }, { value: "스크루에 걸리면", label: "엔진부터 끔" }],
      a11y: ["줄이 걸린 데와 푼 시간, 엔진이 꺼졌는지를 이어 읽는다."],
      prompt: "엉킨 줄 풀기(Line tangle): 낚싯줄 둘, 매듭, 푼 시간, 정한 시간, 자를 줄, 스크루, 엔진, 닻. 상태는 default, holding, loosening, cutting, free, propeller, engine-off, waiting, offline. 두 사람이 함께 멈춘다.",
      source: 'mobile/LineTangle.tsx',
      Demo: LineTangleDemo,
    },
    {
      id: "hook-stuck",
      name: "박힌 바늘",
      english: "Hook stuck",
      description: "바늘을 잡아 빼다 더 크게 다치는 일을 막는다.",
      behavior: ["어디에 박혔는지부터 묻는다.", "손이나 팔다리면 줄을 자르고 안 움직이게 감싸고 파상풍 주사를 맞은 때를 적은 다음 병원에 가게 한다.", "눈이나 얼굴, 목이면 건드리지 않고 눕혀 바로 돌아간다.", "피가 많이 난다는 단추를 늘 두고, 누르면 바늘이 아니라 둘레를 누르게 한다.", "스스로 빼는 법은 보이지 않는다.", "당기거나 밀어 보라는 단추를 두지 않는다."],
      specs: [{ value: "눈이나 얼굴이면", label: "바로 돌아감" }, { value: "손이나 팔다리면", label: "감싸고 병원에서 뺌" }],
      a11y: ["바늘이 박힌 데와 한 것, 남은 것을 이어 읽는다."],
      prompt: "박힌 바늘(Hook stuck): 바늘이 박힌 데, 자른 줄, 감싼 천, 덮은 눈, 피, 병원, 돌아가는 배. 상태는 default, eye-or-face, wrapping, ready, bleeding, heading-back, clinic, offline. 줄을 먼저 자르고 바늘은 그대로 둔다.",
      source: 'mobile/HookStuck.tsx',
      Demo: HookStuckDemo,
    },
    {
      id: "fish-sting",
      name: "물고기 가시에 쏘임",
      english: "Fish sting",
      description: "뜨거운 물에 데거나 숨이 막히는 것을 놓치는 일을 막는다.",
      behavior: ["가시가 박혔는지부터 묻는다.", "깊이 박혔으면 파내지 않고 병원으로 간다.", "물의 온도는 재기 전에 비워 두고, 너무 뜨겁거나 미지근하면 담그기를 열지 않는다.", "정한 시간마다 아픔이 줄었는지 묻고, 안 줄면 물을 다시 재서 한 번 더 담근다.", "정한 시간을 다 채워도 아프면 병원으로 간다.", "숨이 답답하다는 단추를 모든 단계에 둔다.", "온도와 시간은 앱이 넘긴다."],
      specs: [{ value: "물이 너무 뜨거우면", label: "담그지 않음" }, { value: "숨이 답답하면", label: "바로 전화" }],
      a11y: ["물의 온도와 맞는 온도, 담근 시간을 이어 읽는다."],
      prompt: "물고기 가시에 쏘임(Fish sting): 물고기, 가시, 쏘인 손, 물의 온도, 맞는 온도, 담근 시간, 병원, 전화. 상태는 default, unmeasured, too-hot, warm, soaking, asking, eased, clinic, calling, offline. 물의 온도를 재고 담근다.",
      source: 'mobile/FishSting.tsx',
      Demo: FishStingDemo,
    },
    {
      id: "man-over",
      name: "사람이 물에 빠짐",
      english: "Man over",
      description: "스크루에 다치거나 빠진 사람을 놓치는 일을 막는다.",
      behavior: ["누르자마자 할 일을 하나씩 크게 보인다.", "엔진을 중립에 두고, 구명환을 던지고, 전화하고, 천천히 다가가고, 엔진을 끄고 올리는 차례다.", "사람이 안 보인다는 단추를 올릴 때까지 늘 둔다.", "누르면 자리를 표시하고 둘레를 돌게 한다.", "뛰어들라는 길은 두지 않는다.", "올린 다음에는 숨을 쉬는지 묻고, 모르겠다는 답은 안 쉬는 것으로 본다.", "시간을 재거나 점수를 매기지 않는다."],
      specs: [{ value: "사람이 안 보이면", label: "자리를 표시하고 돎" }, { value: "숨을 모르겠으면", label: "가슴을 누름" }],
      a11y: ["지금 할 일 하나를 먼저 읽고 구명환과 엔진의 상태를 이어 읽는다."],
      prompt: "사람이 물에 빠짐(Man over): 빠진 사람, 구명환, 배, 스크루, 가리키는 사람, 전화, 사다리, 올린 사람. 상태는 default, throwing, calling, nearing, lifting, out-of-sight, aboard, breathing, not-breathing, offline. 한 사람은 계속 가리킨다.",
      source: 'mobile/ManOver.tsx',
      Demo: ManOverDemo,
    },
    {
      id: "fuel-back",
      name: "돌아갈 기름 남기기",
      english: "Fuel back",
      description: "바다에서 기름이 떨어져 떠밀리는 일을 막는다.",
      behavior: ["떠나기 전에 남은 기름을 재고, 안 쟀거나 덜 찼으면 떠나기를 열지 않는다.", "나가는 동안 얼마나 더 쓰면 돌아가는지 보인다.", "돌아갈 금에 닿으면 뱃머리를 돌리는 단추만 크게 둔다.", "오는 길에 남겨 둘 금까지 줄면 가까운 항구로 가고 미리 알리게 한다.", "기름 냄새가 난다는 단추를 늘 두고, 누르면 엔진을 끄고 불을 켜지 않게 한다.", "기름통의 크기와 금은 앱이 넘긴다."],
      specs: [{ value: "돌아갈 금에 닿으면", label: "뱃머리를 돌림" }, { value: "기름 냄새가 나면", label: "엔진을 끔" }],
      a11y: ["남은 기름과 돌아갈 금, 남겨 둘 금을 이어 읽는다."],
      prompt: "돌아갈 기름 남기기(Fuel back): 기름통, 남은 기름, 돌아갈 금, 남겨 둘 금, 배가 있는 자리, 항구. 상태는 default, unmeasured, not-full, full, going-out, turn-back, coming-home, low, smell, in-port, offline. 금에 닿으면 돌아온다.",
      source: 'mobile/FuelBack.tsx',
      Demo: FuelBackDemo,
    },
  ],
} satisfies KitGroup;
