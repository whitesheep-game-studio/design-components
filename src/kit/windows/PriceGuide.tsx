import { PriceGuide } from '../common/Resale';

/** 시세 보기(Price guide)의 windows 예제. 동작은 common/Resale.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PriceGuide thumb={thumb} />;
}
