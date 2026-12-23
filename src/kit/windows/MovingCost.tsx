import { MovingCost } from '../common/Estate';

/** WSDS 1.12.0 Moving cost 명세의 windows 예제. 동작은 common/Estate.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MovingCost thumb={thumb} />;
}
