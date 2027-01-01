import { AirPull } from '../common/AirCon';

/** 배관 공기 빼기(Air pull)의 windows 예제. 동작은 common/AirCon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AirPull thumb={thumb} />;
}
