import { DashSales } from '../common/Dash';

/** WSDS 1.4.0 Sales dashboard 명세의 mobile 예제. 동작은 common/Dash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DashSales thumb={thumb} />;
}
