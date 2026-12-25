import { SalesForecast } from '../common/Sales';

/** 매출 어림(Sales forecast)의 windows 예제. 동작은 common/Sales.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SalesForecast thumb={thumb} />;
}
