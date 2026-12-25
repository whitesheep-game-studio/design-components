import { BagRules } from '../common/Airport';

/** 짐에 넣어도 되나(Bag rules)의 windows 예제. 동작은 common/Airport.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BagRules thumb={thumb} />;
}
