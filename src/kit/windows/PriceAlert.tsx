import { PriceAlert } from '../common/Invest';

/** 값 알림(Price alert)의 windows 예제. 동작은 common/Invest.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PriceAlert thumb={thumb} />;
}
