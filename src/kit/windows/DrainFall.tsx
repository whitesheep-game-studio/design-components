import { DrainFall } from '../common/AirCon';

/** 물 호스 기울기(Drain fall)의 windows 예제. 동작은 common/AirCon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DrainFall thumb={thumb} />;
}
