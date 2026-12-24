import { ChargerFinder } from '../common/Car';

/** 충전소 찾기(Charger finder)의 windows 예제. 동작은 common/Car.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChargerFinder thumb={thumb} />;
}
