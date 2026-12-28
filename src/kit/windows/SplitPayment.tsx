import { SplitPayment } from '../common/Store';

/** 나눠 내기(Split payment)의 windows 예제. 동작은 common/Store.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SplitPayment thumb={thumb} />;
}
