import { StatusBoard } from '../common/Dash';

/** WSDS 1.4.0 Status board 명세의 windows 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StatusBoard thumb={thumb} />;
}
