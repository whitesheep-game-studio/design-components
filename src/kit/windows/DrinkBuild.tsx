import { DrinkBuild } from '../common/Cafe';

/** 음료 만드는 차례(Drink build)의 windows 예제. 동작은 common/Cafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DrinkBuild thumb={thumb} />;
}
