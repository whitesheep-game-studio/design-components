import type { KitGroup } from '../types';
import { Demo as FuelMatchDemo } from './FuelMatch';
import { Demo as PumpWatchDemo } from './PumpWatch';
import { Demo as TankLevelDemo } from './TankLevel';
import { Demo as TankerLinkDemo } from './TankerLink';
import { Demo as PricePoleDemo } from './PricePole';
import { Demo as StockGapDemo } from './StockGap';
import { Demo as SpillStepsDemo } from './SpillSteps';
import { Demo as WashEntryDemo } from './WashEntry';

// 주유소: WSDS 1.49.0 명세 예제.
export default {
  platform: 'mobile',
  group: '주유소',
  order: 123,
  items: [
    {
      id: "fuel-match",
      name: "기름 맞추기",
      english: "Fuel match",
      description: "다른 기름을 넣지 않는다.",
      behavior: ["주유구 뚜껑에 쓰인 말을 먼저 보고 고르게 한다.", "차 이름이나 생김새로 기름을 짐작하지 않는다.", "쓰인 말과 노즐이 다르면 넣기를 보이지 않고 어느 노즐로 바꿀지 쓴다.", "안 보이면 손님께 여쭙고 정한다.", "노즐은 색만으로 나누지 않고 이름을 함께 쓴다.", "노즐이 들어간다고 맞는 기름이라고 하지 않는다.", "잘못 넣었으면 멈추고 시동과 전원 단추를 누르지 말라고 먼저 쓴다.", "맞는 기름을 더 넣어 섞지 않는다.", "누구 잘못인지 묻지 않는다."],
      specs: [{ value: "주유구에", label: "쓰인 말을 봄" }, { value: "다르면", label: "넣기를 보이지 않음" }],
      a11y: ["주유구에 쓰인 기름과 집어 든 노즐, 같은지 다른지를 바로 읽는다."],
      prompt: "기름 맞추기(Fuel match): 주유구 그림과 쓰인 말, 노즐 고르기, 맞음과 다름, 손님께 여쭙기, 잘못 넣은 뒤 할 일, 넣기 시작. 상태는 default, match, differ, unsure, wrong, started, failed, offline. 어느 노즐로 바꿀지 쓴다.",
      source: 'mobile/FuelMatch.tsx',
      Demo: FuelMatchDemo,
    },
    {
      id: "pump-watch",
      name: "주유기 살피기",
      english: "Pump watch",
      description: "위험할 때 모두 한 번에 멈춘다.",
      behavior: ["기다리는 차를 가장 먼저 쓴다.", "넣게 하기 전에 담배와 켜진 시동, 그릇을 눈으로 봤는지 고르게 한다.", "그릇에 담으려고 하면 받아도 되는 그릇인지 보고 정한다.", "모두 멈추기는 늘 같은 자리에 가장 크게 두고 다시 묻지 않는다.", "멈춘 뒤에 까닭을 적는다.", "다시 열 때는 직접 살폈는지 먼저 고르게 하고 저절로 열지 않는다.", "인터넷이 끊겨도 멈추기는 된다.", "넣은 양은 주유기가 알려 준 값만 보인다.", "손님 얼굴이나 차 번호를 띄우지 않는다."],
      specs: [{ value: "모두 멈추기", label: "다시 묻지 않음" }, { value: "다시 열 때", label: "직접 살핀 뒤" }],
      a11y: ["주유기 번호와 상태, 넣은 양을 읽는다.", "기다리는 차가 생기면 한 번 읽는다."],
      prompt: "주유기 살피기(Pump watch): 주유기 자리 그림, 자리마다 상태와 넣은 양, 기다리는 차, 넣게 하기, 이 주유기 멈추기, 모두 멈추기, 다시 열기 전 확인. 상태는 default, asking, filling, can, halted, reopening, failed, offline. 모두 멈추기를 다시 묻지 않는다.",
      source: 'mobile/PumpWatch.tsx',
      Demo: PumpWatchDemo,
    },
    {
      id: "tank-level",
      name: "탱크 남은 양",
      english: "Tank level",
      description: "떨어지기 전에, 넘치지 않게 시킨다.",
      behavior: ["남은 양과 함께 며칠 갈지 쓰고 지난 이레에 판 양으로 셈했다고 쓴다.", "채워도 되는 선은 탱크 끝보다 아래에 그리고 앱이 넘긴다.", "시킬 양이 받을 수 있는 양을 넘으면 얼마까지 되는지 쓰고 시키지 않는다.", "바닥에 물이 정한 높이를 넘으면 이 탱크는 팔지 않는다고 먼저 쓴다.", "저절로 시키지 않는다.", "잰 때를 늘 쓰고 오래된 값이면 다시 재라고 한다.", "기름 색만으로 탱크를 나누지 않고 번호와 이름을 쓴다."],
      specs: [{ value: "채우는 선", label: "탱크 끝보다 아래" }, { value: "물이 많으면", label: "팔지 않음" }],
      a11y: ["탱크 번호와 기름 이름, 남은 양, 며칠 갈지, 물 높이를 읽는다."],
      prompt: "탱크 남은 양(Tank level): 탱크 자른 그림, 남은 양, 채워도 되는 선, 바닥의 물, 며칠 갈지, 받을 수 있는 양, 시킬 양 고르기, 시킴. 상태는 default, low, over, water, ordered, stale, failed, offline. 얼마까지 받을 수 있는지 쓴다.",
      source: 'mobile/TankLevel.tsx',
      Demo: TankLevelDemo,
    },
    {
      id: "tanker-link",
      name: "탱크로리 잇기",
      english: "Tanker link",
      description: "다른 탱크에 내리지 않는다.",
      behavior: ["정전기 줄과 바퀴 받침, 소화기를 먼저 하고 나서 잇기를 보인다.", "칸을 하나 고르고 탱크를 하나 고른다.", "기름이 다르면 잇지 않고 어느 탱크인지 쓴다.", "탱크에 남은 자리가 모자라면 얼마나 모자란지 쓰고 내리지 않는다.", "내리기 전에 주입구에 쓰인 말을 두 사람이 함께 읽었는지 고르게 한다.", "한 번에 한 칸만 내린다.", "내리는 동안 멈추기를 가장 크게 두고 자리를 떠나지 말라고 쓴다.", "이 탱크를 쓰는 주유기를 쉬게 했는지 묻는다.", "절차와 순서는 주유소와 소방서가 정한 대로 앱이 넘긴다."],
      specs: [{ value: "기름이 다르면", label: "잇지 않음" }, { value: "한 번에", label: "한 칸씩" }],
      a11y: ["칸 번호와 기름, 탱크 번호와 기름, 이어도 되는지를 읽는다."],
      prompt: "탱크로리 잇기(Tanker link): 먼저 할 일, 차 칸과 탱크 그림, 칸 고르기, 탱크 고르기, 다른 기름, 자리 모자람, 내리는 중, 멈추기, 끝난 뒤 재기. 상태는 default, picked, differ, full, unloading, stopped, finished, failed, offline. 다르면 어느 탱크인지 쓴다.",
      source: 'mobile/TankerLink.tsx',
      Demo: TankerLinkDemo,
    },
    {
      id: "price-pole",
      name: "가격 표지판",
      english: "Price pole",
      description: "표지판과 다른 값을 받지 않는다.",
      behavior: ["표지판에 보일 모습 그대로 숫자를 크게 그린다.", "바꾼 값은 얼마에서 얼마로 몇 원인지 함께 쓴다.", "정한 폭보다 크게 바뀌면 잘못 눌렀는지 한 번 묻는다.", "표지판과 주유기를 함께 바꾸고 하나만 바뀌었으면 어느 쪽이 얼마인지 쓴다.", "다를 때는 손님께 낮은 값으로 받자고 쓴다.", "넣고 있는 차는 넣기 시작한 때의 값을 그대로 쓴다.", "조건 없는 값을 먼저 쓰고 깎은 값은 그 아래에 조건과 함께 쓴다.", "옆 주유소 값에 맞추라고 권하지 않는다.", "적는 순서와 자리는 법에 따라 앱이 넘긴다."],
      specs: [{ value: "다르면", label: "낮은 값으로 받음" }, { value: "넣고 있는 차", label: "시작한 때의 값" }],
      a11y: ["기름 이름과 값, 바뀐 만큼을 읽는다.", "표지판과 주유기가 다르면 바로 읽는다."],
      prompt: "가격 표지판(Price pole): 표지판 그림, 기름마다 값, 1원씩 바꾸기, 지난 값과 차이, 크게 바뀐 값 확인, 넣는 차가 있을 때, 다른 값 알림, 바꿈. 상태는 default, changed, jump, waiting, differ, done, failed, offline. 몇 원 바뀌는지 쓴다.",
      source: 'mobile/PricePole.tsx',
      Demo: PricePoleDemo,
    },
    {
      id: "stock-gap",
      name: "재고 차이",
      english: "Stock gap",
      description: "땅속에서 새는 것을 늦게 알지 않는다.",
      behavior: ["차이는 넘침과 모자람을 위아래로 나눠 그리고 0에서 시작한다.", "이달 모두와 정한 폭을 함께 쓴다.", "날마다 조금씩 다른 것은 흔하다고 쓴다.", "여러 날 이어서 한쪽으로 가거나 정한 폭을 넘으면 무엇부터 살필지 차례로 보인다.", "샜다고 단정하지 않고 누가 가져갔다고 쓰지 않는다.", "두 달 이어서 넘으면 알릴 곳을 먼저 보인다.", "온도로도 양이 달라진다고 쓴다.", "잰 값을 고치면 고친 때와 까닭을 남긴다.", "폭과 알릴 곳은 앱이 넘긴다."],
      specs: [{ value: "날마다 차이", label: "조금은 흔함" }, { value: "두 달 이어서", label: "알릴 곳 먼저" }],
      a11y: ["이달 차이와 정한 폭, 넘었는지를 읽는다.", "날마다 값은 표로 읽는다."],
      prompt: "재고 차이(Stock gap): 장부 양과 잰 양, 날마다 차이 막대, 이달 모두, 정한 폭, 이어서 모자란 날, 살필 순서, 알림. 상태는 default, inside, streak, over, twice, checked, reported, failed, offline. 정한 폭과 함께 쓴다.",
      source: 'mobile/StockGap.tsx',
      Demo: StockGapDemo,
    },
    {
      id: "spill-steps",
      name: "기름을 쏟았을 때",
      english: "Spill steps",
      description: "불이 붙거나 하수구로 흘러가지 않게 한다.",
      behavior: ["멈추기를 가장 크게 두고 크기를 묻기 전에 누를 수 있게 한다.", "그다음 얼마나 쏟았는지를 눈으로 보고 고르게 한다.", "크거나 흘러가면 119를 먼저 보이고 혼자 치우라고 하지 않는다.", "둘레 차의 시동을 걸지 않게 하고 사람을 물린다.", "물로 하수구에 씻어 내리지 않는다고 쓴다.", "흡수한 것은 뚜껑 있는 쇠통에 담는다.", "옷이나 눈에 묻은 사람을 먼저 돌본다.", "끝나면 얼마나 쏟았고 어떻게 치웠는지 적는다.", "누가 쏟았는지는 묻지 않는다.", "숫자와 순서는 주유소와 소방서가 정해 앱이 넘긴다."],
      specs: [{ value: "가장 먼저", label: "주유기 멈추기" }, { value: "흘러가면", label: "119부터" }],
      a11y: ["지금 할 일 하나를 읽고 다음 일을 이어 읽는다.", "멈췄으면 멈췄다고 바로 읽는다."],
      prompt: "기름을 쏟았을 때(Spill steps): 주유기 멈추기, 얼마나 쏟았는지 고르기, 쏟은 자리와 물러날 자리 그림, 119, 할 일, 하지 않을 일, 적기. 상태는 default, stopped, small, large, drain, cleaned, noted, failed, offline. 멈추기를 먼저 둔다.",
      source: 'mobile/SpillSteps.tsx',
      Demo: SpillStepsDemo,
    },
    {
      id: "wash-entry",
      name: "자동 세차 들어가기",
      english: "Wash entry",
      description: "세차하다 차가 다치지 않는다.",
      behavior: ["차 높이와 입구 높이를 함께 쓰고 넘으면 들어가지 않는다고 쓴다.", "다른 세차를 함께 권한다.", "차 위에 실은 것이 있으면 높이가 맞아도 들어가지 않는다.", "이미 있던 흠집을 손님과 함께 보고 어디인지 적는다.", "창문과 와이퍼, 거울, 저절로 서는 기능을 하나씩 본다.", "차마다 다른 것은 설명서를 보라고 쓴다.", "씻는 동안 어디까지 왔는지와 멈추기를 보인다.", "끝나면 함께 둘러보고 새로 생긴 것이 있는지 묻는다.", "가게는 책임지지 않는다고 쓰지 않는다.", "높이는 가게가 넘긴다."],
      specs: [{ value: "차 위에 실으면", label: "들어가지 않음" }, { value: "있던 흠집", label: "함께 보고 적음" }],
      a11y: ["차 높이와 입구 높이, 들어갈 수 있는지를 읽는다.", "씻는 동안 단계가 바뀌면 읽는다."],
      prompt: "자동 세차 들어가기(Wash entry): 입구 높이와 차 높이 그림, 차 위에 실은 것, 이미 있던 흠집, 접고 닫을 것, 들어가기, 씻는 중, 멈추기, 나와서 보기. 상태는 default, tall, carrier, ready, washing, stopped, finished, failed, offline. 높이를 재고 들어간다.",
      source: 'mobile/WashEntry.tsx',
      Demo: WashEntryDemo,
    },
  ],
} satisfies KitGroup;
