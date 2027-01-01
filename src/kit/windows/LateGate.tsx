import { LateGate } from '../common/Campground';

/** 밤에 온 손님 들이기(Late gate)의 windows 예제. 동작은 common/Campground.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LateGate thumb={thumb} />;
}
