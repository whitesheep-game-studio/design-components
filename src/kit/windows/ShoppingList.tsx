import { ShoppingList } from '../common/Cook';

/** 장보기 목록(Shopping list)의 windows 예제. 동작은 common/Cook.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShoppingList thumb={thumb} />;
}
