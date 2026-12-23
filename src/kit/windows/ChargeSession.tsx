import { ChargeSession } from '../common/Car';

/** 충전하는 동안(Charging session)의 windows 예제. 동작은 common/Car.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChargeSession thumb={thumb} />;
}
