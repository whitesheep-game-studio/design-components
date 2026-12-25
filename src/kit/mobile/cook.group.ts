import type { KitGroup } from '../types';
import { Demo as RecipeCardDemo } from './RecipeCard';
import { Demo as IngredientScalerDemo } from './IngredientScaler';
import { Demo as CookingStepsDemo } from './CookingSteps';
import { Demo as KitchenTimersDemo } from './KitchenTimers';
import { Demo as PantryListDemo } from './PantryList';
import { Demo as SubstituteFinderDemo } from './SubstituteFinder';
import { Demo as MealPlannerDemo } from './MealPlanner';
import { Demo as ShoppingListDemo } from './ShoppingList';

// 요리·레시피: WSDS 1.23.0 명세 예제.
export default {
  platform: 'mobile',
  group: '요리·레시피',
  order: 72,
  items: [
    {
      id: "recipe-card",
      name: "레시피 고르기",
      english: "Recipe card",
      description: "지금 집에 있는 것으로 무엇을 할지 정한다.",
      behavior: ["손 가는 때와 기다리는 때를 나눠 쓴다.", "없는 재료는 수만 쓰지 않고 이름을 쓴다.", "내가 못 먹는 재료가 있으면 이름과 함께 맨 먼저 알리고, 목록에서 말없이 빼지 않는다.", "별점보다 때와 재료를 먼저 보인다."],
      specs: [{ value: "나눠서", label: "손 가는 때와 기다리는 때" }, { value: "이름까지", label: "없는 재료" }],
      a11y: ["카드의 제목이 이름이고 버튼 이름에 레시피를 넣는다.", "못 먹는 재료는 그림과 글로 함께 쓴다."],
      prompt: "레시피 고르기(Recipe card): 사진 자리, 이름, 손 가는 때와 기다리는 때, 있는 재료 수와 없는 재료 이름, 못 먹는 재료, 고르기. 상태는 default, missing-some, has-allergen, saved, loading, empty, offline, error. 없는 재료의 이름을 쓴다.",
      source: 'mobile/RecipeCard.tsx',
      Demo: RecipeCardDemo,
    },
    {
      id: "ingredient-scaler",
      name: "재료 양 맞추기",
      english: "Ingredient scaler",
      description: "몇 사람이 먹든 재료를 알맞게 챙긴다.",
      behavior: ["숟가락과 컵은 잴 수 있는 분수로 맞춘다.", "1.33큰술이 아니라 1과 1/3큰술이다.", "큰술과 작은술이 몇 밀리리터인지 쓴다.", "소금과 익히는 때처럼 그대로 늘리면 안 되는 것은 따로 말한다.", "\"조금\"은 셈하지 않는다."],
      specs: [{ value: "잴 수 있는 분수", label: "양" }, { value: "셈하지 않음", label: "조금" }],
      a11y: ["분수는 \"1과 3분의 1큰술\"로 읽는다.", "사람 수가 바뀌면 한 번만 알린다.", "체크 이름에 재료와 양을 넣는다."],
      prompt: "재료 양 맞추기(Ingredient scaler): 몇 사람분, 재료마다 양과 단위, 넣은 것 체크, 단위 바꾸기, 그대로 늘리면 안 되는 것. 상태는 default, scaled, odd-amount, all-ready, offline. 잴 수 있는 분수로 쓴다.",
      source: 'mobile/IngredientScaler.tsx',
      Demo: IngredientScalerDemo,
    },
    {
      id: "cooking-steps",
      name: "따라 요리하기",
      english: "Cooking steps",
      description: "젖은 손으로도 지금 할 일을 놓치지 않는다.",
      behavior: ["한 화면에 걸음 하나만 크게 쓰고 그 걸음에 넣을 재료의 양을 함께 쓴다.", "저절로 넘기지 않는다.", "분만 쓰지 않고 다 된 모습을 쓴다.", "다음으로 가도 타이머는 이어진다.", "화면을 켜 두는지 알리고 끌 수 있다."],
      specs: [{ value: "하나", label: "한 화면의 걸음" }, { value: "56 이상", label: "버튼" }],
      a11y: ["걸음이 바뀌면 제목으로 초점을 옮긴다.", "타이머는 시작과 끝만 알린다.", "버튼은 56 이상이다."],
      prompt: "따라 요리하기(Cooking steps): 몇째 걸음, 할 일, 이 걸음의 재료와 양, 다 된 모습, 타이머, 앞뒤 버튼. 상태는 default, timer-running, timer-done, last-step, finished, screen-kept-on, offline. 다 된 모습을 쓴다.",
      source: 'mobile/CookingSteps.tsx',
      Demo: CookingStepsDemo,
    },
    {
      id: "kitchen-timers",
      name: "요리 타이머 여럿",
      english: "Kitchen timers",
      description: "무엇이 다 됐는지 헷갈리지 않는다.",
      behavior: ["타이머마다 무엇인지 이름을 붙인다.", "먼저 끝날 것을 위에 둔다.", "끝나면 이름을 크게 쓰고 끄기 전까지 남긴다.", "소리가 꺼져 있으면 미리 말한다.", "앱을 나갔다 와도 끝나는 시각으로 다시 셈한다."],
      specs: [{ value: "먼저 끝날 것", label: "맨 위" }, { value: "끄기 전까지", label: "끝난 것" }],
      a11y: ["남은 때는 초마다 읽지 않고 1분 전과 끝만 알린다.", "버튼 이름에 타이머 이름을 넣는다.", "끝남은 색, 그림, 글로 함께 쓴다."],
      prompt: "요리 타이머 여럿(Kitchen timers): 타이머마다 이름·남은 때·막대, 1분 더, 멈춤, 끝난 것, 더하기. 상태는 running, paused, almost-done, done, empty, sound-off, limit. 끝난 것의 이름을 크게 쓴다.",
      source: 'mobile/KitchenTimers.tsx',
      Demo: KitchenTimersDemo,
    },
    {
      id: "pantry-list",
      name: "냉장고 속 재료",
      english: "Pantry list",
      description: "사 놓고 잊어서 버리는 일을 줄인다.",
      behavior: ["먼저 먹을 것을 맨 위에 둔다.", "적은 날짜가 무엇인지(소비기한, 산 날, 연 날) 함께 쓴다.", "날이 지났다고 버리라고도 먹어도 된다고도 하지 않고 살펴보라고 쓴다.", "날짜를 모르면 비워 둔다.", "다 먹음과 버림은 바로 되돌릴 수 있다."],
      specs: [{ value: "맨 위", label: "먼저 먹을 것" }, { value: "함께", label: "날짜의 뜻" }],
      a11y: ["날은 색과 글로 함께 쓴다.", "버튼 이름에 재료를 넣는다.", "지운 뒤 초점을 다음 줄로 옮긴다."],
      prompt: "냉장고 속 재료(Pantry list): 먼저 먹을 것, 자리마다 재료·양·날짜, 다 먹음과 버림, 되돌리기, 넣기. 상태는 default, use-soon, past-date, no-date, adding, invalid, empty, offline, error. 무슨 날짜인지 쓴다.",
      source: 'mobile/PantryList.tsx',
      Demo: PantryListDemo,
    },
    {
      id: "substitute-finder",
      name: "대신 쓸 재료",
      english: "Substitute finder",
      description: "재료 하나가 없어도 요리를 이어 간다.",
      behavior: ["이 요리에서 그 재료가 하는 일을 먼저 쓴다.", "대신 쓸 것마다 양과 맛이 어떻게 달라지는지 쓴다.", "집에 있는 것을 위에 둔다.", "바꿔서 망치는 요리는 바꾸지 말라고 쓴다.", "못 먹는 재료가 든 것은 고를 수 없게 하고 까닭을 쓴다."],
      specs: [{ value: "먼저", label: "하는 일" }, { value: "양과 맛", label: "달라지는 점" }],
      a11y: ["바뀐 재료는 한 번 알린다.", "버튼 이름에 재료를 넣는다.", "못 고르는 까닭을 읽는다."],
      prompt: "대신 쓸 재료(Substitute finder): 없는 재료, 이 요리에서 하는 일, 대신 쓸 것마다 양과 달라지는 점, 있는 것 표시, 못 먹는 것, 바꾸기. 상태는 default, have-it, none-good, swapped, has-allergen, loading, offline, error. 달라지는 점을 쓴다.",
      source: 'mobile/SubstituteFinder.tsx',
      Demo: SubstituteFinderDemo,
    },
    {
      id: "meal-planner",
      name: "한 주 식단",
      english: "Meal planner",
      description: "저녁마다 고민하지 않고 장도 한 번에 본다.",
      behavior: ["빈 칸은 비어 있어도 된다.", "끌지 않고도 옮길 수 있게 옮기기 버튼을 둔다.", "남은 음식을 다음 날에 이을 수 있다.", "장보기에 넣기 전에 무엇이 몇 개 들어가는지 보인다.", "열량이나 잘 먹었는지 따지지 않는다."],
      specs: [{ value: "버튼으로도", label: "옮기기" }, { value: "보고 나서", label: "장보기에 넣기" }],
      a11y: ["칸마다 \"수요일 저녁, 된장찌개\"로 읽는다.", "옮긴 뒤 새 자리로 초점을 옮긴다.", "좁은 화면은 날마다 목록이다."],
      prompt: "한 주 식단(Meal planner): 날마다 끼니 칸, 레시피, 몇 사람, 남은 음식, 밖에서 먹음, 옮기기, 장보기에 넣기. 상태는 default, moving, empty-day, eating-out, leftovers, added-to-list, saving, failed, loading, offline. 빈 칸을 그대로 둔다.",
      source: 'mobile/MealPlanner.tsx',
      Demo: MealPlannerDemo,
    },
    {
      id: "shopping-list",
      name: "장보기 목록",
      english: "Shopping list",
      description: "빠뜨리거나 두 번 사지 않는다.",
      behavior: ["가게를 도는 차례대로 묶는다.", "담은 것은 아래로 내리고 지우지 않는다.", "같은 것을 또 넣으면 양을 더한다고 알린다.", "끊겨도 담을 수 있고 이어지면 맞춘다.", "함께 쓰는 사람이 담으면 누구인지 쓴다."],
      specs: [{ value: "가게 차례", label: "묶음" }, { value: "아래로", label: "담은 것" }],
      a11y: ["체크 이름에 물건과 양을 넣는다.", "담으면 남은 수를 알린다.", "더하기 칸은 넣은 뒤에도 초점을 지킨다."],
      prompt: "장보기 목록(Shopping list): 자리마다 묶음, 물건과 양, 담음, 누가 담았는지, 무엇에 쓸지, 바로 더하기, 담은 것 치우기. 상태는 default, checked, all-done, added-by-other, conflict, adding, empty, offline. 담은 것을 남긴다.",
      source: 'mobile/ShoppingList.tsx',
      Demo: ShoppingListDemo,
    },
  ],
} satisfies KitGroup;
