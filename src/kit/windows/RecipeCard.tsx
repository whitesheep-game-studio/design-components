import { RecipeCard } from '../common/Cook';

/** 레시피 고르기(Recipe card)의 windows 예제. 동작은 common/Cook.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RecipeCard thumb={thumb} />;
}
