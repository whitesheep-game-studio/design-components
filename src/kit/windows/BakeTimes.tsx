import { BakeTimes } from '../common/Bakery';

/** 빵 나오는 때(Bake times)의 windows 예제. 동작은 common/Bakery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BakeTimes thumb={thumb} />;
}
