import { SeatHold } from '../common/Event';

/** 잡아 둔 자리(Seat hold)의 windows 예제. 동작은 common/Event.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SeatHold thumb={thumb} />;
}
