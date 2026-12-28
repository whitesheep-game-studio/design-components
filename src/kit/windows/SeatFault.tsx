import { SeatFault } from '../common/Theater';

/** 고장 난 자리 막기(Seat fault)의 windows 예제. 동작은 common/Theater.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SeatFault thumb={thumb} />;
}
