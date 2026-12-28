import { BakeCount } from '../common/Bakery';

/** 내일 구울 수(Bake count)의 windows 예제. 동작은 common/Bakery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BakeCount thumb={thumb} />;
}
