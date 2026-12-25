import { IngredientScaler } from '../common/Cook';

/** 재료 양 맞추기(Ingredient scaler)의 windows 예제. 동작은 common/Cook.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <IngredientScaler thumb={thumb} />;
}
