import { PantryList } from '../common/Cook';

/** 냉장고 속 재료(Pantry list)의 windows 예제. 동작은 common/Cook.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PantryList thumb={thumb} />;
}
