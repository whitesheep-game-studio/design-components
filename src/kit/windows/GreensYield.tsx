import { GreensYield } from '../common/SideDish';

/** 나물 양 어림(Greens yield)의 windows 예제. 동작은 common/SideDish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GreensYield thumb={thumb} />;
}
