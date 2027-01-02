import { BuyCheck } from '../common/ScrapYard';

/** 사들이기 전 확인(Buy check)의 windows 예제. 동작은 common/ScrapYard.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BuyCheck thumb={thumb} />;
}
