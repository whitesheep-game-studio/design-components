import { CashOutCheck } from '../common/Bank';

/** 큰돈 찾기 전 확인(Cash-out check)의 windows 예제. 동작은 common/Bank.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CashOutCheck thumb={thumb} />;
}
