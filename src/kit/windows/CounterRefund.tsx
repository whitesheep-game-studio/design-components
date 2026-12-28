import { CounterRefund } from '../common/Store';

/** 가게에서 돌려주기(Counter refund)의 windows 예제. 동작은 common/Store.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CounterRefund thumb={thumb} />;
}
