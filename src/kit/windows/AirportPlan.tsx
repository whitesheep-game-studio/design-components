import { AirportPlan } from '../common/Airport';

/** 공항 가는 때(Airport plan)의 windows 예제. 동작은 common/Airport.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AirportPlan thumb={thumb} />;
}
