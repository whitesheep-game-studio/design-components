import { IngredientCheck } from '../common/Fashion';

/** 성분 살펴보기(Ingredient check)의 windows 예제. 동작은 common/Fashion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <IngredientCheck thumb={thumb} />;
}
