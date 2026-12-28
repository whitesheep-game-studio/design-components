import { EstateDeposit } from '../common/Bank';

/** 돌아가신 분 예금(Estate deposit)의 windows 예제. 동작은 common/Bank.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EstateDeposit thumb={thumb} />;
}
