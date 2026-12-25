import { FlightStatus } from '../common/Airport';

/** 비행기 상황(Flight status)의 windows 예제. 동작은 common/Airport.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FlightStatus thumb={thumb} />;
}
