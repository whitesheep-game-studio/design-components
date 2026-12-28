import type { KitGroup } from '../types';
import { Demo as RowCounterDemo } from './RowCounter';
import { Demo as GaugeCheckDemo } from './GaugeCheck';
import { Demo as StitchChartDemo } from './StitchChart';
import { Demo as YarnStashDemo } from './YarnStash';
import { Demo as PatternSizeDemo } from './PatternSize';
import { Demo as CuttingLayoutDemo } from './CuttingLayout';
import { Demo as KilnFiringDemo } from './KilnFiring';
import { Demo as StripePlannerDemo } from './StripePlanner';

// 공예·만들기: WSDS 1.33.0 명세 예제.
export default {
  platform: 'mobile',
  group: '공예·만들기',
  order: 107,
  items: [
    {
      id: "row-counter",
      name: "단 세기",
      english: "Row counter",
      description: "세다가 잊어 풀지 않는다.",
      behavior: ["더하기 버튼을 가장 크게 하고 화면 어디에 있는지 바뀌지 않게 한다.", "잘못 누른 것은 하나 빼기로 고친다.", "코를 줄이는 단처럼 할 일이 있는 단에 오면 글로 알린다.", "되풀이와 전체를 함께 센다.", "처음으로는 묻고 나서 지운다.", "화면이 꺼지지 않게 할지 고르게 한다."],
      specs: [{ value: "하나 빼기", label: "늘 곁에" }, { value: "처음으로", label: "묻고 나서" }],
      a11y: ["누를 때마다 단 수만 짧게 읽는다.", "키보드 스페이스로 센다.", "떨림과 소리는 끌 수 있다."],
      prompt: "단 세기(Row counter): 지금 단, 이 단에서 할 것, 더하기, 하나 빼기, 되풀이 몇 번째, 다음에 바뀌는 단, 함께 세는 것, 메모, 처음으로. 상태는 default, step-due, repeat-end, undone, linked, note-open, target-reached, reset-asking, reset, offline. 다음에 바뀌는 단을 쓴다.",
      source: 'mobile/RowCounter.tsx',
      Demo: RowCounterDemo,
    },
    {
      id: "gauge-check",
      name: "게이지 맞추기",
      english: "Gauge check",
      description: "다 뜨고 나서 크기가 다르지 않게 한다.",
      behavior: ["10cm 안의 코 수를 적으면 도안과 견주고, 다 떴을 때 몇 cm가 되는지로 바꿔 쓴다.", "코가 많으면 굵은 바늘, 적으면 가는 바늘로 다시 떠 보라고 알린다.", "코는 맞고 단만 다르면 길이를 재며 뜨라고 쓴다.", "씻기 전 값이면 그렇게 표시한다.", "틀렸다고 하지 않고 얼마나 달라지는지 쓴다."],
      specs: [{ value: "코가 많으면", label: "굵은 바늘" }, { value: "결과는", label: "몇 cm인지" }],
      a11y: ["숫자 칸의 이름에 단위를 넣는다.", "결과는 바뀔 때 한 번 알린다."],
      prompt: "게이지 맞추기(Gauge check): 도안의 코와 단, 내가 잰 코와 단, 다 뜨면 되는 크기, 바늘 바꾸기, 씻기 전·뒤, 다시 재기. 상태는 default, matched, too-many, too-few, rows-differ, invalid, not-washed, saved, offline. 다 떴을 때 크기로 쓴다.",
      source: 'mobile/GaugeCheck.tsx',
      Demo: GaugeCheckDemo,
    },
    {
      id: "stitch-chart",
      name: "뜨개 도안",
      english: "Stitch chart",
      description: "칸을 잘못 읽어 풀지 않는다.",
      behavior: ["지금 단만 또렷하게 하고 나머지는 흐리게 한다.", "겉면과 안면에서 읽는 방향이 다르면 화살표와 글로 쓴다.", "칸은 색이 아니라 기호로 가르고 뜻을 곁에 둔다.", "같은 단을 \"겉뜨기 3, 바늘비우기 1\"처럼 글로도 쓴다.", "단을 넘기면 Row counter의 수도 함께 바뀔 수 있다."],
      specs: [{ value: "지금 단", label: "또렷하게" }, { value: "기호는", label: "글로도" }],
      a11y: ["그림에는 지금 단을 글로 붙인다.", "위아래 화살표로 단을 옮기고 글을 읽는다."],
      prompt: "뜨개 도안(Stitch chart): 도안 칸, 지금 단 줄, 읽는 방향, 기호 뜻, 글로 읽기, 되풀이 칸, 크게 보기, 앞뒤 단. 상태는 default, row-active, wrong-side, words-on, zoomed, repeat-marked, legend-open, finished, loading, offline. 글로도 읽게 한다.",
      source: 'mobile/StitchChart.tsx',
      Demo: StitchChartDemo,
    },
    {
      id: "yarn-stash",
      name: "실·천 보관함",
      english: "Material stash",
      description: "있는 것을 또 사지 않고 모자라지 않게 한다.",
      behavior: ["남은 양은 무게와 길이로 함께 쓴다.", "만들 것을 고르면 되는 것과 모자란 양을 쓴다.", "색 이름이 같아도 로트가 다르면 색이 다를 수 있다고 알린다.", "다른 것에 쓰기로 한 양은 빼고 센다.", "많이 쌓아 두었다고 나무라지 않는다."],
      specs: [{ value: "로트가 다르면", label: "알림" }, { value: "쓰기로 한 양", label: "빼고 셈" }],
      a11y: ["색은 이름으로도 쓴다.", "고르면 되는 재료 수를 조용히 알린다."],
      prompt: "실·천 보관함(Material stash): 재료마다 이름과 색 이름, 남은 양, 로트 번호, 둔 곳, 쓰기로 한 것, 이걸로 돼요, 모자란 양, 더하기. 상태는 default, enough, short, mixed-lot, reserved, adding, invalid, empty, no-match, offline. 로트 번호를 쓴다.",
      source: 'mobile/YarnStash.tsx',
      Demo: YarnStashDemo,
    },
    {
      id: "pattern-size",
      name: "옷본 치수 고르기",
      english: "Pattern size",
      description: "잘못 자른 천을 버리지 않는다.",
      behavior: ["사 입는 옷 크기와 다르다고 먼저 쓴다.", "부위마다 다른 크기가 나오면 가장 큰 것으로 자르고 어디를 줄이는지 알린다.", "다 된 옷 크기와 여유분을 함께 쓴다.", "시접이 들어 있는지 자르기 전에 알린다.", "몸 치수는 이 기기에만 두고 몸을 평가하는 말을 쓰지 않는다."],
      specs: [{ value: "가장 큰 것", label: "으로 자름" }, { value: "시접", label: "들었는지 먼저" }],
      a11y: ["표는 줄 제목과 칸 제목을 잇는다.", "고른 크기를 글로 알린다."],
      prompt: "옷본 치수 고르기(Pattern size): 가슴·허리·엉덩이 치수, 옷본 표, 맞는 크기, 부위마다 다를 때, 여유분, 시접 포함인지, 다 된 옷 크기. 상태는 default, one-size, between-sizes, out-of-range, seam-not-included, invalid, saved, offline. 다 된 옷 크기를 쓴다.",
      source: 'mobile/PatternSize.tsx',
      Demo: PatternSizeDemo,
    },
    {
      id: "cutting-layout",
      name: "마름질 배치",
      english: "Cutting layout",
      description: "자르기 전에 방향과 장수를 확인한다.",
      behavior: ["조각마다 이름, 몇 장, 결 방향을 쓴다.", "골선에 대는 조각은 굵은 선과 글로 알리고 펴서 자르지 말라고 쓴다.", "무늬에 위아래가 있으면 더 필요한 길이를 쓴다.", "천이 모자라면 얼마인지 쓰고 자르기 버튼을 두지 않는다.", "자르고 나면 되돌릴 수 없으니 확인할 것을 다 누른 뒤에 켠다."],
      specs: [{ value: "골선은", label: "굵은 선과 글" }, { value: "모자라면", label: "버튼 없음" }],
      a11y: ["그림의 조각은 목록에서도 고른다.", "\"앞판, 골선에 1장, 결은 세로\"로 읽는다."],
      prompt: "마름질 배치(Cutting layout): 천 폭과 필요한 길이, 놓은 조각, 결 방향, 골선, 몇 장, 무늬 방향, 확인할 것, 자를게요. 상태는 default, piece-selected, fabric-short, one-way-print, fold-missing, checking, ready, cut, loading. 결 방향을 쓴다.",
      source: 'mobile/CuttingLayout.tsx',
      Demo: CuttingLayoutDemo,
    },
    {
      id: "kiln-firing",
      name: "가마 굽기",
      english: "Kiln firing",
      description: "뜨거울 때 열어 깨지거나 데지 않는다.",
      behavior: ["지금 온도와 단계, 정한 길과 얼마나 다른지 쓴다.", "다 구웠어도 \"아직 뜨거워요\"를 먼저 쓰고 열어도 되는 온도를 앱이 넘긴다.", "그 온도 전에는 열어도 된다고 하지 않는다.", "온도를 못 읽으면 마지막 값과 때를 쓰고 가 보게 한다.", "멈춤은 늘 보인다.", "지켜보는 사람이 없으면 알린다."],
      specs: [{ value: "여는 온도", label: "앱이 넘김" }, { value: "다 구워도", label: "아직 뜨거움" }],
      a11y: ["온도는 10분마다와 단계가 바뀔 때만 알린다.", "그림은 단계 목록으로도 읽는다."],
      prompt: "가마 굽기(Kiln firing): 지금 온도와 단계, 정한 온도 길, 남은 때, 식는 중, 열어도 되는 온도, 지켜보는 사람, 멈춤, 넣은 것. 상태는 default, heating, holding, cooling, off-track, sensor-lost, ready-to-open, stopped, planned, offline. 아직 뜨겁다고 쓴다.",
      source: 'mobile/KilnFiring.tsx',
      Demo: KilnFiringDemo,
    },
    {
      id: "stripe-planner",
      name: "줄무늬 짜기",
      english: "Stripe planner",
      description: "실이 모자라거나 뜨고 나서 바꾸지 않는다.",
      behavior: ["미리 보기와 줄 목록을 함께 두고 하나를 바꾸면 둘 다 바뀐다.", "색마다 이름과 기호를 붙여 색을 잘 못 가르는 사람도 짠다.", "나란한 두 색의 밝기가 비슷하면 가까이서만 보일 수 있다고 알린다.", "색마다 드는 실을 셈하고 모자라면 얼마인지 쓴다.", "끌지 않고 버튼으로 줄을 옮긴다."],
      specs: [{ value: "색마다", label: "이름과 기호" }, { value: "드는 실", label: "함께 셈" }],
      a11y: ["줄은 \"둘째 줄, 크림, 4단\"으로 읽는다.", "옮긴 뒤 초점이 그 줄을 따라간다."],
      prompt: "줄무늬 짜기(Stripe planner): 미리 보기, 줄마다 색 이름과 단 수, 더하기, 옮기기, 되풀이, 색마다 드는 양, 저장. 상태는 default, line-selected, similar-colors, yarn-short, repeated, undone, one-color, saved, invalid. 색마다 이름을 쓴다.",
      source: 'mobile/StripePlanner.tsx',
      Demo: StripePlannerDemo,
    },
  ],
} satisfies KitGroup;
