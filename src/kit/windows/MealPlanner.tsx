import { MealPlanner } from '../common/Cook';

/** 한 주 식단(Meal planner)의 windows 예제. 동작은 common/Cook.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MealPlanner thumb={thumb} />;
}
