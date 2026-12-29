import { SeatMove } from '../common/PcRoom';

/** 자리 옮기기(Seat move)의 windows 예제. 동작은 common/PcRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SeatMove thumb={thumb} />;
}
