import { DrinkHandoff } from '../common/Cafe';

/** 음료 내주기(Drink handoff)의 windows 예제. 동작은 common/Cafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DrinkHandoff thumb={thumb} />;
}
