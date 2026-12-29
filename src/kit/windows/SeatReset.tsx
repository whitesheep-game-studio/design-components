import { SeatReset } from '../common/PcRoom';

/** 자리 치우기(Seat reset)의 windows 예제. 동작은 common/PcRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SeatReset thumb={thumb} />;
}
