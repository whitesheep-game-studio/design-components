import { SeatTray } from '../common/PcRoom';

/** 자리로 음식(Seat tray)의 windows 예제. 동작은 common/PcRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SeatTray thumb={thumb} />;
}
