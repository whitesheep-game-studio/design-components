import { LocalNav } from '../common/Comms';

/** WSDS 1.4.0 Local navigation (LNB) 명세의 web 예제. 동작은 common/Comms.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LocalNav thumb={thumb} />;
}
