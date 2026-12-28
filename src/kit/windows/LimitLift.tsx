import { LimitLift } from '../common/Bank';

/** 계좌 한도 풀기(Limit lift)의 windows 예제. 동작은 common/Bank.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LimitLift thumb={thumb} />;
}
