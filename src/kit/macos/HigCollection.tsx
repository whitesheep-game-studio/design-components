import { Collection } from '../common/Hig2';

/** WSDS 0.3.5 예제. 동작은 common/Hig2.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Collection thumb={thumb} desktop mac />;
}
