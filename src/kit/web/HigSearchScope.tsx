import { SearchScope } from '../common/Hig';

/** WSDS 0.3.3 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SearchScope thumb={thumb} />;
}
