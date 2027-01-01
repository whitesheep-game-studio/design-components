import type { KitGroup } from '../types';
import { Demo as CookFitDemo } from './CookFit';
import { Demo as CrateCheckDemo } from './CrateCheck';
import { Demo as LeafSoakDemo } from './LeafSoak';
import { Demo as CoreHeatDemo } from './CoreHeat';
import { Demo as HoodFirstDemo } from './HoodFirst';
import { Demo as KeepSampleDemo } from './KeepSample';
import { Demo as SwapPlateDemo } from './SwapPlate';
import { Demo as ServeClockDemo } from './ServeClock';

// 학교 급식실: WSDS 1.71.0 명세 예제.
export default {
  platform: 'mobile',
  group: '학교 급식실',
  order: 145,
  items: [
    {
      id: "cook-fit",
      name: "조리 전 몸 보기",
      english: "Cook fit",
      description: "아픈 채 조리해서 여러 아이가 함께 앓는 일을 막는다.",
      behavior: ["조리복을 입기 전에 네 가지를 하나씩 묻는다.", "설사나 열, 토함, 배 아픔이 있으면 조리에서 빼고 병원에 가게 한다.", "모르겠다고 하면 있는 것으로 본다.", "집에 노로바이러스를 앓는 사람이 있으면 나을 때까지 조리실에 들어오지 않는다.", "손에 상처만 있으면 덮고 장갑을 낄 수 있는지 묻고 덮지 못하면 음식을 만지지 않는 일을 한다.", "쉬는 사람에게 미안해하라는 말을 쓰지 않고 대신 올 사람은 화면이 찾는다.", "다른 사람에게는 까닭을 알리지 않는다.", "묻는 것과 쉬는 기준은 앱이 넘긴다."],
      specs: [{ value: "설사가 있으면", label: "조리하지 않고 쉼" }, { value: "손 상처를 덮지 못하면", label: "음식을 만지지 않는 일" }],
      a11y: ["묻는 것과 답, 조리할지 쉴지를 이어 읽는다."],
      prompt: "조리 전 몸 보기(Cook fit): 설사, 열이나 토함, 손의 상처, 집에 앓는 사람, 상처 덮기, 다른 일, 오늘 쉼, 대신 올 사람, 까닭은 가림. 상태는 default, asking, unsure, resting, at-home-sick, hand-cut, covered, cannot-cover, other-work, fit, sending, failed, offline. 아프다고 말하기 쉽게 한다.",
      source: 'mobile/CookFit.tsx',
      Demo: CookFitDemo,
    },
    {
      id: "crate-check",
      name: "식재료 온도 받기",
      english: "Crate check",
      description: "따뜻해진 고기와 녹았다 언 것을 받아 쓰는 일을 막는다.",
      behavior: ["상자마다 무엇이 들었는지와 받을 온도를 먼저 보인다.", "온도를 재면 상자 옆 온도계에 받을 온도의 줄과 함께 그린다.", "그 온도를 넘으면 조금 넘었어도 받지 않고 돌려보낸다.", "냉동은 온도와 함께 상자가 젖은 채 얼었는지, 서로 붙어 얼었는지를 본다.", "하나라도 있으면 녹았던 것으로 본다.", "돌려보낸 상자가 있으면 그 재료를 쓰는 음식을 무엇으로 바꿀지 묻는다.", "가져온 사람을 탓하는 말을 쓰지 않는다.", "받을 온도는 앱이 넘긴다."],
      specs: [{ value: "받을 온도를 넘으면", label: "돌려보냄" }, { value: "젖은 채 얼었으면", label: "녹았던 것으로 봄" }],
      a11y: ["상자 이름과 잰 온도, 받을 온도를 이어 읽는다."],
      prompt: "식재료 온도 받기(Crate check): 상자 셋, 채소, 고기와 생선, 냉동, 잰 온도, 받을 온도, 젖은 상자, 서로 붙음, 돌려보냄, 대신할 것. 상태는 default, measuring, cool-enough, too-warm, frozen, thawed-once, returned, instead, all-in, offline. 재서 받는다.",
      source: 'mobile/CrateCheck.tsx',
      Demo: CrateCheckDemo,
    },
    {
      id: "leaf-soak",
      name: "생채소 소독",
      english: "Leaf soak",
      description: "묽은 물에 담그거나 덜 헹궈 내는 일을 막는다.",
      behavior: ["익히지 않고 내는 채소인지부터 묻는다.", "익힐 것은 소독하지 않는다.", "잎을 나누어 흐르는 물에 씻은 다음에만 소독으로 간다.", "물의 진하기를 시험지로 재어 넣고 정한 범위와 한 줄에 그린다.", "묽으면 더 넣고 진하면 물을 넣게 한다.", "범위에 들기 전에는 담그지 못한다.", "담근 동안 남은 시간을 보이고 물 위로 뜬 잎이 있으면 눌러 담그고 처음부터 센다.", "꺼낸 다음 먹는 물로 헹구고 냄새가 나면 다시 헹군다.", "진하기와 시간은 앱이 넘긴다."],
      specs: [{ value: "범위보다 묽으면", label: "더 넣고 다시 잼" }, { value: "냄새가 나면", label: "다시 헹굼" }],
      a11y: ["진하기와 정한 범위, 남은 시간을 이어 읽는다."],
      prompt: "생채소 소독(Leaf soak): 익히지 않는 채소, 씻기, 소독물의 진하기, 정한 범위, 담근 시간, 물 위로 뜸, 헹굼, 냄새, 다시 헹굼. 상태는 default, washing, measuring, too-weak, in-range, too-strong, soaking, floating, rinsing, still-smells, done, offline. 재고 나서 담근다.",
      source: 'mobile/LeafSoak.tsx',
      Demo: LeafSoakDemo,
    },
    {
      id: "core-heat",
      name: "속 온도 재기",
      english: "Core heat",
      description: "겉만 익은 고기가 나가는 일을 막는다.",
      behavior: ["고기와 그 밖의 것인지 조개인지 먼저 고른다.", "조개는 정한 온도가 더 높다.", "가장 두꺼운 조각 셋을 골라 가운데를 재고 조각마다 온도를 쓴다.", "평균을 내지 않고 가장 낮은 곳으로 정한다.", "하나라도 낮으면 그 조각만이 아니라 모두 더 익히고 세 곳을 다시 잰다.", "세 곳이 다 넘으면 그 온도로 정한 시간을 지킨다.", "탐침은 잴 때마다 닦고 소독한다.", "겉의 색으로 익었다고 하지 않는다.", "온도와 시간은 앱이 넘긴다."],
      specs: [{ value: "한 곳이라도 낮으면", label: "모두 더 익힘" }, { value: "조개이면", label: "정한 온도가 더 높음" }],
      a11y: ["조각마다 온도와 가장 낮은 곳, 정한 온도를 이어 읽는다."],
      prompt: "속 온도 재기(Core heat): 음식 세 조각, 탐침, 잰 온도, 가장 낮은 곳, 정한 온도, 조개는 더 높음, 유지할 시간, 더 익힘, 탐침 소독. 상태는 default, choosing-food, probing, one-low, all-hot, holding, more-heat, shellfish, recorded, offline. 가장 낮은 곳을 본다.",
      source: 'mobile/CoreHeat.tsx',
      Demo: CoreHeatDemo,
    },
    {
      id: "hood-first",
      name: "환기 켜고 튀기기",
      english: "Hood first",
      description: "연기를 마시며 튀기고 기름에 불이 나는 일을 막는다.",
      behavior: ["환기를 켜고 종이를 대어 빨려 붙는지 본다.", "붙지 않으면 튀기지 않고 찌거나 굽는 음식으로 바꾼다.", "마스크만 쓰고 튀기라고 하지 않는다.", "붙으면 튀길 것을 고르게 하고 넘으면 안 되는 온도를 기름 온도와 한 줄에 그린다.", "넘으면 불을 줄이고 식을 때까지 넣지 못한다.", "어지럽거나 속이 메스꺼우면 불을 끄고 밖으로 나가게 한다.", "기름에 불이 붙으면 다른 물음을 멈추고 물을 붓지 않으며 모두 나가서 119에 건다.", "다 튀긴 다음에도 환기를 더 켜 둔다.", "온도와 전화번호는 앱이 넘긴다."],
      specs: [{ value: "종이가 안 붙으면", label: "튀기지 않고 바꿈" }, { value: "기름에 불이 붙으면", label: "물을 붓지 않고 나감" }],
      a11y: ["환기가 빨아들이는지와 기름 온도, 넘으면 안 되는 온도를 이어 읽는다.", "불은 바로 읽는다."],
      prompt: "환기 켜고 튀기기(Hood first): 환기 팬, 종이가 붙는지, 연기, 기름 온도, 튀길 것, 넘으면 안 되는 온도, 고장, 다른 음식, 어지러움, 기름 불, 물 금지, 소화기, 119. 상태는 default, hood-off, testing, not-pulling, broken, pulling, frying, too-hot, dizzy, oil-fire, calling, done, offline. 빨아들이는지 보고 불을 켠다.",
      source: 'mobile/HoodFirst.tsx',
      Demo: HoodFirstDemo,
    },
    {
      id: "keep-sample",
      name: "보존식 담기",
      english: "Keep sample",
      description: "아이들이 아플 때 까닭을 찾을 음식이 없는 일을 막는다.",
      behavior: ["배식하기 바로 전에 나가는 음식마다 그릇 하나를 보인다.", "국물과 반찬은 물론 과일과 바꿔 주는 음식도 빠뜨리지 않는다.", "담은 무게를 정한 무게와 함께 그리고 모자라면 더 담는다.", "하나라도 비면 냉동고에 넣는 단추를 열지 않는다.", "담은 날과 시각, 담은 사람을 적는다.", "냉동고가 정한 온도보다 따뜻하면 다른 냉동고에 넣는다.", "버릴 수 있는 때를 날과 시각으로 쓴다.", "아픈 아이가 있으면 그때가 지나도 버리지 않고 그대로 둔다.", "무게와 온도와 시간은 앱이 넘긴다."],
      specs: [{ value: "한 가지라도 비면", label: "넣지 못함" }, { value: "아픈 아이가 있으면", label: "때가 지나도 둠" }],
      a11y: ["음식 이름과 담은 무게, 버릴 수 있는 때를 이어 읽는다."],
      prompt: "보존식 담기(Keep sample): 음식마다 그릇, 담은 무게, 모자람, 이름과 시각, 냉동고 온도, 버릴 수 있는 때, 아픈 아이, 그대로 둠. 상태는 default, filling, too-little, one-missing, labeled, freezer-warm, stored, day-left, someone-ill, kept, can-discard, offline. 나가는 것마다 담는다.",
      source: 'mobile/KeepSample.tsx',
      Demo: KeepSampleDemo,
    },
    {
      id: "swap-plate",
      name: "대체식 식판 주기",
      english: "Swap plate",
      description: "못 먹는 음식이 섞이거나 다른 아이에게 가는 일을 막는다.",
      behavior: ["식판의 칸마다 못 먹는 것이 들었는지 보이고 든 칸을 빗금으로 그린다.", "그 칸만 덜어 내지 않고 새 식판에 담는다.", "바꿀 음식이 없으면 비운 채 주지 않고 영양사에게 묻는다.", "집게와 장갑을 새것으로 썼는지 본 다음에 덮는다.", "아이에게 이름을 묻고 맞으면 손에서 손으로 준다.", "다른 아이 앞에서 무엇을 못 먹는지 말하지 않는다.", "이미 먹었으면 혼자 보내지 않고 보건교사를 부른다.", "숨이 차거나 어지러워하면 모든 물음을 멈추고 119에 건다.", "먹을 수 있는지는 화면이 정하지 않는다."],
      specs: [{ value: "못 먹는 것이 들었으면", label: "새 식판에 담음" }, { value: "숨이 차면", label: "물음을 멈추고 119" }],
      a11y: ["칸마다 음식과 바꿀지, 줄 수 있는지를 이어 읽는다.", "숨이 찬 일은 바로 읽는다."],
      prompt: "대체식 식판 주기(Swap plate): 식판 그림, 못 먹는 것, 든 음식, 바꿀 음식, 따로 쓰는 집게, 덮개, 이름 묻기, 숨이 참, 119, 혼자 보내지 않음. 상태는 default, looking, needs-swap, swapped, shared-tool, covered, asking-name, not-the-child, handed, ate-it, hard-to-breathe, calling, offline. 새 식판에 담는다.",
      source: 'mobile/SwapPlate.tsx',
      Demo: SwapPlateDemo,
    },
    {
      id: "serve-clock",
      name: "배식 시간 보기",
      english: "Serve clock",
      description: "만든 지 오래되어 식은 음식이 나가는 일을 막는다.",
      behavior: ["다 만든 때와 배식을 끝낼 때를 한 줄에 그리고 지금 자리를 보인다.", "뜨거운 음식의 온도도 함께 잰다.", "정한 온도를 지키고 있으면 시간이 지나도 낼 수 있고, 식었으면 시간 안에만 낼 수 있다.", "식었고 시간도 지났으면 내지 않고 새로 만든 것이나 바꿀 음식을 낸다.", "늦어지는 반이 있으면 그 반의 몫을 나중에 만들게 한다.", "새 통은 헌 통에 붓지 않고 통째로 바꾼다.", "배식대에 나갔다 남은 것은 다시 쓰지 않는다.", "시간과 온도는 앱이 넘긴다."],
      specs: [{ value: "식고 시간도 지났으면", label: "내지 않음" }, { value: "새 통이 오면", label: "통째로 바꿈" }],
      a11y: ["다 만든 때부터 지난 시간과 남은 시간, 온도를 이어 읽는다."],
      prompt: "배식 시간 보기(Serve clock): 다 만든 때, 지금, 남은 시간, 배식 끝낼 때, 뜨거운 음식 온도, 정한 온도, 늦어진 반, 새 통, 섞지 않음, 남은 음식 버림. 상태는 default, just-made, serving, warm-enough, cooling, late-class, time-over, held-hot, new-batch, finished, leftovers, offline. 시간과 온도를 함께 본다.",
      source: 'mobile/ServeClock.tsx',
      Demo: ServeClockDemo,
    },
  ],
} satisfies KitGroup;
