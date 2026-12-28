import { CashCount } from '../common/Store';

/** 돈통 세기(Cash count)의 windows 예제. 동작은 common/Store.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CashCount thumb={thumb} />;
}
