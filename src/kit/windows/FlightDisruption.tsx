import { FlightDisruption } from '../common/Airport';

/** 비행기가 취소됐을 때(Flight disruption)의 windows 예제. 동작은 common/Airport.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlightDisruption thumb={thumb} />;
}
