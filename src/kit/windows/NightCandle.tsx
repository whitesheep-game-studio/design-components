import { NightCandle } from '../common/FuneralHall';

/** 밤에 촛불과 향 보기(Night candle)의 windows 예제. 동작은 common/FuneralHall.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NightCandle thumb={thumb} />;
}
