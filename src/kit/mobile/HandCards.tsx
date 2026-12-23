import { HandCards } from '../common/Battle';

/** WSDS 1.4.0 Hand of cards 명세의 mobile 예제. 동작은 common/Battle.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HandCards thumb={thumb} />;
}
