import { ShareSheet } from '../common/Hig';

/** WSDS 0.3.2 명세의 web 예제. 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShareSheet thumb={thumb} native={false} />;
}
