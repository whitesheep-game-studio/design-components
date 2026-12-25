import type { KitGroup } from '../types';
import { Demo as UnitCostDemo } from './UnitCost';
import { Demo as CostVarianceDemo } from './CostVariance';
import { Demo as BillOfMaterialsDemo } from './BillOfMaterials';
import { Demo as OverheadSplitDemo } from './OverheadSplit';
import { Demo as BreakEvenDemo } from './BreakEven';
import { Demo as ItemMarginDemo } from './ItemMargin';
import { Demo as CostScenarioDemo } from './CostScenario';
import { Demo as MonthCloseDemo } from './MonthClose';

// 원가 관리: WSDS 1.27.0 명세 예제.
export default {
  platform: 'mobile',
  group: '원가 관리',
  order: 91,
  items: [
    {
      id: "unit-cost",
      name: "하나 만드는 값",
      english: "Unit cost",
      description: "팔수록 모자라는 값을 정하지 않는다.",
      behavior: ["재료와 일한 값과 함께 쓴 돈을 가른다.", "만든 수가 바뀌면 하나의 값이 왜 바뀌는지 보인다.", "빠진 값을 0으로 치지 않고 \"적어도\"라고 쓴다.", "언제 값인지 쓴다.", "어림한 줄에는 어림이라고 붙인다."],
      specs: [{ value: "셋으로", label: "재료·일한 값·함께 쓴 돈" }, { value: "적어도", label: "빠진 것이 있을 때" }],
      a11y: ["막대와 같은 수를 표로 준다.", "하나의 값이 바뀌면 멈춘 뒤 한 번 알린다."],
      prompt: "하나 만드는 값(Unit cost): 하나의 값, 재료·일한 값·함께 쓴 돈, 만든 수, 빠진 것, 언제 값인지, 파는 값과 차이. 상태는 default, missing-part, estimate, below-cost, count-changed, loading, offline, error. 빠진 것을 알린다.",
      source: 'mobile/UnitCost.tsx',
      Demo: UnitCostDemo,
    },
    {
      id: "cost-variance",
      name: "계획과 다른 까닭",
      english: "Cost variance",
      description: "고칠 곳을 바로 찾는다.",
      behavior: ["차이를 값이 달라서 생긴 돈과 많이 써서 생긴 돈으로 가른다.", "셈을 보인다.", "차이가 큰 것부터 쓴다.", "덜 든 것도 까닭을 본다.", "까닭은 사람이 적고 화면이 짐작하지 않는다.", "사람 이름으로 탓하지 않는다."],
      specs: [{ value: "둘로", label: "값 차이와 양 차이" }, { value: "큰 것부터", label: "차이" }],
      a11y: ["더 든 것과 덜 든 것을 부호와 말로 쓴다.", "까닭 칸 이름에 물건을 넣는다."],
      prompt: "계획과 다른 까닭(Cost variance): 계획과 실제, 값이 달라서·많이 써서, 큰 차례, 까닭 적기, 아직 모름. 상태는 default, over, under, explained, no-plan, unknown, saved, loading, offline, failed. 둘로 가른다.",
      source: 'mobile/CostVariance.tsx',
      Demo: CostVarianceDemo,
    },
    {
      id: "bill-of-materials",
      name: "들어가는 재료",
      english: "Bill of materials",
      description: "빠진 재료로 멈추지 않는다.",
      behavior: ["만들 수를 바꾸면 필요한 양이 바뀐다.", "버리는 만큼을 따로 쓴다.", "모자란 재료와 만들 수 있는 수를 쓴다.", "대신 쓸 것은 정해 둔 것만 보인다.", "고치면 새 판이 되고 이미 만들기 시작한 것은 전 판을 따른다고 쓴다."],
      specs: [{ value: "따로 씀", label: "버리는 만큼" }, { value: "새 판", label: "고친 뒤" }],
      a11y: ["펼치기는 버튼이고 열렸는지 읽는다.", "양은 단위까지 읽는다."],
      prompt: "들어가는 재료(Bill of materials): 재료와 양, 버리는 만큼, 묶음 재료 펼치기, 대신 쓸 것, 몇 개 만들지, 모자란 것, 고친 판. 상태는 default, short, substitute, expanded, version-changed, invalid, saved, offline, failed. 버리는 만큼을 쓴다.",
      source: 'mobile/BillOfMaterials.tsx',
      Demo: BillOfMaterialsDemo,
    },
    {
      id: "overhead-split",
      name: "함께 쓴 돈 나누기",
      english: "Overhead split",
      description: "한 물건이 다 떠안지 않는다.",
      behavior: ["나누는 길마다 물건의 몫이 어떻게 바뀌는지 바로 보인다.", "어느 길이 맞다고 하지 않고 무엇에 어울리는지 쓴다.", "나눈 돈의 합이 늘 처음과 같다.", "달마다 길을 바꾸면 견줄 수 없다고 알린다.", "바꾸면 까닭을 남긴다."],
      specs: [{ value: "바로 보임", label: "물건마다 몫" }, { value: "늘 같음", label: "나눈 돈의 합" }],
      a11y: ["길은 라디오 묶음이다.", "몫이 바뀌면 멈춘 뒤 한 번 알린다.", "합을 함께 읽는다."],
      prompt: "함께 쓴 돈 나누기(Overhead split): 나눌 돈, 나누는 길, 물건마다 몫, 길을 바꾸면 달라지는 것, 까닭, 정하기. 상태는 default, by-time, by-count, by-material, changed, missing-base, saved, failed, offline. 합이 맞는지 보인다.",
      source: 'mobile/OverheadSplit.tsx',
      Demo: OverheadSplitDemo,
    },
    {
      id: "break-even",
      name: "몇 개부터 남나",
      english: "Break-even point",
      description: "팔수록 모자라는 일을 막는다.",
      behavior: ["남기 시작하는 수를 크게 쓴다.", "하나 팔아 남는 돈이 없으면 몇 개를 팔아도 남지 않는다고 쓴다.", "바꿔 본 값은 저장한 값과 다르다고 표시한다.", "지금 파는 수와 견준다.", "다 팔린다고 치지 않는다."],
      specs: [{ value: "크게", label: "남기 시작하는 수" }, { value: "안 된다고 씀", label: "남는 돈이 없을 때" }],
      a11y: ["칸마다 단위를 읽는다.", "결과가 바뀌면 멈춘 뒤 한 번 알린다.", "그래프는 글로도 쓴다."],
      prompt: "몇 개부터 남나(Break-even point): 늘 드는 돈, 하나 팔 값과 하나에 드는 값, 남기 시작하는 수, 지금 파는 수, 바꿔 보기. 상태는 default, above, below, never, changed, invalid, offline. 안 되는 것을 안 된다고 쓴다.",
      source: 'mobile/BreakEven.tsx',
      Demo: BreakEvenDemo,
    },
    {
      id: "item-margin",
      name: "물건마다 남는 돈",
      english: "Item margin",
      description: "많이 팔리는데 안 남는 것을 찾는다.",
      behavior: ["남은 돈과 비율을 함께 쓴다.", "원가를 모르는 물건은 0으로 치지 않고 따로 모은다.", "모자라는 물건은 색과 말로 쓴다.", "비율이 낮아도 많이 남는 것이 있다고 차례를 바꿔 보게 한다.", "없애라고 권하지 않는다."],
      specs: [{ value: "함께", label: "남은 돈과 비율" }, { value: "따로 모음", label: "원가를 모르는 것" }],
      a11y: ["차례 바꾸기는 눌린 상태를 읽는다.", "막대와 같은 수를 글로 쓴다."],
      prompt: "물건마다 남는 돈(Item margin): 물건마다 판 돈·들인 돈·남은 돈, 차례 바꾸기, 모르는 원가, 모자라는 물건, 한 물건 열기. 상태는 default, by-amount, by-rate, loss, unknown-cost, loading, empty, offline, error. 모르는 것을 따로 모은다.",
      source: 'mobile/ItemMargin.tsx',
      Demo: ItemMarginDemo,
    },
    {
      id: "cost-scenario",
      name: "값이 오르면",
      english: "Cost scenario",
      description: "바뀐 뒤에 놀라지 않는다.",
      behavior: ["바꾼 것만 표시하고 처음 값과 나란히 둔다.", "한 달에 얼마가 달라지는지 돈으로 쓴다.", "같은 이익을 남기려면 얼마에 팔아야 하는지 셈한다.", "오를지 내릴지 말하지 않는다.", "바꿔 본 것은 진짜 값에 들어가지 않는다."],
      specs: [{ value: "나란히", label: "처음과 바뀐 뒤" }, { value: "들어가지 않음", label: "바꿔 본 값" }],
      a11y: ["밀대는 화살표 키와 버튼으로도 바꾼다.", "결과는 멈춘 뒤 한 번 알린다."],
      prompt: "값이 오르면(Cost scenario): 바꿀 것과 퍼센트, 하나의 값, 한 달에 달라지는 돈, 파는 값을 얼마로, 처음으로. 상태는 default, changed, loss, two-changes, reset, saved, offline. 처음 값과 나란히 둔다.",
      source: 'mobile/CostScenario.tsx',
      Demo: CostScenarioDemo,
    },
    {
      id: "month-close",
      name: "이번 달 마감",
      english: "Month close",
      description: "닫은 뒤에 다시 열지 않는다.",
      behavior: ["남은 일과 막힌 까닭을 먼저 쓴다.", "꼭 해야 하는 것과 나중에 해도 되는 것을 가른다.", "닫으면 무엇을 못 고치는지 닫기 전에 쓴다.", "다시 열려면 까닭이 필요하고 누가 언제 열었는지 남는다.", "늦은 사람을 줄 세우지 않는다."],
      specs: [{ value: "먼저", label: "막힌 것과 까닭" }, { value: "까닭이 필요", label: "다시 열기" }],
      a11y: ["남은 수를 제목으로 읽는다.", "닫기는 한 번 더 묻고 결과로 초점을 옮긴다."],
      prompt: "이번 달 마감(Month close): 할 일과 맡은 사람, 막힌 것과 까닭, 닫기, 닫은 뒤 못 고치는 것, 다시 열기와 까닭. 상태는 default, blocked, ready, confirming, closed, reopened, failed, offline. 못 고치는 것을 미리 쓴다.",
      source: 'mobile/MonthClose.tsx',
      Demo: MonthCloseDemo,
    },
  ],
} satisfies KitGroup;
