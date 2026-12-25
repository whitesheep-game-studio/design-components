import { LastTrain } from '../common/Ride';

/** 막차 보기(Last train)의 windows 예제. 동작은 common/Ride.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LastTrain thumb={thumb} />;
}
