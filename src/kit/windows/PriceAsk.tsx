import { PriceAsk } from '../common/FuneralHall';

/** 값 먼저 보고 고르기(Price ask)의 windows 예제. 동작은 common/FuneralHall.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PriceAsk thumb={thumb} />;
}
