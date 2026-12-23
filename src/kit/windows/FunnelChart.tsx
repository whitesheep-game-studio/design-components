import { FunnelChart } from '../common/Dash';

/** WSDS 1.4.0 Funnel chart 명세의 windows 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FunnelChart thumb={thumb} />;
}
