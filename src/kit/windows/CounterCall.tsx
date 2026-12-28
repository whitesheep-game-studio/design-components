import { CounterCall } from '../common/Bank';

/** 창구 손님 부르기(Counter call)의 windows 예제. 동작은 common/Bank.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CounterCall thumb={thumb} />;
}
