import { OrderEntry } from '../common/Sales';

/** 수주 넣기(Sales order entry)의 windows 예제. 동작은 common/Sales.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OrderEntry thumb={thumb} />;
}
