import { TurnOrder } from '../common/Battle';

/** WSDS 1.4.0 Turn order 명세의 mobile 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TurnOrder thumb={thumb} />;
}
