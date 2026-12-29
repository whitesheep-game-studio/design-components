import { PcSeats } from '../common/PcRoom';

/** 자리 현황(PC seats)의 windows 예제. 동작은 common/PcRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PcSeats thumb={thumb} />;
}
