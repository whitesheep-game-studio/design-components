import type { KitGroup } from '../types';
import { Demo as GreensYieldDemo } from './GreensYield';
import { Demo as SaltTasteDemo } from './SaltTaste';
import { Demo as BatchCoolDemo } from './BatchCool';
import { Demo as FryOilDemo } from './FryOil';
import { Demo as TraySwapDemo } from './TraySwap';
import { Demo as KimchiRipeDemo } from './KimchiRipe';
import { Demo as PickDealDemo } from './PickDeal';
import { Demo as WeeklyDishesDemo } from './WeeklyDishes';

// 반찬가게: WSDS 1.55.0 명세 예제.
export default {
  platform: 'mobile',
  group: '반찬가게',
  order: 129,
  items: [
    {
      id: "greens-yield",
      name: "나물 양 어림",
      english: "Greens yield",
      description: "담을 때 모자라지 않는다.",
      behavior: ["날것의 무게와 나물마다 남는 몫으로 데친 뒤 무게를 어림하고 쯤을 붙여 쓴다.", "받은 주문보다 모자라면 얼마나 더 있어야 하는지를 날것의 무게로 보인다.", "생고사리처럼 우려야 하는 나물은 데친 물을 버렸는지와 물을 간 횟수를 먼저 채우게 하고 덜 채웠으면 다음을 보이지 않는다.", "물기를 짠 뒤에는 어림을 쓰지 않고 단 무게로 팩 수를 다시 센다.", "어림보다 적게 나오면 받은 주문을 줄이지 않고 몇 팩이 모자란지 쓴다.", "단 무게를 남겨 다음 어림에 쓴다.", "남는 몫과 담그는 시간은 앱이 넘긴다."],
      specs: [{ value: "어림보다 적으면", label: "모자란 팩 수를 씀" }, { value: "생고사리", label: "우린 뒤에만 다음" }],
      a11y: ["날것 무게와 데친 뒤 어림, 팩 수, 모자란 수를 이어 읽는다."],
      prompt: "나물 양 어림(Greens yield): 나물 이름, 날것 무게, 데친 뒤 어림, 줄어드는 막대, 한 팩 g, 받은 주문, 물에 담그기와 물 갈기, 짠 뒤 단 무게, 더 사기. 상태는 default, planned, short, soaking, water-change, boiling, squeezed, weighed, less, saved, failed, offline. 짠 뒤에 다시 단다.",
      source: 'mobile/GreensYield.tsx',
      Demo: GreensYieldDemo,
    },
    {
      id: "salt-taste",
      name: "간 맞추기",
      english: "Salt taste",
      description: "한 솥을 짜게 만들어 버리지 않는다.",
      behavior: ["잰 값을 자 위에 점으로 놓고 우리 가게가 정한 끝과 끝을 띠로 보인다.", "뜨거운 국물을 바로 쟀다고 하면 그 값을 쓰지 않고 식혀서 다시 재게 한다.", "싱거우면 셈한 간장의 반만 먼저 넣고 저은 뒤 다시 재게 한다.", "짜면 소금을 뺄 수 없으므로 간하지 않은 국물을 몇 kg 더할지 보인다.", "더한 뒤 솥의 끝을 넘으면 더하기 전에 두 솥으로 나누게 한다.", "띠 안이면 사람이 맛본 답을 받고 적는다.", "염도만으로 맛있다거나 건강하다고 쓰지 않는다.", "염도의 띠와 간장의 염도는 앱이 넘긴다."],
      specs: [{ value: "뜨거운 국물", label: "그 값을 쓰지 않음" }, { value: "솥이 가득하면", label: "두 솥으로 나눔" }],
      a11y: ["잰 값과 띠의 끝, 지금 할 일을 이어 읽는다.", "자의 색만으로 알리지 않는다."],
      prompt: "간 맞추기(Salt taste): 솥 kg, 염도 자, 우리 가게의 끝과 끝, 잰 값, 식힌 국물인지, 더할 간장 g, 더할 국물 kg, 솥의 끝, 맛본 답, 적기. 상태는 default, hot-sample, low, added, right, high, pot-full, split, saved, failed, offline. 반만 넣고 다시 잰다.",
      source: 'mobile/SaltTaste.tsx',
      Demo: SaltTasteDemo,
    },
    {
      id: "batch-cool",
      name: "한 솥 식히기",
      english: "Batch cool",
      description: "천천히 식은 국이 냉장고에 들어가지 않는다.",
      behavior: ["식히기를 시작하기 전에 통의 깊이를 묻고 깊으면 얕은 통에 나누게 한다.", "첫째 끝은 두 시간 안에 21℃, 둘째 끝은 여섯 시간 안에 5℃처럼 온도와 때를 함께 보인다.", "잰 온도를 점으로 찍고 정한 줄과 견준다.", "줄보다 위에 있으면 시간이 남았어도 얼음물에 받쳐 젓게 한다.", "첫째 끝을 넘기면 다시 끓여 쓰라고 하지 않고 버리게 한다.", "차가워질 때까지 뚜껑을 꼭 덮지 않게 한다.", "첫째 끝에 닿은 뒤에만 냉장고에 넣었어요를 보인다.", "화면이 온도를 짐작하지 않고 잰 값만 쓴다.", "온도와 때는 앱이 넘긴다."],
      specs: [{ value: "첫째 끝을 넘기면", label: "버림" }, { value: "줄보다 위면", label: "얼음물에 받침" }],
      a11y: ["잰 온도와 지난 시간, 다음 끝까지 남은 시간을 이어 읽는다."],
      prompt: "한 솥 식히기(Batch cool): 음식 이름, 통 깊이, 얕게 나누기, 온도 줄, 정한 줄, 잰 점, 남은 시간, 얼음물, 냉장고, 버리기, 적기. 상태는 default, deep, split, cooling, slow, ice-bath, first-pass, late, done, tossed, failed, offline. 온도와 때를 함께 본다.",
      source: 'mobile/BatchCool.tsx',
      Demo: BatchCoolDemo,
    },
    {
      id: "fry-oil",
      name: "튀김 기름 보기",
      english: "Fry oil",
      description: "상한 기름을 새 기름으로 가리지 않는다.",
      behavior: ["색과 연기, 거품, 냄새를 하나씩 고르게 하고 하나라도 나쁘면 시험지가 괜찮아도 바꾸게 한다.", "시험지 값이 끝을 넘으면 색이 맑아도 바꾸게 한다.", "새 기름을 부어 묽히라고 하지 않는다.", "괜찮으면 찌꺼기를 거르게 한다.", "바꿀 때는 불을 끄고 식은 온도를 적은 뒤에만 비우기를 보인다.", "연기가 나면 다른 답보다 먼저 불을 끄게 한다.", "불이 붙었어요는 늘 보이고 누르면 불 끄기, 물을 붓지 않기, 뚜껑이나 K급 소화기, 번지면 나가서 119를 하나씩 크게 보인다.", "화면이 119에 저절로 걸지 않는다.", "끝과 식은 온도는 앱이 넘긴다."],
      specs: [{ value: "연기가 나면", label: "먼저 불을 끔" }, { value: "시험지만 괜찮으면", label: "그래도 바꿈" }],
      a11y: ["고른 답과 결과, 지금 할 일을 읽는다.", "불이 났을 때는 할 일을 먼저 읽는다."],
      prompt: "튀김 기름 보기(Fry oil): 기름 색, 연기, 거품, 냄새, 시험지 값, 거르기, 바꾸기, 식히기, 버리기, 바꾼 날, 불이 붙었어요. 상태는 default, good, dark, smoke, foam, over-limit, filter, cooling, changed, fire, failed, offline. 하나라도 나쁘면 바꾼다.",
      source: 'mobile/FryOil.tsx',
      Demo: FryOilDemo,
    },
    {
      id: "tray-swap",
      name: "반찬통 바꾸기",
      english: "Tray swap",
      description: "오래된 반찬이 바닥에 깔리지 않는다.",
      behavior: ["통마다 내놓은 때와 남은 양을 함께 보이고 급한 통을 앞에 둔다.", "바꿀 때는 새 통을 옆에 두는 그림을 보이고 위에 붓기를 고를 수 없게 한다.", "남은 것은 때가 남았을 때만 작은 통에 옮겨 먼저 팔게 한다.", "때가 지났거나 진열장이 따뜻했으면 양이 많아도 버리게 한다.", "집게도 새것으로 바꾸게 한다.", "바꾼 때를 새 통의 내놓은 때로 적는다.", "냄새가 괜찮다는 답으로 때를 늘리지 않는다.", "내놓는 시간과 온도의 끝은 앱이 넘긴다."],
      specs: [{ value: "때가 지났으면", label: "양과 상관없이 버림" }, { value: "바꾼 뒤", label: "집게도 새것으로" }],
      a11y: ["통 이름과 내놓은 때, 남은 양, 할 일을 이어 읽는다."],
      prompt: "반찬통 바꾸기(Tray swap): 통 그림과 남은 양, 내놓은 때, 진열 온도, 남은 시간, 새 통, 먼저 팔기, 버리기, 집게, 바꿨어요. 상태는 default, low, swap, old-first, warm-case, late, tossed, swapped, new-tongs, failed, offline. 통째로 바꾼다.",
      source: 'mobile/TraySwap.tsx',
      Demo: TraySwapDemo,
    },
    {
      id: "kimchi-ripe",
      name: "김치 익히기",
      english: "Kimchi ripe",
      description: "팔 때에 맞게 익고 통이 넘치지 않는다.",
      behavior: ["담근 날과 지난 날을 보이되 며칠이면 다 익는다고 쓰지 않는다.", "통이 정한 높이보다 차 있으면 먼저 덜어 내게 한다.", "뚜껑이 부풀었으면 맛보기보다 먼저 살짝 열어 가스를 빼게 하고 흔들지 않게 한다.", "맛본 답이 풋내면 밖에 하루 더 두고, 알맞으면 냉장고로 옮기고, 시면 버리지 않고 찌개용으로 이름을 바꾸게 한다.", "곰팡이가 보이면 걷어 내고 팔라고 하지 않고 버리게 한다.", "이름표에는 담근 날과 맛을 함께 쓴다.", "높이와 맛의 이름은 앱이 넘긴다."],
      specs: [{ value: "뚜껑이 부풀면", label: "맛보기보다 먼저 가스를 뺌" }, { value: "시면", label: "찌개용으로 이름을 바꿈" }],
      a11y: ["통이 있는 곳과 지난 날, 맛본 답, 할 일을 이어 읽는다."],
      prompt: "김치 익히기(Kimchi ripe): 통 그림과 담긴 높이, 담근 날, 있는 곳, 맛본 답 셋, 익은 자, 뚜껑, 가스 빼기, 덜어 내기, 이름표, 버리기. 상태는 default, too-full, bulging, vented, young, ripe, sour, mould, moved, labelled, failed, offline. 맛본 답으로 정한다.",
      source: 'mobile/KimchiRipe.tsx',
      Demo: KimchiRipeDemo,
    },
    {
      id: "pick-deal",
      name: "골라 담기",
      english: "Pick deal",
      description: "묶어서 더 비싸게 받지 않는다.",
      behavior: ["고른 팩을 묶음 칸에 넣어 몇 개가 찼는지 보인다.", "묶음이 차지 않으면 낱개 값으로 셈하고 몇 개를 더 담으면 얼마가 되는지 한 줄로 알린다.", "묶음이 찼어도 낱개로 더한 값이 싸면 낱개 값을 받고 그렇게 했다고 쓴다.", "넘친 팩은 가장 싼 것부터 낱개로 셈한다.", "담은 뒤에 다 팔리면 조용히 빼지 않고 다른 반찬으로 바꾸게 한다.", "더 사라고 거듭 권하지 않는다.", "담은 반찬의 알레르기 재료를 한 줄로 모은다.", "값과 묶음의 수는 앱이 넘긴다."],
      specs: [{ value: "낱개가 더 싸면", label: "낱개 값을 받음" }, { value: "담은 뒤 다 팔리면", label: "바꿀 것을 물음" }],
      a11y: ["고른 수와 낼 값, 하나 더 담았을 때의 값을 이어 읽는다."],
      prompt: "골라 담기(Pick deal): 반찬 이름과 값, 고른 팩, 묶음 칸, 하나 더 담으면, 낱개 값, 묶음 값, 낼 값, 알레르기 재료, 다 팔림, 계산으로 보내기. 상태는 default, picked, one-more, bundled, extra, cheaper-single, sold-out, sent, failed, offline. 싼 쪽으로 셈한다.",
      source: 'mobile/PickDeal.tsx',
      Demo: PickDealDemo,
    },
    {
      id: "weekly-dishes",
      name: "매주 반찬 싸기",
      english: "Weekly dishes",
      description: "못 먹는 반찬이 가방에 들어가지 않는다.",
      behavior: ["한 번에 한 집만 크게 보이고 남은 집 수를 함께 쓴다.", "못 먹는 재료가 든 반찬은 줄에 그대로 두고 무엇 때문에 겹치는지 쓴다.", "바꿀 반찬에는 그 집이 먹을 수 있는 것만 보인다.", "바꿀 것이 없으면 아무거나 넣지 않고 전화로 물어보게 한다.", "겹친 채로는 다 쌌어요를 보이지 않는다.", "이번 주를 쉬는 집은 싸지 않고 다음 집으로 넘긴다.", "빈 통을 몇 개 돌려받았는지 센다.", "가방 밖에는 못 먹는 것이나 집 안의 일을 쓰지 않는다.", "재료를 모르는 반찬은 겹친 것과 같이 다룬다.", "집과 반찬은 앱이 넘긴다."],
      specs: [{ value: "바꿀 것이 없으면", label: "전화로 물어봄" }, { value: "쉬는 집", label: "싸지 않고 넘김" }],
      a11y: ["집 이름과 겹친 반찬, 바꾼 반찬, 남은 집 수를 이어 읽는다."],
      prompt: "매주 반찬 싸기(Weekly dishes): 집 이름, 이번 주 반찬 넷, 못 먹는 것, 겹친 반찬, 바꿀 반찬, 이번 주 쉼, 빈 통 돌려받기, 다 쌌어요, 다음 집. 상태는 default, conflict, swapped, no-swap, skipped, boxes-back, packed, all-packed, failed, offline. 먹을 수 있는 것만 보인다.",
      source: 'mobile/WeeklyDishes.tsx',
      Demo: WeeklyDishesDemo,
    },
  ],
} satisfies KitGroup;
