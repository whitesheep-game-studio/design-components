import { BagClaim } from '../common/Airport';

/** 짐 찾기(Bag claim)의 windows 예제. 동작은 common/Airport.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BagClaim thumb={thumb} />;
}
